"use client";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import SectionHeader from "@/components/shared/SectionHeader";
import GlowCard from "@/components/shared/GlowCard";
import TechIcon from "@/components/shared/TechIcon";

const streamingProjects = projects.filter((p) => p.category === "Streaming");

const capabilities = [
  { icon: "📺", title: "Live Streaming", desc: "WOWZA & MUX-powered real-time broadcast with adaptive bitrate streaming." },
  { icon: "🎬", title: "VOD Platform", desc: "5K+ content library with CDN-optimized delivery, transcoding, and DRM." },
  { icon: "📊", title: "Real-time Analytics", desc: "Viewer metrics and stream health via Elasticsearch & Grafana dashboards." },
  { icon: "⚖️", title: "Auto-scaling", desc: "Dynamic architecture supporting 10K+ concurrent sessions automatically." },
  { icon: "🔄", title: "Live-to-VOD", desc: "Automated workflows converting live broadcasts to on-demand content." },
  { icon: "🌐", title: "CDN Optimization", desc: "Multi-CDN routing achieving sub-50ms global delivery latency." },
];

export default function StreamingSection() {
  return (
    <section id="streaming" className="section-y relative overflow-hidden bg-black">
      <div className="pointer-events-none absolute left-0 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-neon-purple/[0.04] blur-[140px]" />

      <div className="section-container relative">
        <SectionHeader
          label="streaming"
          title="OTT Streaming"
          subtitle="Production-grade streaming platforms handling live sports, VOD libraries, and real-time analytics at scale."
          align="left"
        />

        {/* Capability cards */}
        <div className="mb-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="card rounded-xl p-5 transition-all duration-300 hover:border-neon-purple/25"
            >
              <span className="text-xl leading-none">{cap.icon}</span>
              <h3 className="mt-3 font-[var(--font-space-grotesk)] text-sm font-semibold text-white">
                {cap.title}
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-[#64748b]">{cap.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Project cards */}
        <div className="grid gap-5 lg:grid-cols-2">
          {streamingProjects.map((project, i) => (
            <GlowCard key={project.id} delay={i * 0.12} glowColor={project.color + "18"}>
              <div className="flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className="inline-block rounded-full px-2.5 py-0.5 text-xs font-medium"
                      style={{ background: project.color + "18", color: project.color }}
                    >
                      {project.category}
                    </span>
                    <h3 className="mt-2 font-[var(--font-space-grotesk)] text-base font-bold text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 flex-1 text-sm leading-6 text-[#64748b]">{project.description}</p>

                {/* 4-col metrics */}
                <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg border border-white/[0.05] bg-white/[0.02] p-2.5 text-center"
                    >
                      <div className="font-[var(--font-space-grotesk)] text-sm font-bold" style={{ color: project.color }}>
                        {m.value}
                      </div>
                      <div className="text-[10px] text-[#475569]">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap gap-1">
                  {project.features.map((f) => (
                    <span
                      key={f}
                      className="rounded-full px-2 py-0.5 text-[10px]"
                      style={{ background: project.color + "12", color: project.color }}
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.05] pt-3">
                  {project.techStack.map((t) => (
                    <TechIcon key={t} name={t} size={16} showLabel={false} />
                  ))}
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
