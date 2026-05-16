"use client";
import { motion } from "framer-motion";
import SectionHeader from "@/components/shared/SectionHeader";

const roadmap = [
  { name: "AWS Solutions Architect Associate", code: "SAA-C03", color: "#FF9900", target: "Q3 2025" },
  { name: "AWS Developer Associate",           code: "DVA-C02", color: "#00d4ff", target: "Q4 2025" },
  { name: "Kubernetes Administrator (CKA)",    code: "CKA",     color: "#326CE5", target: "Q1 2026" },
  { name: "Spring Professional Certification", code: "VMware",  color: "#6DB33F", target: "Q2 2026" },
];

export default function CertificationsSection() {
  return (
    <section id="certifications" className="section-y relative overflow-hidden bg-[#030712]">
      <div className="pointer-events-none absolute right-1/4 top-1/4 h-[350px] w-[350px] rounded-full bg-yellow-500/[0.04] blur-[130px]" />

      <div className="section-container relative">
        <SectionHeader
          label="credentials"
          title="Certifications"
          subtitle="Industry-recognised credentials and a clear roadmap for continuous professional development."
        />

        {/* AWS cert card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mx-auto mb-14 max-w-2xl"
        >
          {/* Gradient border wrapper */}
          <div
            className="rounded-2xl p-px"
            style={{ background: "linear-gradient(135deg, #FF9900, #FF6B00, #a855f7, #00d4ff)" }}
          >
            <div className="relative overflow-hidden rounded-[calc(1rem-1px)] bg-[#0a0e1a] p-6 sm:p-8">
              {/* Holographic sheen */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  background:
                    "repeating-linear-gradient(-45deg, transparent 0, rgba(255,153,0,0.4) 1px, transparent 2px, transparent 18px)",
                }}
              />
              {/* Ambient glow */}
              <div
                className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full opacity-15 blur-[60px]"
                style={{ background: "#FF9900" }}
              />

              <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
                {/* AWS logo */}
                <div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: "#FF990020", border: "1px solid #FF990040" }}
                >
                  <svg viewBox="0 0 24 24" fill="#FF9900" className="h-9 w-9">
                    <path d="M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 0 1-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 0 1-.287-.375 6.18 6.18 0 0 1-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.030-.375-1.277-.255-.248-.686-.368-1.3-.368-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 0 1-.28.104.488.488 0 0 1-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 0 1 .224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 0 0-.735-.136 6.02 6.02 0 0 0-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.246-5.284c.04-.16.088-.264.151-.312a.549.549 0 0 1 .32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 0 1-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.503 0 .894-.088 1.165-.264a.86.86 0 0 0 .406-.758.777.777 0 0 0-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 0 1-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.663.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 0 1 .24.2.43.43 0 0 1 .071.263v.375c0 .168-.064.256-.184.256a.83.83 0 0 1-.303-.096 3.652 3.652 0 0 0-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.159.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.743.167-1.165.167z" />
                  </svg>
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-[var(--font-space-grotesk)] text-base font-bold text-white sm:text-lg">
                          AWS Certified Cloud Practitioner
                        </h3>
                        <span className="rounded-full bg-neon-green/10 px-2 py-0.5 text-[11px] font-medium text-neon-green">
                          ✓ Verified
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-[#94a3b8]">Amazon Web Services</p>
                    </div>
                    <span
                      className="rounded-lg px-3 py-1 font-[var(--font-jetbrains-mono)] text-sm font-bold"
                      style={{ background: "#FF990018", color: "#FF9900" }}
                    >
                      CLF-C02
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-[#64748b]">
                    Validates foundational, high-level understanding of AWS Cloud, services, and terminology.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {["EC2", "S3", "RDS", "Lambda", "VPC", "IAM", "CloudWatch"].map((s) => (
                      <span
                        key={s}
                        className="rounded border border-white/[0.08] px-2 py-0.5 text-xs text-[#94a3b8]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 font-[var(--font-jetbrains-mono)] text-xs text-[#475569]">
                    Issued: 2023
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Roadmap */}
        <div>
          <p className="mb-5 text-center font-[var(--font-jetbrains-mono)] text-xs text-[#475569]">
            // certifications roadmap
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {roadmap.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="card flex items-center gap-4 rounded-xl p-4"
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[10px] font-bold"
                  style={{ background: `${cert.color}15`, border: `1px solid ${cert.color}30`, color: cert.color }}
                >
                  {cert.code.slice(0, 3)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white">{cert.name}</p>
                  <p className="mt-0.5 text-xs text-[#475569]">Target: {cert.target}</p>
                </div>
                <span className="shrink-0 rounded-full border border-white/[0.08] px-2 py-0.5 text-[10px] text-[#475569]">
                  Planned
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
