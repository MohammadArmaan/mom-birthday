"use client";
import { motion } from "framer-motion";
import { Music, VolumeX } from "lucide-react";
import { useMusic } from "./MusicContext";
import { useLang } from "./LangContext";

export default function MusicButton() {
  const { playing, toggle } = useMusic(); const { t } = useLang();
  return (
    <motion.button
      onClick={toggle}
      aria-label={playing ? t.music.off : t.music.on}
      aria-pressed={playing}
      initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 1, type: "spring" }}
      whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
      className="fixed right-4 top-4 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-white/25 text-rose shadow-[0_8px_30px_rgba(224,96,126,.35)] backdrop-blur-md sm:right-6 sm:top-6"
    >
      {playing && [0, 1].map((i) => (
        <motion.span key={i} className="absolute inset-0 rounded-full border-2 border-rose/60"
          animate={{ scale: [1, 1.7], opacity: [0.7, 0] }} transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.9, ease: "easeOut" }} />
      ))}
      {playing ? (
        <div className="flex h-5 items-end gap-[3px]">
          {[0, 1, 2, 3].map((i) => (
            <motion.span key={i} className="w-[3px] rounded-full bg-rose" animate={{ height: ["30%", "100%", "45%", "85%", "30%"] }}
              transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.15 }} style={{ height: "40%" }} />
          ))}
        </div>
      ) : (<span className="relative"><Music size={22} /><VolumeX size={12} className="absolute -bottom-2 -right-2" /></span>)}
    </motion.button>
  );
}
