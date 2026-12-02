"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FileCheck, Layers, Link2, PencilLine } from "lucide-react";
import { PerspectiveCard } from "@/components/ui/PerspectiveCard";
import { usePrefersReducedMotion } from "@/lib/webgl";

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Short form",
    body: "10 minutes. Rough answers are fine. No data is shared.",
    icon: PencilLine,
  },
  {
    number: "02",
    title: "We prepare",
    body: "We package your summary and submit it for review.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Introduction",
    body: "If it's a fit, we introduce you and set up the call.",
    icon: Link2,
  },
  {
    number: "04",
    title: "Offer",
    body: "The partner reviews your data and makes an offer. You decide.",
    icon: FileCheck,
  },
];

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".process-heading-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".process-card-reveal", {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".process-cards-grid",
          start: "top 80%",
          once: true,
        },
      });

      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".process-cards-grid",
            start: "top 78%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0A0E17] py-24 text-white sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid-dark opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-[#D4AF37]/12 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <div className="process-heading-reveal inline-flex items-center gap-2 rounded-md border border-[#D4AF37]/35 bg-[#121826] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F0CF6E]">
            02 &mdash; How It Works
          </div>
          <h2 className="process-heading-reveal mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
            Four steps. No commitment until you sign.
          </h2>
        </div>

        <div className="process-cards-grid relative mt-14">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[68px] hidden h-10 w-full lg:block"
            viewBox="0 0 1200 40"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M 140 20 L 1060 20"
              stroke="rgba(212, 175, 55, 0.16)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              ref={pathRef}
              d="M 140 20 L 1060 20"
              stroke="url(#wvp-step-gold)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient
                id="wvp-step-gold"
                x1="140"
                y1="20"
                x2="1060"
                y2="20"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="50%" stopColor="#FFF0B8" />
                <stop offset="100%" stopColor="#D4AF37" />
              </linearGradient>
            </defs>
          </svg>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.number} className="process-card-reveal">
                  <PerspectiveCard
                    className="glass-dark group relative h-full rounded-xl p-7 transition-colors duration-300 hover:border-[#F0CF6E]/45"
                    spotlightColor="rgba(240, 207, 110, 0.12)"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-5 top-3 font-display text-[4.2rem] font-bold leading-none text-white/[0.04] transition-colors duration-300 group-hover:text-[#F0CF6E]/12"
                    >
                      {item.number}
                    </span>

                    <div className="relative z-10 flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3">
                          <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-[#F0CF6E]/40 bg-gradient-to-br from-[#D4AF37] to-[#9A7412] text-[#0A0E17] shadow-[0_12px_28px_-10px_rgba(212,175,55,0.45)] transition-transform duration-300 group-hover:-translate-y-1">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F0CF6E]">
                            Step {item.number}
                          </span>
                        </div>

                        <h3 className="mt-7 font-display text-xl font-bold tracking-[-0.02em] text-white">
                          {item.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-[#F5EFE0]/75">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </PerspectiveCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
