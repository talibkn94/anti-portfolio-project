"use client";
import { motion } from "framer-motion";
import { experiences } from "@/data/experience";
import SectionHeader from "@/components/shared/SectionHeader";
import GlowCard from "@/components/shared/GlowCard";
import TechIcon from "@/components/shared/TechIcon";

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-y relative overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />

      <div className="section-container relative">
        <SectionHeader
          label="career"
          title="Experience"
          subtitle="4+ years engineering production systems across fintech, OTT streaming, and cloud-native platforms."
        />

        <div className="relative">
          {/* Timeline spine — visible md+ */}
          <div className="absolute left-[7px] top-3 hidden h-[calc(100%-1.5rem)] w-px bg-gradient-to-b from-electric-blue/60 via-neon-purple/30 to-transparent md:block" />

          <div className="flex flex-col gap-10">
            {experiences.map((exp, i) => (
              <div key={exp.id} className="relative md:pl-10">
                {/* Timeline dot */}
                <div className="absolute left-0 top-6 hidden h-3.5 w-3.5 -translate-x-[3px] items-center justify-center rounded-full border-2 border-electric-blue bg-black md:flex">
                  <div className="h-1.5 w-1.5 rounded-full bg-electric-blue" />
                </div>

                <GlowCard delay={i * 0.12}>
                  <div className="p-6 sm:p-8">
                    {/* Header: role left, period right — grid prevents period from ever wrapping below */}
                    <div className="grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-2">
                      <div>
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-electric-blue/10 px-2.5 py-0.5 text-xs font-medium text-electric-blue">
                            {exp.type}
                          </span>
                          {i === 0 && (
                            <span className="rounded-full bg-neon-green/10 px-2.5 py-0.5 text-xs font-medium text-neon-green">
                              Current
                            </span>
                          )}
                        </div>
                        <h3 className="font-[var(--font-space-grotesk)] text-lg font-bold text-white sm:text-xl">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-sm text-[#94a3b8]">{exp.company}</p>
                      </div>
                      <span className="whitespace-nowrap rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 font-[var(--font-jetbrains-mono)] text-xs text-[#475569]">
                        {exp.period}
                      </span>
                    </div>

                    <p className="mt-5 text-sm leading-6 text-[#64748b]">{exp.description}</p>

                    {/* Achievements — no bullet points, plain clean lines */}
                    <ul className="mt-4 list-none space-y-2.5 pl-0">
                      {exp.achievements.map((ach) => (
                        <li key={ach} className="text-sm leading-5 text-[#94a3b8]">
                          {ach}
                        </li>
                      ))}
                    </ul>

                    {/* Metrics — child cards with clear gap so they don't touch */}
                    <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                      {exp.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-4 text-center"
                        >
                          <div className="font-[var(--font-space-grotesk)] text-base font-bold text-electric-blue sm:text-lg">
                            {m.value}
                          </div>
                          <div className="mt-1 text-[11px] leading-tight text-[#475569]">{m.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Tech icons */}
                    <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                      {exp.techStack.map((tech) => (
                        <TechIcon key={tech} name={tech} size={18} showLabel={false} />
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
