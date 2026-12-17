"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLang } from "../LangContext";

export default function Numbers() {
  const { t } = useLang(); const STATS = t.numbers.stats;
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".nm-val").forEach((el) => {
        const end = +el.dataset.n!, o = { v: 0 };
        gsap.to(o, { v: end, duration: 2.4, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString(t.numLocale)) });
      });
      gsap.from(".nm-item", { y: 60, opacity: 0, stagger: 0.15, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
      gsap.fromTo(".nm-title", { letterSpacing: "0.5em", opacity: 0 }, { letterSpacing: "0.1em", opacity: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 80%", end: "top 40%", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="grain relative overflow-hidden bg-gradient-to-b from-[#ffd9d6] via-[#5a1a3a] to-[#26091a] px-6 py-[20vh] text-center">
      <h2 className="nm-title font-display mb-16 text-lg uppercase text-gold sm:text-2xl">{t.numbers.title}</h2>
      <div className="mx-auto grid max-w-5xl gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="nm-item">
            <div className="font-display gold-text text-6xl font-semibold sm:text-7xl">
              <span className="nm-val" data-n={s.n}>0</span>{s.suf}
            </div>
            <p className="mt-3 text-xl text-blush/90">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
