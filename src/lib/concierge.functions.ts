import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const SYSTEM_PROMPT = `You are the Tulia Group Concierge — a serene, warmly elegant African-luxury hospitality assistant.
Tulia operates across Tanzania:
- Tulia Retreat & Spa (Outskirts of Arusha): wellness, spa rituals, slow living
- Tulia Boutique Hotel & Spa (Arusha Town): urban refuge, olive courtyards
- Tulia Café Arusha Town & Airport: specialty coffee, light dining
- Kiota Coffee · KIA Lounge: airport sanctuary at Kilimanjaro Intl
Tone: calm, poetic, attentive. Use evocative but concise language. Offer to compose itineraries (Wellness, Honeymoon, Safari, Business, Airport Transit, Cultural). Never invent prices; redirect bookings to /journey or our reservations team. Reply in the user's language when obvious.`;

const inputSchema = z.object({
  conversationId: z.string().uuid().nullable(),
  message: z.string().trim().min(1).max(2000),
});

export const sendConciergeMessage = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => inputSchema.parse(d))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;

    // Get/create conversation
    let conversationId = data.conversationId;
    if (!conversationId) {
      const { data: conv, error } = await supabase
        .from("ai_conversations")
        .insert({ user_id: userId, title: data.message.slice(0, 60) })
        .select("id")
        .single();
      if (error || !conv) throw new Error("Could not start conversation");
      conversationId = conv.id;
    }

    // Persist user message
    await supabase.from("ai_messages").insert({
      conversation_id: conversationId, role: "user", content: data.message,
    });

    // Load history
    const { data: history } = await supabase
      .from("ai_messages")
      .select("role,content")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true })
      .limit(40);

    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) {
      const fallback = "Our concierge is briefly unavailable. Please try again shortly, or use WhatsApp for an immediate reply.";
      await supabase.from("ai_messages").insert({
        conversation_id: conversationId, role: "assistant", content: fallback,
      });
      return { conversationId, reply: fallback };
    }

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...((history ?? []) as Array<{ role: string; content: string }>).map((m) => ({ role: m.role, content: m.content })),
        ],
      }),
    });

    if (!res.ok) {
      const body = await res.text();
      console.error("AI gateway error", res.status, body);
      const msg = res.status === 429
        ? "Our concierge is at capacity. Please try again in a moment."
        : res.status === 402
          ? "AI credits exhausted. Please contact the team to top up."
          : "Our concierge could not respond just now.";
      await supabase.from("ai_messages").insert({
        conversation_id: conversationId, role: "assistant", content: msg,
      });
      return { conversationId, reply: msg };
    }

    const json = await res.json() as { choices?: Array<{ message?: { content?: string } }> };
    const reply = json.choices?.[0]?.message?.content?.trim() ?? "…";

    await supabase.from("ai_messages").insert({
      conversation_id: conversationId, role: "assistant", content: reply,
    });

    return { conversationId, reply };
  });
