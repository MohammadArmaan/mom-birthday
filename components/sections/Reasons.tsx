"use client";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { useLang } from "../LangContext";
import { Heart, HandHeart, Moon, UtensilsCrossed, Sparkles, Home } from "lucide-react";

const ICONS = [HandHeart, UtensilsCrossed, Moon, Sparkles, Home, Heart];

export default function Reasons() {
  const { t } = useLang();
  const root = useRef<HTMLElement>(null), track = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const dist = () => Math.max(0, track.current!.scrollWidth - innerWidth + 48);
      gsap.to(track.current, { x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), scrub: 1, pin: true, invalidateOnRefresh: true } });
      gsap.utils.toArray<HTMLElement>(".rs-card").forEach((c, i) => {
        gsap.fromTo(c, { rotate: i % 2 ? 4 : -4, y: i % 2 ? 30 : -30 }, { rotate: 0, y: 0, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), scrub: 1 } });
      });
      gsap.to(".rs-bar", { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="relative flex h-[100svh] flex-col justify-center overflow-hidden bg-gradient-to-b from-[#fff3e9] to-[#ffd9d6]">
      <div className="px-6 pb-8 text-center sm:pb-12">
        <p className="font-script text-4xl text-rose sm:text-5xl">{t.reasons.kicker}</p>
        <h2 className="font-display text-[clamp(1.8rem,4.5vw,3.2rem)] font-semibold italic text-wine">{t.reasons.title}</h2>
      </div>
      <div ref={track} className="flex w-max gap-6 px-6 sm:gap-10 sm:px-[8vw]">
        {t.reasons.cards.map((c, i) => { const I = ICONS[i]; return (
          <article key={i} dir={t.dir} className="rs-card relative flex h-[46svh] min-h-[300px] w-[78vw] max-w-[380px] shrink-0 flex-col justify-between rounded-[2rem] border border-white/70 bg-white/60 p-7 shadow-[0_20px_60px_rgba(224,96,126,.25)] backdrop-blur sm:w-[380px]">
            <span className="font-display absolute right-6 top-3 text-7xl font-bold italic text-rose/15">0{i + 1}</span>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-rose to-[#a02653] text-white shadow-lg"><I size={26} /></div>
            <div>
              <h3 className="font-display text-3xl font-semibold text-wine">{c.t}</h3>
              <p className="mt-3 text-xl leading-snug text-wine/75">{c.d}</p>
            </div>
          </article>
        ); })}
        <div className="w-[10vw] shrink-0" />
      </div>
      <div className="mx-auto mt-10 h-1 w-48 overflow-hidden rounded-full bg-rose/20"><div className="rs-bar h-full origin-left scale-x-0 rounded-full bg-rose" /></div>
    </section>
  );
}
