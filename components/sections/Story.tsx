"use client";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { useLang } from "../LangContext";

const _UNUSED = "Mummy, before I could say your name, I knew the sound of your voice. Before I understood love, I knew your arms. Every meal you made, every prayer you whispered, every night you stayed awake for us, you never once asked for anything back. So today, Mummy, let the whole world pause, just for you.";

export default function Story() {
  const { t } = useLang(); const TEXT = t.story.text;
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".word", { opacity: 1, y: 0, stagger: 0.5, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=220%", scrub: 0.6, pin: true } });
      gsap.to(".st-bg", { yPercent: -30, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.to(".st-heart", { scale: 1.15, repeat: -1, yoyo: true, duration: 0.9, ease: "sine.inOut" });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="grain relative flex h-[100svh] items-center justify-center overflow-hidden bg-gradient-to-b from-[#fff3e9] via-[#3b0f27] to-[#26091a] px-6">
      <div className="st-bg font-display pointer-events-none absolute -left-10 top-1/4 select-none whitespace-nowrap text-[28vw] font-bold italic text-white/[0.04]">Mummy Mummy</div>
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <div className="st-heart mx-auto mb-8 text-5xl">💗</div>
        <p className="font-display text-[clamp(1.5rem,4.2vw,3rem)] leading-[1.4] text-blush">
          {TEXT.split(" ").map((w, i) => (
            <span key={i} className={`word ${w.includes(t.story.keyword) ? "gold-text font-semibold" : ""}`} style={{ transform: "translateY(14px)" }}>{w}&nbsp;</span>
          ))}
        </p>
      </div>
    </section>
  );
}
