"use client";
import { motion } from "framer-motion";
import AnimatedCounter from "@/components/shared/AnimatedCounter";
import MarqueeSlider from "@/components/shared/MarqueeSlider";

const highlights = [
  {
    icon: "💳",
    title: "Payment Infrastructure",
    desc: "Multi-gateway routing, reconciliation, and webhooks across Stripe, Paystack, Paddle & 2C2P.",
  },
  {
    icon: "📡",
    title: "OTT Streaming",
    desc: "Live & VOD platforms serving 10K+ concurrent viewers via WOWZA, MUX, and Brightcove.",
  },
  {
    icon: "☁️",
    title: "Cloud-Native Systems",
    desc: "Dockerized microservices on AWS with Kubernetes orchestration and Kafka event pipelines.",
  },
  {
    icon: "⚡",
    title: "Performance Engineering",
    desc: "Reduced API latency 400ms → 80ms through caching, query optimisation, and async processing.",
  },
];

const stats = [
  { value: 4, suffix: "+", label: "Years" },
  { value: 50, suffix: "K+", label: "Daily Txns" },
  { value: 10, suffix: "K+", label: "Viewers" },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-y relative overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-blue/15 to-transparent" />

      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65 }}
          >
            <p className="mb-3 font-[var(--font-jetbrains-mono)] text-xs font-medium uppercase tracking-widest text-electric-blue">
              $ whoami
            </p>
            <h2 className="font-[var(--font-space-grotesk)] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Backend Engineer specialising in{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #00d4ff, #a855f7)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Fintech &amp; Streaming
              </span>
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-7 text-[#94a3b8]">
              <p>
                I build the invisible infrastructure that keeps digital money moving and
                streams flowing. With 4+ years of production experience, I&apos;ve
                architected payment systems processing 50K+ daily transactions and OTT
                platforms serving 10K+ concurrent viewers.
              </p>
              <p>
                My stack is Java &amp; Spring Boot at the core, with Kafka, Redis, and AWS
                for scale. I care deeply about observability, fault tolerance, and writing
                code that teams can maintain long after I&apos;ve moved on.
              </p>
            </div>

            {/* Mini stats */}
            <div className="mt-8 grid grid-cols-3 gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="card flex flex-col items-center gap-0.5 rounded-xl p-4 text-center"
                >
                  <span className="font-[var(--font-space-grotesk)] text-2xl font-bold text-electric-blue">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </span>
                  <span className="text-xs text-[#64748b]">{s.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: highlight cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card rounded-xl p-5 transition-all duration-300 hover:border-electric-blue/20"
              >
                <span className="text-2xl leading-none">{h.icon}</span>
                <h3 className="mt-3 font-[var(--font-space-grotesk)] text-sm font-semibold text-white">
                  {h.title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-[#64748b]">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tech marquee */}
        <div className="mt-20">
          <p className="mb-5 text-center font-[var(--font-jetbrains-mono)] text-xs text-[#475569]">
            // technologies I work with
          </p>
          <MarqueeSlider direction="left" speed={35} />
          <div className="mt-2">
            <MarqueeSlider direction="right" speed={28} />
          </div>
        </div>
      </div>
    </section>
  );
}
