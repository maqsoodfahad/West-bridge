"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BadgePoundSterling,
  Briefcase,
  ClipboardList,
  Compass,
  Cpu,
  FileSignature,
  FileText,
  Lock,
  MessageSquareText,
  Wrench,
} from "lucide-react";
import { PerspectiveCard } from "@/components/ui/PerspectiveCard";
import { usePrefersReducedMotion } from "@/lib/webgl";

interface OperationalExample {
  id: string;
  title: string;
  tag: string;
  body: string;
  signalSteps: [string, string, string];
  icon: typeof MessageSquareText;
}

const OPERATIONAL_EXAMPLES: OperationalExample[] = [
  {
    id: "enquiries",
    title: "How enquiries are handled",
    tag: "Email & Service Threads",
    body: "The back-and-forth between a first customer message and a resolved outcome.",
    signalSteps: ["Initial enquiry", "Clarification thread", "Resolved outcome"],
    icon: MessageSquareText,
  },
  {
    id: "technical",
    title: "How technical problems are resolved",
    tag: "Diagnostic Logs",
    body: "Diagnostic reasoning, escalation paths and the fix that finally worked.",
    signalSteps: ["Symptom logged", "Escalation path", "Verified fix"],
    icon: Wrench,
  },
  {
    id: "projects",
    title: "How projects are managed",
    tag: "Delivery History",
    body: "Scheduling, dependencies, change requests and delivery trade-offs.",
    signalSteps: ["Scope baseline", "Change request", "Delivery sign-off"],
    icon: ClipboardList,
  },
  {
    id: "deals",
    title: "How business deals progress",
    tag: "CRM & Commercial",
    body: "Proposals, negotiation, objections and the path to a signed agreement.",
    signalSteps: ["Proposal issued", "Commercial review", "Signed agreement"],
    icon: Briefcase,
  },
  {
    id: "engineering",
    title: "How engineering processes work",
    tag: "CAD & Technical Specs",
    body: "Specifications, revisions, tolerances and technical sign-off.",
    signalSteps: ["Spec revision", "Tolerance check", "Technical sign-off"],
    icon: Compass,
  },
  {
    id: "decisions",
    title: "How decisions are documented",
    tag: "Audit & Rationale",
    body: "The written trail explaining why an operational choice was made.",
    signalSteps: ["Context noted", "Options weighed", "Decision recorded"],
    icon: FileText,
  },
];

const VALUE_CARDS = [
  {
    index: "i",
    title: "A one-off fee",
    body: "A licence payment for data you already hold.",
    icon: BadgePoundSterling,
  },
  {
    index: "ii",
    title: "You keep your data",
    body: "It's a licence, not a sale. You carry on trading as normal.",
    icon: Lock,
  },
  {
    index: "iii",
    title: "No obligation",
    body: "You are under no obligation until you sign a contract.",
    icon: FileSignature,
  },
];

export function DataOpportunitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>(OPERATIONAL_EXAMPLES[0].id);
  const prefersReducedMotion = usePrefersReducedMotion();

  const activeItem =
    OPERATIONAL_EXAMPLES.find((item) => item.id === activeId) ||
    OPERATIONAL_EXAMPLES[0];

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".happening-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 76%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="opportunity"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[32rem] w-[32rem] rounded-full bg-[#F5EFE0] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-14">
          {/* Left: Narrative + 6 Operational Selectors */}
          <div className="lg:col-span-6">
            <div className="happening-reveal inline-flex items-center gap-2 rounded-md border border-[#D4AF37]/35 bg-[#F5EFE0]/70 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#8A660D]">
              01 &mdash; What&apos;s Happening
            </div>

            <h2 className="happening-reveal mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-[#0A0E17] sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
              AI needs to learn how real businesses work.
            </h2>

            <p className="happening-reveal mt-5 text-base leading-relaxed text-[#4B5563] sm:text-lg">
              AI is moving from chatbots to tools that do real work. To learn,
              they need real examples of how businesses run: how a ticket gets
              solved, how a deal closes, how a project is delivered. That data
              isn&apos;t on the internet. It&apos;s inside companies like yours.
            </p>

            <div className="happening-reveal mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {OPERATIONAL_EXAMPLES.map((item) => {
                const Icon = item.icon;
                const isSelected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "border-[#C9A227] bg-[#F5EFE0]/75 shadow-sm"
                        : "border-[#0A0E17]/10 bg-[#FAF9F5] hover:border-[#C9A227]/45 hover:bg-white"
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isSelected
                          ? "border-[#0A0E17] bg-[#0A0E17] text-[#F0CF6E]"
                          : "border-[#0A0E17]/12 bg-white text-[#4B5563]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#0A0E17] sm:text-[13px]">
                        {item.title}
                      </div>
                      <div className="mt-0.5 text-[11px] leading-relaxed text-[#4B5563]">
                        {item.tag}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Open Floating 3D-Layered Architectural Showcase (No Heavy Outer Box) */}
          <div className="happening-reveal relative lg:col-span-6">
            <div className="relative mx-auto flex min-h-[420px] max-w-lg items-center justify-center">
              {/* Soft Ambient Halo & Subtle Orbital Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-radial from-[#F0CF6E]/25 via-[#F5EFE0]/40 to-transparent blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-[#D4AF37]/20 sm:h-[400px] sm:w-[400px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[250px] w-[250px] rounded-full border border-dashed border-[#0A0E17]/10 sm:h-[300px] sm:w-[300px]"
              />

              {/* Background Depth Card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 top-8 hidden h-64 w-72 rotate-3 rounded-2xl border border-[#0A0E17]/8 bg-[#FAF9F5] shadow-sm sm:block"
              />

              {/* Foreground 3D-Tilted Interactive Workflow Card */}
              <PerspectiveCard
                className="relative z-10 w-full rounded-2xl border border-[#D4AF37]/35 bg-white/95 p-7 shadow-[0_28px_70px_-24px_rgba(10,14,23,0.18)] backdrop-blur-xl sm:p-9"
                spotlightColor="rgba(212, 175, 55, 0.12)"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="flex items-center justify-between border-b border-[#0A0E17]/8 pb-4">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A660D]">
                        <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                        {activeItem.tag}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A0E17] text-[#F0CF6E]">
                        <Cpu className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.02em] text-[#0A0E17]">
                      {activeItem.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                      {activeItem.body}
                    </p>

                    {/* 3-Stage Process Signal Arc */}
                    <div className="mt-7 space-y-2.5">
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4B5563]">
                        Captured Workflow Arc
                      </div>
                      <div className="grid grid-cols-3 gap-2.5">
                        {activeItem.signalSteps.map((stepLabel, idx) => (
                          <div
                            key={stepLabel}
                            className="rounded-xl border border-[#0A0E17]/10 bg-[#FAF9F5] p-3"
                          >
                            <span className="font-mono text-[10px] font-bold text-[#9A7412]">
                              0{idx + 1}
                            </span>
                            <div className="mt-1 text-xs font-semibold leading-snug text-[#0A0E17]">
                              {stepLabel}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </PerspectiveCard>
            </div>
          </div>
        </div>

        <div className="happening-reveal mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {VALUE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <PerspectiveCard
                key={card.index}
                className="surface-enterprise group rounded-xl p-7 transition-colors hover:border-[#D4AF37]/45"
                spotlightColor="rgba(212, 175, 55, 0.1)"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#0A0E17] text-[#F0CF6E]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7412]">
                    {card.index}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-[#0A0E17]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {card.body}
                </p>
              </PerspectiveCard>
            );
          })}
        </div>

        <div className="happening-reveal mt-16 border-l-2 border-[#D4AF37] bg-[#FAF9F5] py-8 pl-6 pr-6 sm:pl-10 sm:pr-10">
          <blockquote className="max-w-4xl">
            <p className="font-display text-xl font-medium leading-snug tracking-tight text-[#0A0E17] sm:text-2xl lg:text-[28px] lg:leading-[1.35]">
              &ldquo;Years of emails, documents and records are already sitting
              on your systems. For the first time, there are partners who will
              pay to license them.&rdquo;
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
