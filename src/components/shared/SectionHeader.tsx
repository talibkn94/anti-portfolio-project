"use client";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeader({ label, title, subtitle, align = "center" }: SectionHeaderProps) {
  const isLeft = align === "left";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className={`mb-12 md:mb-16 ${isLeft ? "text-left" : "text-center"}`}
    >
      {label && (
        <p className={`mb-3 font-[var(--font-jetbrains-mono)] text-xs font-medium uppercase tracking-widest text-electric-blue ${isLeft ? "" : "mx-auto"}`}>
          {label}
        </p>
      )}
      <h2
        className="font-[var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
        style={{
          background: "linear-gradient(135deg, #f0f4ff 0%, #00d4ff 50%, #a855f7 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-sm leading-7 text-[#94a3b8] sm:text-base ${isLeft ? "max-w-xl" : "mx-auto max-w-2xl"}`}>
          {subtitle}
        </p>
      )}
      <div className={`mt-5 h-px w-16 bg-gradient-to-r from-electric-blue to-neon-purple ${isLeft ? "" : "mx-auto"}`} />
    </motion.div>
  );
}
