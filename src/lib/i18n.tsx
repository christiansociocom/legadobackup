import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export const LANGUAGES = [
  { code: "en", label: "EN", name: "English" },
  { code: "sw", label: "SW", name: "Kiswahili" },
  { code: "de", label: "DE", name: "Deutsch" },
  { code: "fr", label: "FR", name: "Français" },
] as const;

export type LangCode = (typeof LANGUAGES)[number]["code"];

const dict: Record<LangCode, Record<string, string>> = {
  en: {
    "nav.hotels": "Hotels", "nav.cafes": "Cafés", "nav.experiences": "Experiences",
    "nav.wellness": "Wellness", "nav.stories": "Stories", "nav.reserve": "Reserve",
    "nav.account": "My Journey", "nav.signin": "Sign In",
    "concierge.title": "Karibu — how may I assist?",
    "concierge.eyebrow": "Tulia Concierge",
    "concierge.placeholder": "Ask about a stay, ritual or experience…",
    "concierge.signin": "Sign in to converse with our AI concierge.",
  },
  sw: {
    "nav.hotels": "Hoteli", "nav.cafes": "Mikahawa", "nav.experiences": "Matukio",
    "nav.wellness": "Ustawi", "nav.stories": "Hadithi", "nav.reserve": "Hifadhi",
    "nav.account": "Safari Yangu", "nav.signin": "Ingia",
    "concierge.title": "Karibu — naweza kukusaidiaje?",
    "concierge.eyebrow": "Mhudumu wa Tulia",
    "concierge.placeholder": "Uliza kuhusu malazi, ibada au matukio…",
    "concierge.signin": "Ingia ili kuzungumza na mhudumu wetu wa AI.",
  },
  de: {
    "nav.hotels": "Hotels", "nav.cafes": "Cafés", "nav.experiences": "Erlebnisse",
    "nav.wellness": "Wellness", "nav.stories": "Geschichten", "nav.reserve": "Reservieren",
    "nav.account": "Meine Reise", "nav.signin": "Anmelden",
    "concierge.title": "Karibu — wie darf ich helfen?",
    "concierge.eyebrow": "Tulia Concierge",
    "concierge.placeholder": "Fragen Sie nach Aufenthalt, Ritual oder Erlebnis…",
    "concierge.signin": "Melden Sie sich an, um mit unserem KI-Concierge zu sprechen.",
  },
  fr: {
    "nav.hotels": "Hôtels", "nav.cafes": "Cafés", "nav.experiences": "Expériences",
    "nav.wellness": "Bien-être", "nav.stories": "Récits", "nav.reserve": "Réserver",
    "nav.account": "Mon Voyage", "nav.signin": "Connexion",
    "concierge.title": "Karibu — comment puis-je vous aider ?",
    "concierge.eyebrow": "Concierge Tulia",
    "concierge.placeholder": "Posez une question sur un séjour, un rituel ou une expérience…",
    "concierge.signin": "Connectez-vous pour échanger avec notre concierge IA.",
  },
};

type Ctx = { lang: LangCode; setLang: (l: LangCode) => void; t: (k: string) => string };
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>("en");
  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("tulia.lang")) as LangCode | null;
    if (saved && dict[saved]) setLangState(saved);
  }, []);
  const setLang = (l: LangCode) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("tulia.lang", l);
  };
  const t = (k: string) => dict[lang][k] ?? dict.en[k] ?? k;
  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
