"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

// Fixed full-screen canvas of drifting petals & hearts, driven by the GSAP ticker.
export default function Petals({ density = 38 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, ctx = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2);
    const size = () => { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; c.style.width = W + "px"; c.style.height = H + "px"; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener("resize", size);
    const cols = ["#ffb3c1", "#ff8fa3", "#ffd6dc", "#f9c6a8", "#ffe1a8", "#e0607e"];
    const mk = (init = false) => ({
      x: Math.random() * W, y: init ? Math.random() * H : -30, s: 6 + Math.random() * 12, vy: 0.4 + Math.random() * 0.9,
      vx: (Math.random() - 0.5) * 0.4, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.03, sw: Math.random() * 6.28,
      heart: Math.random() < 0.22, col: cols[(Math.random() * cols.length) | 0], a: 0.35 + Math.random() * 0.5,
    });
    const ps = Array.from({ length: reduce ? 8 : density }, () => mk(true));
    const heart = (s: number) => { ctx.beginPath(); ctx.moveTo(0, s * .35); ctx.bezierCurveTo(-s, -s * .3, -s * .5, -s, 0, -s * .45); ctx.bezierCurveTo(s * .5, -s, s, -s * .3, 0, s * .35); ctx.fill(); };
    const petal = (s: number) => { ctx.beginPath(); ctx.moveTo(0, -s); ctx.bezierCurveTo(s * .9, -s * .5, s * .7, s * .6, 0, s); ctx.bezierCurveTo(-s * .7, s * .6, -s * .9, -s * .5, 0, -s); ctx.fill(); };
    const tick = () => {
      ctx.clearRect(0, 0, W, H);
      for (const p of ps) {
        p.sw += 0.02; p.x += p.vx + Math.sin(p.sw) * 0.5; p.y += p.vy; p.r += p.vr;
        if (p.y > H + 30) Object.assign(p, mk());
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = p.a; ctx.fillStyle = p.col;
        p.heart ? heart(p.s * .8) : petal(p.s * .6); ctx.restore();
      }
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); removeEventListener("resize", size); };
  }, [density]);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-30" aria-hidden />;
}
