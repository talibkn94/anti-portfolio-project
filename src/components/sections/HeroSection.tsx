"use client";
import { useEffect, useState, Suspense } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";

const ParticleField = dynamic(() => import("@/components/three/ParticleField"), {
  ssr: false,
  loading: () => null,
});

const roles = [
  "Senior Backend Engineer",
  "Fintech Infrastructure Architect",
  "OTT Streaming Engineer",
  "Microservices Specialist",
  "Payment Systems Expert",
];

const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "50K+", label: "Daily Transactions" },
  { value: "10K+", label: "Concurrent Viewers" },
  { value: "99.9%", label: "System Uptime" },
];

export default function HeroSection() {
  const { scrollY } = useScroll();
  const scrollOpacity = useTransform(scrollY, [0, 100], [1, 0]);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 58);
      } else {
        timeout = setTimeout(() => setTyping(false), 2200);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 28);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black pt-16">
      {/* 3D particle background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Suspense fallback={null}>
          <ParticleField />
        </Suspense>
      </div>

      {/* Subtle grid */}
      <div className="bg-grid pointer-events-none absolute inset-0 z-[1]" />

      {/* Ambient glow blobs */}
      <div className="pointer-events-none absolute left-1/4 top-1/3 z-[1] h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-blue/[0.07] blur-[130px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 z-[1] h-[400px] w-[400px] translate-x-1/2 translate-y-1/2 rounded-full bg-neon-purple/[0.07] blur-[130px]" />

      <div className="section-container relative z-10 flex flex-col items-center py-24 text-center">
        {/* Available badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-neon-green/25 bg-neon-green/[0.08] px-4 py-1.5 text-xs font-medium text-neon-green"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-green opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-neon-green" />
          </span>
          Available for new opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="font-[var(--font-space-grotesk)] text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Talib{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #00d4ff 0%, #a855f7 60%, #00ffff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Mohammad
          </span>
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-5 flex h-9 items-center justify-center font-[var(--font-jetbrains-mono)] text-base font-medium text-electric-blue sm:text-lg md:text-xl"
        >
          <span>{displayed}</span>
          <span className="ml-0.5 inline-block h-5 w-0.5 animate-[terminal-blink_1s_ease-in-out_infinite] bg-electric-blue align-middle" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.5 }}
          className="mx-auto mt-7 max-w-xl text-base leading-7 text-[#94a3b8] sm:text-lg sm:leading-8"
        >
          Engineering scalable fintech and streaming infrastructures for modern digital
          platforms — 4+ years of production-grade microservices and payment systems.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.65 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-electric-blue to-neon-purple px-7 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,212,255,0.25)] transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,212,255,0.45)]"
          >
            <span className="relative z-10">View My Work</span>
            <span className="absolute inset-0 bg-gradient-to-r from-neon-purple to-electric-blue opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </a>
          <a
            href="#contact"
            className="rounded-xl border border-white/[0.12] bg-white/[0.04] px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/[0.2] hover:bg-white/[0.07]"
          >
            Get In Touch
          </a>
        </motion.div>

        {/* Stats grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.8 }}
          className="mt-16 grid w-full max-w-2xl grid-cols-2 overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] sm:grid-cols-4"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col items-center gap-1 bg-[#0a0e1a]/50 px-4 py-5 backdrop-blur-sm ${
                i < stats.length - 1 ? "border-r border-white/[0.04]" : ""
              } ${i === 1 ? "border-r-0 sm:border-r border-b sm:border-b-0 border-white/[0.04]" : ""}`}
            >
              <span className="font-[var(--font-space-grotesk)] text-2xl font-bold text-electric-blue sm:text-3xl">
                {s.value}
              </span>
              <span className="text-center text-[11px] leading-tight text-[#64748b] sm:text-xs">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: scrollOpacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="font-[var(--font-jetbrains-mono)] text-[10px] uppercase tracking-widest text-[#475569]">scroll</span>
        <div className="h-8 w-px bg-gradient-to-b from-electric-blue/50 to-transparent" />
      </motion.div>
    </section>
  );
}
