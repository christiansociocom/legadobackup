import { useState, useRef, useEffect } from "react";
import { MessageCircle, Sparkles, X, Send } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { sendConciergeMessage } from "@/lib/concierge.functions";
import { useAuth } from "@/hooks/use-auth";
import { useI18n } from "@/lib/i18n";

type Msg = { role: "user" | "assistant"; content: string };

export function FloatingConcierge() {
  const { user } = useAuth();
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const send = useServerFn(sendConciergeMessage);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, sending]);

  async function submit(text?: string) {
    const message = (text ?? input).trim();
    if (!message || sending) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", content: message }]);
    setSending(true);
    try {
      const res = await send({ data: { conversationId, message } });
      setConversationId(res.conversationId);
      setMessages((m) => [...m, { role: "assistant", content: res.reply }]);
    } catch (e) {
      setMessages((m) => [...m, { role: "assistant", content: e instanceof Error ? e.message : "Connection error." }]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      {open && (
        <div className="bg-ivory shadow-editorial border border-charcoal/5 w-[360px] max-w-[calc(100vw-3rem)] flex flex-col" style={{ height: 520 }}>
          <div className="flex items-start justify-between p-5 border-b border-charcoal/5">
            <div>
              <p className="eyebrow text-bronze mb-1">{t("concierge.eyebrow")}</p>
              <p className="font-serif text-lg italic">{t("concierge.title")}</p>
            </div>
            <button onClick={() => setOpen(false)} className="text-charcoal/50 hover:text-charcoal"><X className="size-4" /></button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-3">
            {!user ? (
              <div className="text-sm font-light text-charcoal/60">
                {t("concierge.signin")}{" "}
                <Link to="/auth" className="text-bronze underline-offset-4 hover:underline">→</Link>
              </div>
            ) : messages.length === 0 ? (
              <div className="space-y-2">
                {["Curate my journey", "Reserve a spa ritual", "Arrange airport transfer", "Recommend a property"].map((q) => (
                  <button key={q} onClick={() => submit(q)}
                    className="w-full text-left text-sm font-light p-3 border border-charcoal/10 hover:border-bronze hover:bg-sand/40 transition-all">
                    {q}
                  </button>
                ))}
              </div>
            ) : (
              messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] px-4 py-2 text-sm leading-relaxed ${
                    m.role === "user" ? "bg-charcoal text-ivory" : "bg-sand/50 text-charcoal font-light"
                  }`}>{m.content}</div>
                </div>
              ))
            )}
            {sending && <div className="text-xs italic text-charcoal/40">Composing…</div>}
          </div>

          {user && (
            <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="border-t border-charcoal/5 p-3 flex gap-2">
              <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={2000}
                placeholder={t("concierge.placeholder")}
                className="flex-1 bg-transparent text-sm focus:outline-none px-2" />
              <button disabled={sending || !input.trim()} className="size-9 grid place-items-center bg-bronze text-ivory hover:bg-olive transition-colors disabled:opacity-40">
                <Send className="size-4" />
              </button>
            </form>
          )}
        </div>
      )}

      <div className="flex flex-col gap-3">
        <a href="https://wa.me/255000000000" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Concierge"
          className="size-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-editorial hover:scale-105 transition-transform">
          <MessageCircle className="size-6" />
        </a>
        <button onClick={() => setOpen((v) => !v)} aria-label="AI Concierge"
          className="size-14 rounded-full bg-charcoal text-ivory grid place-items-center shadow-editorial hover:scale-105 transition-transform">
          <Sparkles className="size-5" />
        </button>
      </div>
    </div>
  );
}
