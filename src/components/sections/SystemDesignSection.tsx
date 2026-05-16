"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "@/components/shared/SectionHeader";

const diagrams = [
  {
    id: "microservices",
    label: "Microservices",
    color: "#00d4ff",
    description: "Event-driven microservices with API gateway, service mesh, and async communication via Kafka.",
    nodes: [
      { id: "gateway",  label: "API Gateway",   x: 50, y: 8 },
      { id: "auth",     label: "Auth",          x: 18, y: 33 },
      { id: "payment",  label: "Payment",       x: 50, y: 33 },
      { id: "notif",    label: "Notification",  x: 82, y: 33 },
      { id: "kafka",    label: "Kafka",         x: 50, y: 60 },
      { id: "mysql",    label: "MySQL",         x: 18, y: 85 },
      { id: "redis",    label: "Redis",         x: 50, y: 85 },
      { id: "mongo",    label: "MongoDB",       x: 82, y: 85 },
    ],
    edges: [[0,1],[0,2],[0,3],[1,4],[2,4],[3,4],[4,5],[4,6],[4,7]],
    nodeColor: "#00d4ff",
  },
  {
    id: "payment",
    label: "Payment Flow",
    color: "#10b981",
    description: "Multi-gateway payment with automatic failover, retry logic, and full reconciliation pipeline.",
    nodes: [
      { id: "client",   label: "Client",        x: 10, y: 50 },
      { id: "api",      label: "Payment API",   x: 30, y: 50 },
      { id: "router",   label: "Router",        x: 52, y: 50 },
      { id: "stripe",   label: "Stripe",        x: 75, y: 20 },
      { id: "paystack", label: "Paystack",      x: 75, y: 50 },
      { id: "paddle",   label: "Paddle",        x: 75, y: 80 },
      { id: "recon",    label: "Reconciliation", x: 50, y: 85 },
      { id: "ledger",   label: "Ledger DB",     x: 25, y: 85 },
    ],
    edges: [[0,1],[1,2],[2,3],[2,4],[2,5],[3,6],[4,6],[5,6],[6,7],[1,7]],
    nodeColor: "#10b981",
  },
  {
    id: "streaming",
    label: "Streaming",
    color: "#a855f7",
    description: "OTT architecture with live ingest, adaptive bitrate delivery, VOD pipeline, and real-time analytics.",
    nodes: [
      { id: "ingest",    label: "Live Ingest",  x: 8,  y: 50 },
      { id: "encoder",   label: "Encoder",      x: 28, y: 50 },
      { id: "cdn",       label: "CDN",          x: 52, y: 25 },
      { id: "vod",       label: "VOD Store",    x: 52, y: 70 },
      { id: "viewers",   label: "10K Viewers",  x: 75, y: 25 },
      { id: "analytics", label: "Analytics",   x: 75, y: 70 },
      { id: "kafka",     label: "Kafka",        x: 52, y: 90 },
    ],
    edges: [[0,1],[1,2],[1,3],[2,4],[3,4],[1,6],[6,5]],
    nodeColor: "#a855f7",
  },
  {
    id: "event-driven",
    label: "Event-Driven",
    color: "#f59e0b",
    description: "CQRS + event sourcing with command/query separation, event store, and saga orchestration.",
    nodes: [
      { id: "cmd",    label: "Command API",     x: 15, y: 18 },
      { id: "handler",label: "Cmd Handler",    x: 15, y: 50 },
      { id: "store",  label: "Event Store",    x: 50, y: 50 },
      { id: "proj",   label: "Projectors",     x: 80, y: 50 },
      { id: "readdb", label: "Read DB",        x: 80, y: 80 },
      { id: "query",  label: "Query API",      x: 80, y: 18 },
      { id: "saga",   label: "Saga",           x: 50, y: 80 },
    ],
    edges: [[0,1],[1,2],[2,3],[3,4],[5,4],[2,6],[6,1]],
    nodeColor: "#f59e0b",
  },
];

function DiagramView({ diagram }: { diagram: typeof diagrams[0] }) {
  const getNode = (id: number) => diagram.nodes[id];
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      className="w-full"
      style={{ height: "clamp(200px, 28vw, 320px)" }}
    >
      {/* Edges */}
      {diagram.edges.map(([a, b], i) => {
        const from = getNode(a);
        const to = getNode(b);
        return (
          <motion.line
            key={i}
            x1={from.x} y1={from.y}
            x2={to.x}   y2={to.y}
            stroke={`${diagram.color}35`}
            strokeWidth="0.5"
            strokeDasharray="2 2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: i * 0.07 }}
          />
        );
      })}
      {/* Nodes */}
      {diagram.nodes.map((node, i) => (
        <motion.g
          key={node.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: i * 0.05, type: "spring", stiffness: 300 }}
          style={{ transformOrigin: `${node.x}% ${node.y}%`, transformBox: "fill-box" }}
        >
          <rect
            x={node.x - 9} y={node.y - 4}
            width={18} height={8}
            rx={1.5}
            fill={diagram.color + "15"}
            stroke={diagram.color + "55"}
            strokeWidth="0.4"
          />
          <text
            x={node.x} y={node.y + 1.3}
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
  );
}

export default function SystemDesignSection() {
  const [active, setActive] = useState(diagrams[0].id);
  const diagram = diagrams.find((d) => d.id === active)!;

  return (
    <section id="system-design" className="section-y relative overflow-hidden bg-[#030712]">
      <div className="pointer-events-none absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-neon-purple/[0.04] blur-[140px]" />

      <div className="section-container relative">
        <SectionHeader
          label="architecture"
          title="System Design"
          subtitle="Architecture patterns I apply daily — microservices, event-driven systems, payment flows, and streaming pipelines."
        />

        {/* Diagram tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {diagrams.map((d) => (
            <button
              key={d.id}
              onClick={() => setActive(d.id)}
              className={`rounded-full px-5 py-2 text-xs font-medium transition-all duration-250 ${
                active === d.id
                  ? "text-white shadow-[0_0_16px_rgba(0,212,255,0.25)]"
                  : "border border-white/[0.08] bg-white/[0.03] text-[#94a3b8] hover:border-white/[0.14] hover:text-white"
              }`}
              style={
                active === d.id
                  ? { background: `linear-gradient(135deg, ${d.color}cc, ${d.color}66)` }
                  : undefined
              }
            >
              {d.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="card overflow-hidden rounded-2xl"
          >
            <div className="border-b border-white/[0.06] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <div className="h-2.5 w-2.5 rounded-full" style={{ background: diagram.color }} />
                <h3 className="font-[var(--font-space-grotesk)] text-sm font-semibold text-white">
                  {diagram.label} Architecture
                </h3>
              </div>
              <p className="mt-1 text-xs text-[#64748b]">{diagram.description}</p>
            </div>
            <div className="p-6">
              <DiagramView diagram={diagram} />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Microservices Built", value: "6+" },
            { label: "Design Patterns", value: "15+" },
            { label: "System Uptime", value: "99.9%" },
            { label: "Avg Response Time", value: "<80ms" },
          ].map((s) => (
            <div key={s.label} className="card rounded-xl p-4 text-center">
              <div className="font-[var(--font-space-grotesk)] text-xl font-bold text-electric-blue">{s.value}</div>
              <div className="mt-0.5 text-xs text-[#475569]">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
