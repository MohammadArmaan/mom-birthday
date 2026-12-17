"use client";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { useLang } from "../LangContext";

export default function Wishes() {
  const { t } = useLang(); const WISHES = t.wishes.items;
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".ws-item");
      gsap.set(items, { opacity: 0, yPercent: 30, filter: "blur(12px)" });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=350%", scrub: 0.8, pin: true },
      });
      items.forEach((el, i) => {
        tl.to(el, { opacity: 1, yPercent: 0, filter: "blur(0px)", duration: 1 }, i * 2)
          .to(".ws-ring", { rotate: "+=72", scale: 1 + i * 0.08, duration: 2 }, i * 2)
          .to(".ws-count", { textContent: i + 1, snap: { textContent: 1 }, duration: 0.01 }, i * 2);
        if (i < items.length - 1) tl.to(el, { opacity: 0, yPercent: -30, filter: "blur(12px)", duration: 1 }, i * 2 + 1.4);
      });
      tl.to(".ws-bg", { backgroundPosition: "100% 100%", duration: items.length * 2 }, 0);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="grain relative flex h-[100svh] items-center justify-center overflow-hidden bg-[#26091a] px-6 text-center">
      <div className="ws-bg absolute inset-0 bg-[length:200%_200%] bg-[radial-gradient(circle_at_30%_30%,#7a2150,transparent_45%),radial-gradient(circle_at_75%_70%,#a02653,transparent_45%)]" />
      <div className="ws-ring absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gold/40" />
      <p className="font-script absolute left-1/2 top-[9svh] -translate-x-1/2 text-4xl text-gold sm:text-5xl">{t.wishes.title}</p>
      <div className="relative z-10 grid w-full max-w-3xl place-items-center">
        {WISHES.map((w) => (
          <div key={w.k} className="ws-item col-start-1 row-start-1">
            <h3 className="font-display rose-text text-[clamp(3.5rem,16vw,10rem)] font-semibold italic leading-none">{w.k}</h3>
            <p className="font-display mt-4 text-[clamp(1.3rem,3.5vw,2.2rem)] italic leading-snug text-blush">{w.t}</p>
          </div>
        ))}
      </div>
      <p className="absolute bottom-[8svh] left-1/2 -translate-x-1/2 tracking-[.4em] text-gold/80">
        <span className="ws-count">1</span> / {WISHES.length}
      </p>
    </section>
  );
}
