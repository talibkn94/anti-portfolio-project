"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/projects";
import SectionHeader from "@/components/shared/SectionHeader";
import GlowCard from "@/components/shared/GlowCard";
import TechIcon from "@/components/shared/TechIcon";

const filters = ["All", "Fintech", "Streaming", "Analytics", "SaaS"];

export default function ProjectsSection() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section-y relative overflow-hidden bg-[#030712]">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" />

      <div className="section-container relative">
        <SectionHeader
          label="work"
          title="All Projects"
          subtitle="A complete look at the systems I've built — from payment gateways to real-time analytics platforms."
        />

        {/* Filter pills */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full px-5 py-2 text-xs font-medium transition-all duration-250 ${
                active === f
                  ? "bg-gradient-to-r from-electric-blue to-neon-purple text-white shadow-[0_0_16px_rgba(0,212,255,0.25)]"
                  : "border border-white/[0.08] bg-white/[0.03] text-[#94a3b8] hover:border-white/[0.14] hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((project, i) => (
              <GlowCard key={project.id} delay={i * 0.06} glowColor={project.color + "18"}>
                <div className="flex h-full flex-col p-5">
                  {/* Top accent line */}
                  <div
                    className="mb-4 h-0.5 w-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${project.color}80, transparent)` }}
                  />

                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                      style={{ background: project.color + "18", color: project.color }}
                    >
                      {project.category}
                    </span>
                    <span className="font-[var(--font-jetbrains-mono)] text-[11px] text-[#475569]">
                      #{String(project.id).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-3 font-[var(--font-space-grotesk)] text-sm font-semibold text-white leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-5 text-[#64748b]">
                    {project.description}
                  </p>

                  {/* Top 2 metrics */}
                  <div className="mt-4 grid grid-cols-2 gap-1.5">
                    {project.metrics.slice(0, 2).map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg border border-white/[0.05] bg-white/[0.02] p-2"
                      >
                        <div className="font-[var(--font-space-grotesk)] text-sm font-bold" style={{ color: project.color }}>
                          {m.value}
                        </div>
                        <div className="text-[10px] text-[#475569]">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Feature tags */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {project.features.slice(0, 3).map((f) => (
                      <span
                        key={f}
                        className="rounded border border-white/[0.07] px-1.5 py-0.5 text-[10px] text-[#64748b]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* Tech icons */}
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.05] pt-3">
                    {project.techStack.slice(0, 6).map((t) => (
                      <TechIcon key={t} name={t} size={16} showLabel={false} />
                    ))}
                  </div>
                </div>
              </GlowCard>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
