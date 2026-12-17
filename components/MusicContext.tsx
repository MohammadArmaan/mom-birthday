"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { BirthdayMusic } from "@/lib/birthdayMusic";

const Ctx = createContext<{ playing: boolean; toggle: () => void; play: () => void }>({ playing: false, toggle: () => {}, play: () => {} });
export const useMusic = () => useContext(Ctx);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const m = useRef<BirthdayMusic | null>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => { m.current = new BirthdayMusic(); return () => m.current?.stop(); }, []);
  const play = useCallback(() => { m.current?.start(); setPlaying(true); }, []);
  const toggle = useCallback(() => {
    if (!m.current) return;
    if (m.current.playing) { m.current.stop(); setPlaying(false); } else { m.current.start(); setPlaying(true); }
  }, []);
  return <Ctx.Provider value={{ playing, toggle, play }}>{children}</Ctx.Provider>;
}
