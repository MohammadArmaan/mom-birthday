"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { T, type Dict, type Lang } from "@/lib/i18n";

const Ctx = createContext<{ lang: Lang; t: Dict; setLang: (l: Lang) => void }>({ lang: "en", t: T.en, setLang: () => {} });
export const useLang = () => useContext(Ctx);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const s = localStorage.getItem("lang") as Lang | null;
    if (s && s in T) setLangState(s);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const setLang = useCallback((l: Lang) => { localStorage.setItem("lang", l); setLangState(l); }, []);
  return <Ctx.Provider value={{ lang, t: T[lang], setLang }}>{children}</Ctx.Provider>;
}
