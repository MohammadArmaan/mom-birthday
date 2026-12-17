"use client";
import { LANGS } from "@/lib/i18n";
import { useLang } from "./LangContext";

const FONT: Record<string, string> = { ur: "var(--font-urdu)", kn: "var(--font-kannada)" };

// Three-way language toggle: English / اردو / ಕನ್ನಡ
export default function LangPicker({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Language" className={`flex gap-1 rounded-full border border-white/40 bg-white/25 p-1 backdrop-blur-md ${className}`}>
      {LANGS.map((l) => (
        <button key={l.code} onClick={() => setLang(l.code)} aria-pressed={lang === l.code} lang={l.code}
          style={{ fontFamily: FONT[l.code] }}
          className={`rounded-full px-3 py-1.5 text-base leading-tight transition sm:px-4 ${lang === l.code ? "bg-rose text-white shadow" : "text-wine hover:bg-white/40"}`}>
          {l.label}
        </button>
      ))}
    </div>
  );
}
