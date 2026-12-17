"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

// Thin rose→gold bar at the top that fills as you scroll the page.
export default function Progress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = gsap.to(bar.current, {
      scaleX: 1, ease: "none",
      scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 },
    });
    return () => { t.scrollTrigger?.kill(); t.kill(); };
  }, []);
  return <div ref={bar} aria-hidden className="fixed inset-x-0 top-0 z-[55] h-1 origin-left scale-x-0 bg-gradient-to-r from-rose via-[#ff9aa8] to-gold" />;
}
