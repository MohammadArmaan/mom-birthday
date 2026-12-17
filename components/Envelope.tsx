"use client";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useLang } from "./LangContext";
import LangPicker from "./LangPicker";

export default function Envelope({ onOpen }: { onOpen: () => void }) {
  const { t } = useLang(); const e = t.envelope;
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#5a1a3a,#26091a_70%)] px-6 text-center"
      exit={{ opacity: 0, scale: 1.15, filter: "blur(10px)" }} transition={{ duration: 1 }}
    >
      {[...Array(14)].map((_, i) => (
        <motion.span key={i} className="absolute text-rose/50" style={{ left: `${(i * 73) % 100}%`, top: `${(i * 37) % 100}%` }}
          animate={{ y: [0, -24, 0], opacity: [0.2, 0.7, 0.2] }} transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.3 }}>
          <Heart size={10 + (i % 4) * 6} fill="currentColor" />
        </motion.span>
      ))}
      <div className="mb-8 flex flex-col items-center gap-2">
        <LangPicker />
        <span className="text-xs tracking-widest text-blush/70">{t.chooseLang}</span>
      </div>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="font-script mb-8 text-4xl text-blush sm:text-5xl">{e.title}</motion.p>
      <motion.button onClick={onOpen} aria-label={e.aria}
        initial={{ scale: 0.7, opacity: 0, rotate: -6 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: "spring", delay: 0.6, damping: 12 }}
        whileHover={{ scale: 1.05, rotate: 1 }} whileTap={{ scale: 0.95 }} className="relative h-48 w-72 sm:h-56 sm:w-80">
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#f6d9cf] to-[#e9b5a8] shadow-[0_30px_80px_rgba(0,0,0,.55)]" />
        <div className="absolute inset-x-0 top-0 h-1/2 origin-top rounded-t-lg bg-gradient-to-b from-[#f0c9bd] to-[#e3a899]"
          style={{ clipPath: "polygon(0 0,100% 0,50% 100%)" }} />
        <motion.div className="absolute left-1/2 top-[44%] z-10 -translate-x-1/2 -translate-y-1/2 text-rose" animate={{ scale: [1, 1.18, 1] }} transition={{ duration: 1.4, repeat: Infinity }}>
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#e0607e] to-[#a02653] shadow-lg"><Heart size={26} fill="#fff" stroke="none" /></div>
        </motion.div>
        <span className="font-display absolute bottom-5 left-0 right-0 text-lg italic text-wine/80">{e.for}</span>
      </motion.button>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.6, 1] }} transition={{ delay: 1.4, duration: 2 }} className="mt-10 tracking-[.3em] text-sm uppercase text-gold">
        {e.tap}
      </motion.p>
    </motion.div>
  );
}
