"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLang } from "../LangContext";

const LINES = [
  "Dear Mummy,",
  "I may not say it enough, but every single day I am grateful that you are my mother.",
  "You taught me how to walk, how to speak, how to be kind, and how to get back up every time I fell.",
  "You carried my worries as if they were your own, and you hid your tears so I could keep smiling.",
  "I know I have been stubborn, and I know I have not always been the child you deserved.",
  "But I promise to take care of you, Mummy, the way you took care of me.",
  "Thank you for everything. Thank you for being you.",
  "I love you more than words can ever hold.",
];

export default function Letter() {
  const { t } = useLang(); const LINES = t.letter.lines;
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".lt-paper", { y: 120, rotate: -2, opacity: 0.3 }, { y: 0, rotate: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 90%", end: "top 30%", scrub: 1 } });
      gsap.fromTo(".lt-line", { opacity: 0.08, y: 12 }, { opacity: 1, y: 0, stagger: 1, ease: "none",
        scrollTrigger: { trigger: ".lt-paper", start: "top 45%", end: "bottom 70%", scrub: 0.8 } });
      gsap.fromTo(".lt-sign", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", ease: "none", scrollTrigger: { trigger: ".lt-sign", start: "top 85%", end: "top 55%", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="relative bg-gradient-to-b from-[#26091a] to-[#3b0f27] px-4 py-[14vh] sm:px-6">
      <div dir={t.dir} className="lt-paper relative mx-auto max-w-2xl rounded-sm bg-[#fffaf2] px-7 py-14 shadow-[0_40px_100px_rgba(0,0,0,.6)] sm:px-14"
        style={{ backgroundImage: "repeating-linear-gradient(transparent 0 2.2rem, rgba(224,96,126,.14) 2.2rem calc(2.2rem + 1px))" }}>
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-4xl">💌</div>
        {LINES.map((l, i) => (
          <p key={i} className={`lt-line font-display mb-6 text-[1.35rem] leading-[1.8] text-wine ${i === 0 ? "font-script text-4xl sm:text-5xl" : ""}`}>{l}</p>
        ))}
        <p className="lt-sign font-script mt-10 text-end text-4xl text-rose sm:text-5xl">{t.letter.sign}</p>
        <p className="lt-sign font-script mt-2 text-end text-3xl text-wine sm:text-4xl">{t.letter.from}<br />{t.letter.son}</p>
      </div>
    </section>
  );
}
