"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Building,
  CheckCircle2,
  Cpu,
  FileText,
  Network,
  ShieldCheck,
} from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PerspectiveCard } from "@/components/ui/PerspectiveCard";

const PARTNER_POINTS = [
  {
    icon: Network,
    title: "Matched to the most suitable partner",
    body: "Different AI data partners focus on different industries, file types and company scales. We match your profile rather than broadcasting it.",
  },
  {
    icon: ShieldCheck,
    title: "Nothing upfront",
    body: "Westbridge Value Partners is paid on success only, and the fee is agreed in writing and disclosed before any introduction.",
  },
  {
    icon: FileText,
    title: "Direct partner contracts",
    body: "Any licensing proposal, fee offer, and data protection term is issued directly by the data partner for your independent review.",
  },
];

export function WhyWestbridgeSection() {
  return (
    <section
      id="partners"
      className="relative overflow-hidden bg-[#0A0E17] py-24 text-white sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid-dark opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#F0CF6E]/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#D4AF37]/14 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-md border border-[#D4AF37]/35 bg-[#121826] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F0CF6E]">
              05 &mdash; Our Panel of Partners
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
              Who we work with
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#F5EFE0]/80 sm:text-lg">
              We introduce businesses to a panel of established AI data partners
              who license operational data to train AI models. We match each
              business to the most suitable partner.
            </p>

            <div className="mt-8 rounded-xl border border-[#D4AF37]/35 bg-[#121826]/90 p-6 backdrop-blur-md">
              <p className="text-base leading-relaxed text-[#F5EFE0]/90">
                <strong className="font-semibold text-[#F0CF6E]">
                  Nothing upfront.
                </strong>{" "}
                Westbridge Value Partners is paid on success only, and the fee
                is agreed in writing and disclosed before any introduction.
              </p>
            </div>

            <div className="mt-8">
              <MagneticButton href="#qualify" variant="glow" size="lg">
                Check if you qualify
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </motion.div>

          <div className="space-y-4 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20, rotateX: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 1000 }}
              className="glass-dark rounded-xl p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-2 text-center">
                <div className="flex flex-1 flex-col items-center gap-2 rounded-lg border border-white/10 bg-[#060910]/80 p-3">
                  <Building className="h-5 w-5 text-[#F0CF6E]" />
                  <span className="text-[11px] font-semibold text-white">
                    Your Business
                  </span>
                </div>

                <div className="flex items-center gap-1 text-[#F0CF6E]">
                  <span className="h-px w-5 bg-gradient-to-r from-[#D4AF37] to-[#F0CF6E]" />
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>

                <div className="flex flex-1 flex-col items-center gap-2 rounded-lg border border-[#F0CF6E]/45 bg-[#D4AF37]/15 p-3 shadow-[0_0_24px_rgba(212,175,55,0.25)]">
                  <Network className="h-5 w-5 text-[#F0CF6E]" />
                  <span className="text-[11px] font-semibold text-white">
                    Westbridge Match
                  </span>
                </div>

                <div className="flex items-center gap-1 text-[#F0CF6E]">
                  <span className="h-px w-5 bg-gradient-to-r from-[#F0CF6E] to-[#D4AF37]" />
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>

                <div className="flex flex-1 flex-col items-center gap-2 rounded-lg border border-white/10 bg-[#060910]/80 p-3">
                  <Cpu className="h-5 w-5 text-[#F0CF6E]" />
                  <span className="text-[11px] font-semibold text-white">
                    AI Partner Panel
                  </span>
                </div>
              </div>
            </motion.div>

            {PARTNER_POINTS.map((point, idx) => {
              const Icon = point.icon;
              return (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 20, rotateX: 6 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformPerspective: 1000 }}
                >
                  <PerspectiveCard
                    className="glass-dark group rounded-xl p-6 transition-all duration-300 hover:border-[#F0CF6E]/45 sm:p-7"
                    spotlightColor="rgba(240, 207, 110, 0.12)"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#121826] text-[#F0CF6E] transition-colors group-hover:bg-[#D4AF37] group-hover:text-[#0A0E17]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-white">
                          {point.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#F5EFE0]/75">
                          {point.body}
                        </p>
                      </div>
                    </div>
                  </PerspectiveCard>
                </motion.div>
              );
            })}

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-xs text-[#F5EFE0]/75">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F0CF6E]" />
              <span>
                You remain in full control and decide whether to proceed with any
                introduction.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
