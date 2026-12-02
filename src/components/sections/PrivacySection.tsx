"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AlertTriangle,
  CalendarClock,
  DatabaseZap,
  EyeOff,
  Lock,
  SearchCheck,
  Shield,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/webgl";

const PRIVACY_PILLARS = [
  {
    icon: EyeOff,
    title:
      "Personal details are anonymised by our partners before any data is used",
    note: "Automated & audited masking",
  },
  {
    icon: DatabaseZap,
    title: "Westbridge never holds your data and does not anonymise it",
    note: "Zero dataset custody",
  },
  {
    icon: CalendarClock,
    title:
      "Retention and deletion terms are agreed with the partner before you sign",
    note: "Contractually binding limits",
  },
  {
    icon: SearchCheck,
    title: "You can review what is shared first",
    note: "Full pre-release inspection",
  },
];

export function PrivacySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".privacy-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="privacy"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAF9F5] py-24 text-[#0A0E17] sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid-light opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Dark Obsidian Anonymisation Vault Contrast Centerpiece */}
          <div className="privacy-reveal lg:col-span-5">
            <div
              className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#0A0E17] p-6 text-white shadow-[0_28px_64px_-22px_rgba(10,14,23,0.45)] sm:p-8"
              aria-label="Abstract illustration of a shield protecting redacted business documents"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/18 blur-[80px]"
              />

              <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Lock className="h-3.5 w-3.5 text-[#F0CF6E]" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5EFE0]">
                    Anonymisation Vault
                  </span>
                </div>
                <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#F0CF6E]">
                  PII MASKED
                </span>
              </div>

              <div className="relative z-10 mt-5 overflow-hidden rounded-xl border border-white/12 bg-[#060910]/90 p-5">
                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ top: ["-10%", "110%"] }}
                    transition={{
                      duration: 3.6,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="pointer-events-none absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-[#F0CF6E]/20 to-transparent"
                  />
                )}

                <div className="space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between border-b border-white/8 pb-2.5">
                    <span className="text-[#F5EFE0]/55">Contact Name</span>
                    <span className="rounded bg-[#D4AF37]/20 px-2 py-0.5 text-[11px] text-[#F0CF6E]">
                      [REDACTED_ID_042]
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/8 pb-2.5">
                    <span className="text-[#F5EFE0]/55">Email Header</span>
                    <span className="rounded bg-[#D4AF37]/20 px-2 py-0.5 text-[11px] text-[#F0CF6E]">
                      [MASKED_DOMAIN]
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/8 pb-2.5">
                    <span className="text-[#F5EFE0]/55">Workflow Signal</span>
                    <span className="text-[11px] text-emerald-300">
                      Preserved &check;
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#F5EFE0]/55">Resolution Path</span>
                    <span className="text-[11px] text-emerald-300">
                      Preserved &check;
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative z-20 -my-3 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F0CF6E]/55 bg-gradient-to-br from-[#D4AF37] to-[#8A660D] shadow-[0_0_40px_rgba(212,175,55,0.45)]">
                  <Shield className="h-7 w-7 text-[#0A0E17]" />
                </div>
              </div>

              <div className="relative z-10 rounded-xl border border-[#D4AF37]/25 bg-[#121826]/90 p-4 pt-6 text-center">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F0CF6E]">
                  Partner-Controlled Governance
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F5EFE0]/75">
                  Personal identifiers stripped prior to model use under
                  contractual retention &amp; deletion terms.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Section Heading + 4 Light Enterprise Cards */}
          <div className="lg:col-span-7">
            <div className="privacy-reveal inline-flex items-center gap-2 rounded-md border border-[#D4AF37]/35 bg-[#F5EFE0] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#8A660D]">
              03 &mdash; Your Privacy
            </div>

            <h2 className="privacy-reveal mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-[#0A0E17] sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
              Nobody can be identified.
            </h2>

            <div className="privacy-reveal mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PRIVACY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="surface-enterprise group relative flex flex-col justify-between rounded-xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37]/50"
                  >
                    <div>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0A0E17] text-[#F0CF6E] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 text-[15px] font-semibold leading-snug text-[#0A0E17]">
                        {pillar.title}
                      </h3>
                    </div>
                    <span className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A7412]">
                      {pillar.note}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="privacy-reveal mt-6 flex flex-col gap-4 rounded-xl border border-amber-500/25 bg-amber-50 p-5 sm:flex-row sm:items-center sm:p-6">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-amber-500/30 bg-amber-100 text-amber-800">
                <AlertTriangle className="h-4 w-4" />
              </div>
              <p className="text-sm leading-relaxed text-[#4B5563]">
                The partner provides the contract and data protection terms. We
                recommend you take your own legal advice before signing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
