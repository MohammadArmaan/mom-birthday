"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ChevronDown } from "lucide-react";
import { useLang } from "../LangContext";

export default function Hero({ started }: { started: boolean }) {
  const root = useRef<HTMLElement>(null);
  const { t, lang } = useLang(); const h = t.hero;
  const [chip, setChip] = useState(h.date);

  useEffect(() => {
    const n = new Date();
    if (n.getMonth() === 11 && n.getDate() === 17) setChip(h.today);
    else {
      let g = new Date(n.getFullYear(), 11, 17); if (g < new Date(n.getFullYear(), n.getMonth(), n.getDate())) g = new Date(n.getFullYear() + 1, 11, 17);
      const d = Math.ceil((+g - +n) / 864e5); setChip(h.days(d));
    }
  }, [h]);

  // initial hidden state + scroll-linked parallax (always on)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".h-letter", { yPercent: 120, opacity: 0 });
      gsap.set(".h-fade", { opacity: 0, y: 30 });
      gsap.set(".h-mom", { opacity: 0, y: 120, scale: 0.92, filter: "blur(14px)" });
      gsap.set(".h-halo", { scale: 0, opacity: 0 });
      gsap.to(".h-ring", { rotate: 360, duration: 60, repeat: -1, ease: "none" });
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 1 } });
      tl.to(".h-mom", { yPercent: -8, scale: 1.12, ease: "none" }, 0)
        .to(".h-title", { yPercent: 40, opacity: 0.1, ease: "none" }, 0)
        .to(".h-halo", { scale: 1.6, ease: "none" }, 0)
        .to(".h-script", { yPercent: -60, opacity: 0, ease: "none" }, 0);
    }, root);
    return () => ctx.revert();
  }, []);

  // intro timeline once the envelope opens
  useEffect(() => {
    if (!started) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(".h-halo", { scale: 1, opacity: 1, duration: 1.8, ease: "expo.out" })
        .to(".h-mom", { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 1.8 }, 0.2)
        .to(".h-letter", { yPercent: 0, opacity: 1, duration: 1.2, stagger: 0.08 }, 0.5)
        .to(".h-fade", { opacity: 1, y: 0, duration: 1, stagger: 0.2 }, 1.1);
    }, root);
    return () => ctx.revert();
  }, [started]);

  return (
    <section ref={root} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-gradient-to-b from-[#ffbfc2] via-[#ffdcd8] to-[#fff3e9]">
      <div className="h-halo absolute left-1/2 top-[58%] h-[130vmin] w-[130vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#fff6d8_0%,rgba(255,214,200,.7)_35%,transparent_68%)]" />
      <div className="h-ring absolute left-1/2 top-[58%] h-[95vmin] w-[95vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gold/50" />
      <div className="h-ring absolute left-1/2 top-[58%] h-[72vmin] w-[72vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-rose/30" />

      <div className="h-title absolute inset-x-0 top-[14svh] z-10 text-center">
        <p className="h-script h-fade font-script text-[clamp(2.6rem,8vw,5.5rem)] leading-none text-wine">{h.happy}</p>
        <h1 className="font-display mt-[-0.4rem] flex justify-center overflow-hidden text-[clamp(5rem,25vw,18rem)] font-semibold italic leading-[1.05] text-rose" aria-label={h.mummy}>
          {(lang === "en" ? h.mummy.split("") : [h.mummy]).map((l, i) => <span key={i} className="h-letter rose-text inline-block" aria-hidden>{l}</span>)}
        </h1>
      </div>

      <div className="h-mom absolute bottom-[16svh] left-1/2 z-20 -translate-x-1/2 text-center">
        <svg viewBox="0 0 100 90" className="glow mx-auto w-[min(34vw,180px)] animate-pulse" aria-hidden>
          <path d="M50 85C10 55 2 35 2 24 2 10 13 2 26 2c10 0 19 6 24 14C55 8 64 2 74 2c13 0 24 8 24 22 0 11-8 31-48 61Z" fill="#e0607e" />
        </svg>
        <p className="font-script mt-3 text-[clamp(2.4rem,7vw,4.5rem)] leading-none text-wine">{t.name}</p>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-30 h-32 bg-gradient-to-t from-[#26091a]/70 to-transparent" />
      <div className="h-fade absolute bottom-6 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-1 text-center text-cream">
        <span className="rounded-full border border-white/40 bg-white/15 px-5 py-1.5 text-base tracking-widest backdrop-blur">{chip}</span>
        <span className="mt-1 text-xs uppercase tracking-[.35em] opacity-80">{h.scroll}</span>
        <ChevronDown className="animate-bounce" size={20} />
      </div>
    </section>
  );
}
