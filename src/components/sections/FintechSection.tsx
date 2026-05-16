"use client";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import SectionHeader from "@/components/shared/SectionHeader";
import GlowCard from "@/components/shared/GlowCard";
import TechIcon from "@/components/shared/TechIcon";

const fintechProjects = projects.filter((p) => p.category === "Fintech");

/* Nodes in % of viewBox width/height — spread vertically to avoid crowding */
const archNodes = [
  { id: "client",    label: "Client",           x: 7,  y: 50, color: "#94a3b8" },
  { id: "gateway",   label: "API Gateway",      x: 25, y: 50, color: "#00d4ff" },
  { id: "payment",   label: "Payment Svc",      x: 46, y: 22, color: "#00d4ff" },
  { id: "wallet",    label: "Wallet Svc",       x: 46, y: 50, color: "#10b981" },
  { id: "billing",   label: "Billing Svc",      x: 46, y: 78, color: "#a855f7" },
  { id: "gateways",  label: "Stripe/Paystack",  x: 68, y: 22, color: "#635bff" },
  { id: "kafka",     label: "Kafka",            x: 68, y: 50, color: "#f59e0b" },
  { id: "db",        label: "MySQL / Redis",    x: 68, y: 78, color: "#4479a1" },
  { id: "recon",     label: "Reconciliation",   x: 87, y: 50, color: "#ec4899" },
];

const archEdges = [
  [0, 1], [1, 2], [1, 3], [1, 4],
  [2, 5], [2, 6], [3, 6], [4, 6],
  [5, 8], [6, 8], [3, 7], [4, 7],
];

export default function FintechSection() {
  return (
    <section id="fintech" className="section-y relative overflow-hidden bg-[#030712]">
      <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-electric-blue/[0.04] blur-[140px]" />

      <div className="section-container relative">
        <SectionHeader
          label="fintech"
          title="Fintech Infrastructure"
          subtitle="Enterprise-grade payment systems, wallet management, and subscription billing built for production scale."
          align="left"
        />

        {/* Architecture diagram */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card mb-12 overflow-hidden rounded-2xl p-6"
        >
          <p className="mb-4 font-[var(--font-jetbrains-mono)] text-xs text-[#475569]">
            // payment infrastructure — data flow
          </p>
          {/* Fixed-aspect SVG so nodes don't get clipped */}
          <div className="w-full">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="xMidYMid meet"
              className="w-full"
              style={{ height: "clamp(200px, 30vw, 340px)" }}
            >
              {/* Edges */}
              {archEdges.map(([a, b], i) => {
                const from = archNodes[a];
                const to = archNodes[b];
                return (
                  <motion.line
                    key={i}
                    x1={from.x} y1={from.y}
                    x2={to.x}   y2={to.y}
                    stroke="rgba(0,212,255,0.18)"
                    strokeWidth="0.4"
                    strokeDasharray="2 2"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.08 }}
                  />
                );
              })}
              {/* Nodes */}
              {archNodes.map((node, i) => (
                <motion.g
                  key={node.id}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.06, type: "spring" }}
                  style={{ transformOrigin: `${node.x}% ${node.y}%`, transformBox: "fill-box" }}
                >
                  {/* Background rect */}
                  <rect
                    x={node.x - 9.5} y={node.y - 4}
                    width={19} height={8}
                    rx={1.5}
                    fill={node.color + "15"}
                    stroke={node.color + "50"}
                    strokeWidth="0.4"
                  />
                  <text
                    x={node.x} y={node.y + 1.2}
                    textAnchor="middle"
                    fill="white"
                    fontSize="2.1"
                    fontFamily="var(--font-jetbrains-mono)"
                  >
                    {node.label}
                  </text>
                </motion.g>
              ))}
            </svg>
          </div>
        </motion.div>

        {/* Project cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {fintechProjects.map((project, i) => (
            <GlowCard key={project.id} delay={i * 0.1} glowColor={project.color + "18"}>
              <div className="flex h-full flex-col p-5">
                <div
                  className="mb-4 h-0.5 w-10 rounded-full"
                  style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
                />
                <span
                  className="mb-2 inline-block self-start rounded-full px-2.5 py-0.5 text-xs font-medium"
                  style={{ background: project.color + "18", color: project.color }}
                >
                  {project.category}
                </span>
                <h3 className="font-[var(--font-space-grotesk)] text-sm font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-5 text-[#64748b]">{project.description}</p>

                {/* 2×2 metrics */}
                <div className="mt-4 grid grid-cols-2 gap-1.5">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg border border-white/[0.05] bg-white/[0.02] px-2 py-2 text-center"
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

                {/* Tech icons */}
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.05] pt-3">
                  {project.techStack.slice(0, 7).map((t) => (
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
