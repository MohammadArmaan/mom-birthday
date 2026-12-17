"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLang } from "../LangContext";

export default function Portrait() {
  const { t } = useLang(); const p = t.portrait;
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const st = { trigger: root.current, start: "top 70%", end: "center 40%", scrub: 1 };
      gsap.fromTo(".po-arch", { clipPath: "inset(100% 0% 0% 0% round 999px 999px 24px 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 999px 999px 24px 24px)", ease: "none", scrollTrigger: st });
      gsap.fromTo(".po-img", { scale: 1.35, yPercent: 8 }, { scale: 1, yPercent: 0, ease: "none", scrollTrigger: st });
      gsap.fromTo(".po-line", { opacity: 0, x: 60 }, { opacity: 1, x: 0, stagger: 0.25, ease: "none", scrollTrigger: { ...st, start: "top 55%", end: "center 30%" } });
      gsap.to(".po-glow", { rotate: 180, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.to(".po-float", { y: -50, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1.5 } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="relative overflow-hidden bg-gradient-to-b from-[#26091a] via-[#ffe3de] to-[#fff3e9] px-6 py-[18vh]">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md">
          <div className="po-glow absolute -inset-10 rounded-full bg-[conic-gradient(from_0deg,#ffd0d6,#fff0c2,#ffb3c1,#ffd0d6)] opacity-70 blur-2xl" />
          <div className="po-arch relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-[#ffc0c8] to-[#f58aa0] shadow-[0_30px_80px_rgba(74,21,48,.35)]">
            <div className="po-img absolute inset-0 flex flex-col items-center justify-center text-center text-white">
              <svg viewBox="0 0 100 90" className="w-24 drop-shadow-lg" aria-hidden><path d="M50 85C10 55 2 35 2 24 2 10 13 2 26 2c10 0 19 6 24 14C55 8 64 2 74 2c13 0 24 8 24 22 0 11-8 31-48 61Z" fill="#fff" fillOpacity=".9" /></svg>
              <p className="font-script mt-4 text-6xl leading-none sm:text-7xl">{t.nameLines[0]}</p>
              <p className="font-script text-6xl leading-none sm:text-7xl">{t.nameLines[1]}</p>
            </div>
          </div>
          <span className="po-float absolute -right-4 top-6 text-4xl">🌸</span>
          <span className="po-float absolute -left-6 bottom-16 text-3xl">✨</span>
        </div>
        <div dir={t.dir} className="text-center md:text-start">
          <p className="po-line font-script text-5xl text-rose">{p.l1}</p>
          <h2 className="po-line font-display mt-2 text-[clamp(2rem,5vw,3.8rem)] font-semibold italic leading-tight text-wine">{p.l2}</h2>
          <p className="po-line mt-6 max-w-md text-xl leading-relaxed text-wine/80 md:max-w-none">
            {p.p}
          </p>
          <p className="po-line font-script mt-6 text-4xl text-gold">{p.sign}</p>
        </div>
      </div>
    </section>
  );
}
