"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "../LangContext";

export default function Finale() {
  const { t } = useLang(); const f = t.finale;
  const root = useRef<HTMLElement>(null);
  const [wished, setWished] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".fn-cake", { y: 100, opacity: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "top 20%", scrub: 1 } });
      gsap.from(".fn-title", { scale: 0.6, opacity: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top 60%", end: "top 20%", scrub: 1 } });
      gsap.to(".fn-flame", { scaleY: 1.18, scaleX: 0.9, repeat: -1, yoyo: true, duration: 0.18, ease: "sine.inOut", transformOrigin: "50% 100%" });
      gsap.to(".fn-star", { opacity: 1, scale: 1.4, stagger: { each: 0.15, repeat: -1, yoyo: true }, duration: 1.2 });
    }, root);
    return () => ctx.revert();
  }, []);

  const wish = () => {
    if (wished) return;
    setWished(true);
    gsap.to(".fn-flame", { scale: 0, opacity: 0, duration: 0.4, overwrite: true });
    gsap.fromTo(".fn-smoke", { opacity: 0.8, y: 0, scale: 0.6 }, { opacity: 0, y: -70, scale: 1.8, duration: 2 });
    const box = root.current!.querySelector<HTMLElement>(".fn-burst")!;
    for (let i = 0; i < 70; i++) {
      const el = document.createElement("span");
      el.textContent = ["💗", "🌸", "✨", "💖", "🎉", "🌷"][i % 6];
      el.style.cssText = `position:absolute;left:50%;top:50%;font-size:${14 + Math.random() * 22}px;pointer-events:none`;
      box.appendChild(el);
      gsap.to(el, { x: (Math.random() - 0.5) * innerWidth * 0.95, y: -Math.random() * 520 - 60, rotate: Math.random() * 540 - 270, duration: 1.4 + Math.random(), ease: "power3.out" });
      gsap.to(el, { y: "+=420", opacity: 0, duration: 1.6, delay: 1.3 + Math.random() * 0.6, ease: "power1.in", onComplete: () => el.remove() });
    }
  };

  return (
    <section ref={root} className="grain relative overflow-hidden bg-gradient-to-b from-[#3b0f27] via-[#26091a] to-[#12040c] px-6 pb-16 pt-[16vh] text-center">
      {[...Array(18)].map((_, i) => (
        <span key={i} className="fn-star absolute text-gold opacity-30" style={{ left: `${(i * 53) % 100}%`, top: `${(i * 29) % 70}%`, fontSize: 8 + (i % 4) * 5 }}>✦</span>
      ))}
      <h2 className="fn-title font-display relative z-10 text-[clamp(2.4rem,8vw,6rem)] font-semibold italic leading-tight">
        <span className="gold-text">{f.h1}</span><br /><span className="rose-text">{f.h2}</span>
      </h2>
      <p className="font-script relative z-10 mt-2 text-4xl text-blush sm:text-5xl">{f.sub}</p>

      <div className="relative z-10 mx-auto mt-10 flex max-w-5xl flex-col items-center justify-center gap-10">
        <div className="fn-cake relative flex flex-col items-center">
          <div className="fn-burst absolute left-1/2 top-1/2 h-0 w-0" />
          <div className="relative h-24">
            <svg viewBox="0 0 24 40" className="fn-flame absolute -top-1 left-1/2 w-6 -translate-x-1/2" style={{ filter: "drop-shadow(0 0 14px #ffb347)" }}>
              <path d="M12 0C16 10 22 16 22 26a10 10 0 0 1-20 0C2 16 8 10 12 0Z" fill="#ffb347" /><path d="M12 14c3 5 6 8 6 12a6 6 0 0 1-12 0c0-4 3-7 6-12Z" fill="#fff3b0" />
            </svg>
            <div className="fn-smoke absolute left-1/2 top-0 h-8 w-3 -translate-x-1/2 rounded-full bg-white/50 opacity-0 blur-md" />
            <div className="mx-auto mt-9 h-14 w-2.5 rounded bg-gradient-to-b from-[#fff] to-[#ffb3c1]" />
          </div>
          <div className="h-12 w-64 rounded-t-3xl bg-gradient-to-b from-[#fff] to-[#ffd6dc] shadow-lg" />
          <div className="h-16 w-80 bg-gradient-to-b from-[#ff9aa8] to-[#e0607e] shadow-lg"><p className="font-script pt-2 text-4xl text-white">{f.cake}</p></div>
          <div className="h-3 w-[22rem] rounded-b-2xl bg-[#f3e4d2]" />
          <div className="mt-8 min-h-28">
            <AnimatePresence mode="wait">
              {!wished ? (
                <motion.button key="b" exit={{ opacity: 0, y: 10 }} onClick={wish} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
                  className="rounded-full bg-gradient-to-r from-rose to-[#a02653] px-8 py-4 text-xl text-white shadow-[0_10px_40px_rgba(224,96,126,.5)]">
                  {f.btn}
                </motion.button>
              ) : (
                <motion.p key="t" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", delay: 0.5 }}
                  className="font-display max-w-sm text-2xl italic leading-snug text-blush">
                  {f.done}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <p className="relative z-10 mt-20 text-lg tracking-widest text-blush/70">{f.foot}</p>
      <p className="font-script relative z-10 mt-8 text-3xl text-gold sm:text-5xl">{t.letter.from}<br />{t.letter.son} 💗</p>
    </section>
  );
}
