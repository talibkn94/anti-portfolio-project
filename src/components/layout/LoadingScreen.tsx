"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const bootLines = [
  "Initializing runtime environment...",
  "Loading fintech infrastructure modules...",
  "Bootstrapping payment gateway connectors...",
  "Starting OTT streaming services...",
  "Mounting distributed system topology...",
  "Applying security protocols...",
  "System ready.",
];

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let lineIdx = 0;
    const lineInterval = setInterval(() => {
      if (lineIdx < bootLines.length) {
        setVisibleLines((prev) => [...prev, bootLines[lineIdx]]);
        setProgress(Math.round(((lineIdx + 1) / bootLines.length) * 100));
        lineIdx++;
      } else {
        clearInterval(lineInterval);
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 600);
        }, 300);
      }
    }, 220);
    return () => clearInterval(lineInterval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black"
        >
          {/* Background grid */}
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />

          {/* Glow center */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-blue/10 blur-[100px]" />

          <div className="relative w-full max-w-lg px-8">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-10 flex items-center justify-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-electric-blue to-neon-purple shadow-[0_0_30px_rgba(0,212,255,0.4)]">
                <span className="font-[var(--font-space-grotesk)] text-sm font-bold text-white">TM</span>
              </div>
              <span className="font-[var(--font-space-grotesk)] text-lg font-semibold text-white">
                talib<span className="text-electric-blue">.dev</span>
              </span>
            </motion.div>

            {/* Terminal output */}
            <div className="mb-6 min-h-[160px] rounded-xl border border-white/[0.06] bg-[#0a0e1a]/80 p-5 font-[var(--font-jetbrains-mono)] text-xs backdrop-blur-xl">
              <div className="mb-3 flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
                <div className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
                <span className="ml-2 text-[10px] text-[#475569]">talib@portfolio ~ boot</span>
              </div>
              <div className="space-y-1.5">
                {visibleLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex gap-2"
                  >
                    <span className="text-electric-blue">›</span>
                    <span className={i === visibleLines.length - 1 && line === "System ready." ? "text-neon-green" : "text-[#94a3b8]"}>
                      {line}
                    </span>
                  </motion.div>
                ))}
                {visibleLines.length < bootLines.length && (
                  <span className="inline-block h-3.5 w-1.5 animate-[terminal-blink_0.8s_ease-in-out_infinite] bg-electric-blue" />
                )}
              </div>
            </div>

            {/* Progress bar */}
            <div className="flex items-center gap-4">
              <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-electric-blue to-neon-purple"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" style={{ animation: "shimmer 2s linear infinite", backgroundSize: "200% 100%" }} />
              </div>
              <span className="w-8 font-[var(--font-jetbrains-mono)] text-xs text-electric-blue">
                {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
