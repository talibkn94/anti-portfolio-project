"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills, skillCategories } from "@/data/skills";
import SectionHeader from "@/components/shared/SectionHeader";
import TechIcon from "@/components/shared/TechIcon";

export default function SkillsSection() {
  const [active, setActive] = useState("Backend Engineering");
  const filtered = skills.filter((s) => s.category === active);

  return (
    <section id="skills" className="section-y relative overflow-hidden bg-[#030712]">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-25" />

      <div className="section-container relative">
        <SectionHeader
          label="expertise"
          title="Technical Skills"
          subtitle="Production-tested expertise across backend engineering, fintech, streaming, and cloud infrastructure."
        />

        {/* Category tabs — horizontal scroll on mobile */}
        <div className="mb-10 -mx-1 overflow-x-auto pb-2 no-scrollbar">
          <div className="flex min-w-max gap-2 px-1">
            {skillCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all duration-250 ${
                  active === cat
                    ? "bg-gradient-to-r from-electric-blue to-neon-purple text-white shadow-[0_0_16px_rgba(0,212,255,0.3)]"
                    : "border border-white/[0.08] bg-white/[0.03] text-[#94a3b8] hover:border-white/[0.14] hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filtered.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: i * 0.04 }}
                className="card flex flex-col gap-3 rounded-xl p-4 transition-all duration-300 hover:border-white/[0.1]"
              >
                {/* Icon + name row */}
                <div className="flex items-center gap-3">
                  <TechIcon name={skill.icon} size={22} showLabel={false} />
                  <span className="flex-1 truncate text-sm font-medium text-white">
                    {skill.name}
                  </span>
                  <span className="shrink-0 font-[var(--font-jetbrains-mono)] text-xs font-medium text-electric-blue">
                    {skill.level}%
                  </span>
                </div>
                {/* Progress bar */}
                <div className="h-1 overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: i * 0.04, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-electric-blue to-neon-purple"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
