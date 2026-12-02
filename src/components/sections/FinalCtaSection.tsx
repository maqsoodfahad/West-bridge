"use client";

import { ArrowRight, Check } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FinalCtaSceneWrapper } from "@/components/three/FinalCtaSceneWrapper";

const CTA_CHECKS = [
  "Around 10 minutes to complete",
  "Approximate answers accepted",
  "No files or datasets requested",
  "No obligation at any stage",
];

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#0A0E17] py-24 text-white sm:py-32">
      <FinalCtaSceneWrapper />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <div className="inline-flex items-center gap-2 rounded-md border border-[#D4AF37]/35 bg-[#121826]/85 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F0CF6E] backdrop-blur-md">
          Take the first step
        </div>

        <h2 className="mt-6 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
          Your Business Has Years of Experience.{" "}
          <span className="bg-gradient-to-r from-[#FFF5D6] via-[#F0CF6E] to-[#D4AF37] bg-clip-text text-transparent">
            Could Its Data Have More Value?
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#F5EFE0]/80 sm:text-lg">
          Take the first step towards understanding whether your company&apos;s
          existing records could create new commercial opportunities.
        </p>

        <div className="mt-10 flex justify-center">
          <MagneticButton href="#qualify" variant="glow" size="lg">
            Check if you qualify
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {CTA_CHECKS.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-xs text-[#F5EFE0]/80 sm:text-sm"
            >
              <Check className="h-3.5 w-3.5 text-[#F0CF6E]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
