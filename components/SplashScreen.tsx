"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const TEXT = "SUBCONSCIOUSLY";
const CHARS = TEXT.split("");

/* Total animation duration: last char index 13 × 0.04 + 0.3 + 0.8 ≈ 1.62 s
   Dismiss after 2.5 s so users see the settled state briefly. */
const DISMISS_AFTER = 2500;

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), DISMISS_AFTER);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-200 flex items-center justify-center overflow-hidden"
          style={{ background: "#140a26" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Background grid */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(122,90,230,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(122,90,230,0.6) 1px, transparent 1px)",
              backgroundSize: "clamp(24px,5vw,60px) clamp(24px,5vw,60px)",
            }}
          />

          {/* Ambient orbs */}
          <div
            aria-hidden
            className="absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full blur-[120px] pointer-events-none"
            style={{ background: "rgba(122,90,230,0.18)" }}
          />
          <div
            aria-hidden
            className="absolute -right-20 top-1/3 h-72 w-72 rounded-full blur-[100px] pointer-events-none"
            style={{ background: "rgba(230,74,135,0.14)" }}
          />

          {/* Corner accents */}
          <div className="absolute top-8 left-8 border-l border-t border-[rgba(122,90,230,0.4)] w-10 h-10" />
          <div className="absolute top-8 right-8 border-r border-t border-[rgba(122,90,230,0.4)] w-10 h-10" />
          <div className="absolute bottom-8 left-8 border-l border-b border-[rgba(230,74,135,0.4)] w-10 h-10" />
          <div className="absolute bottom-8 right-8 border-r border-b border-[rgba(230,74,135,0.4)] w-10 h-10" />

          {/* Text */}
          <div className="relative z-10 w-full px-4 flex justify-center">
            <div className="flex flex-wrap justify-center items-center w-full">
              {CHARS.map((char, i) => (
                <div
                  key={i}
                  className="relative overflow-hidden"
                  style={{ padding: "0 0.05em" }}
                >
                  {/* Main character — fades in with blur */}
                  <motion.span
                    initial={{ opacity: 0, filter: "blur(12px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    transition={{ delay: i * 0.04 + 0.3, duration: 0.8 }}
                    className="block text-[8vw] sm:text-[7vw] lg:text-[5.5vw] leading-none font-black text-white tracking-tighter"
                  >
                    {char}
                  </motion.span>

                  {/* Top slice — violet */}
                  <motion.span
                    initial={{ x: "-100%", opacity: 0 }}
                    animate={{ x: "100%", opacity: [0, 1, 0] }}
                    transition={{
                      duration: 0.65,
                      delay: i * 0.04,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 text-[8vw] sm:text-[7vw] lg:text-[5.5vw] leading-none font-black tracking-tighter z-10 pointer-events-none"
                    style={{
                      clipPath: "polygon(0 0, 100% 0, 100% 35%, 0 35%)",
                      color: "#7a5ae6",
                    }}
                  >
                    {char}
                  </motion.span>

                  {/* Middle slice — white / light */}
                  <motion.span
                    initial={{ x: "100%", opacity: 0 }}
                    animate={{ x: "-100%", opacity: [0, 1, 0] }}
                    transition={{
                      duration: 0.65,
                      delay: i * 0.04 + 0.1,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 text-[8vw] sm:text-[7vw] lg:text-[5.5vw] leading-none font-black tracking-tighter z-10 pointer-events-none"
                    style={{
                      clipPath: "polygon(0 35%, 100% 35%, 100% 65%, 0 65%)",
                      color: "rgba(255,255,255,0.85)",
                    }}
                  >
                    {char}
                  </motion.span>

                  {/* Bottom slice — pink */}
                  <motion.span
                    initial={{ x: "-100%", opacity: 0 }}
                    animate={{ x: "100%", opacity: [0, 1, 0] }}
                    transition={{
                      duration: 0.65,
                      delay: i * 0.04 + 0.2,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 text-[8vw] sm:text-[7vw] lg:text-[5.5vw] leading-none font-black tracking-tighter z-10 pointer-events-none"
                    style={{
                      clipPath: "polygon(0 65%, 100% 65%, 100% 100%, 0 100%)",
                      color: "#e64a87",
                    }}
                  >
                    {char}
                  </motion.span>
                </div>
              ))}
            </div>
          </div>

          {/* Tagline fade-in */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.6 }}
            className="absolute bottom-16 text-[10px] uppercase tracking-[0.5em] font-bold"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            Rewire Your Mind
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
