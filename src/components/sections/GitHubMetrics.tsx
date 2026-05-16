"use client";
import { useMemo } from "react";
import { motion } from "framer-motion";
import SectionHeader from "@/components/shared/SectionHeader";

function generateHeatmap() {
  const cells: { week: number; day: number; count: number }[] = [];
  for (let w = 0; w < 52; w++) {
    for (let d = 0; d < 7; d++) {
      const r = Math.random();
      cells.push({ week: w, day: d, count: r > 0.9 ? 4 : r > 0.75 ? 3 : r > 0.55 ? 2 : r > 0.35 ? 1 : 0 });
    }
  }
  return cells;
}

const heatColors = ["#111827", "#0e4429", "#006d32", "#26a641", "#39d353"];

const metricCards = [
  { label: "Public Repos", value: "24", icon: "📦", color: "#00d4ff" },
  { label: "Total Commits", value: "1,200+", icon: "⚡", color: "#a855f7" },
  { label: "Pull Requests", value: "340+", icon: "🔀", color: "#10b981" },
  { label: "Code Reviews", value: "180+", icon: "👁", color: "#ec4899" },
];

const perfMetrics = [
  { label: "API Latency Reduction", from: "400ms", to: "80ms", pct: 80, color: "#00d4ff" },
  { label: "System Uptime",         from: "98.5%", to: "99.9%", pct: 99, color: "#10b981" },
  { label: "CI/CD Success Rate",    from: "—",     to: "97%",   pct: 97, color: "#a855f7" },
  { label: "Test Coverage",         from: "—",     to: "85%",   pct: 85, color: "#f59e0b" },
];

export default function GitHubMetrics() {
  const heatmap = useMemo(() => generateHeatmap(), []);

  return (
    <section id="metrics" className="section-y relative overflow-hidden bg-black">
      <div className="pointer-events-none absolute left-0 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-electric-blue/[0.04] blur-[120px]" />

      <div className="section-container relative">
        <SectionHeader
          label="metrics"
          title="Engineering Metrics"
          subtitle="Real performance improvements and engineering output across projects and codebases."
        />

        {/* Stat cards */}
        <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {metricCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="card rounded-xl p-4 text-center"
              style={{ borderColor: `${card.color}18` }}
            >
              <span className="text-xl">{card.icon}</span>
              <div className="mt-2 font-[var(--font-space-grotesk)] text-xl font-bold" style={{ color: card.color }}>
                {card.value}
              </div>
              <div className="mt-0.5 text-xs text-[#64748b]">{card.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Contribution heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card mb-10 overflow-hidden rounded-2xl p-5"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="font-[var(--font-jetbrains-mono)] text-xs text-[#475569]">
              // contribution activity — last 52 weeks
            </p>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-[#475569]">Less</span>
              {heatColors.map((c) => (
                <div key={c} className="h-2.5 w-2.5 rounded-sm" style={{ background: c }} />
              ))}
              <span className="text-[10px] text-[#475569]">More</span>
            </div>
          </div>

          {/* Scrollable heatmap */}
          <div className="overflow-x-auto no-scrollbar">
            <div
              className="inline-grid gap-[3px]"
              style={{
                gridTemplateColumns: "repeat(52, 12px)",
                gridTemplateRows: "repeat(7, 12px)",
                minWidth: "calc(52 * 12px + 51 * 3px)",
              }}
            >
              {heatmap.map((cell, i) => (
                <div
                  key={i}
                  className="rounded-sm"
                  style={{
                    background: heatColors[cell.count],
                    gridColumn: cell.week + 1,
                    gridRow: cell.day + 1,
                  }}
                  title={`${cell.count} contribution${cell.count !== 1 ? "s" : ""}`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Performance metrics */}
        <div className="grid gap-3 sm:grid-cols-2">
          {perfMetrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="card rounded-xl p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-white">{m.label}</span>
                <div className="flex shrink-0 items-center gap-1.5 text-xs">
                  {m.from !== "—" && (
                    <>
                      <span className="text-[#475569] line-through">{m.from}</span>
                      <span className="text-[#475569]">→</span>
                    </>
                  )}
                  <span className="font-semibold" style={{ color: m.color }}>{m.to}</span>
                </div>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-white/[0.06]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${m.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: i * 0.08, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${m.color}, ${m.color}70)` }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
