"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, ChevronDown } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HeroSceneWrapper } from "@/components/three/HeroSceneWrapper";
import { usePrefersReducedMotion } from "@/lib/webgl";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0A0E17] pt-28 pb-16 text-white sm:pt-32 lg:pt-36 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid-dark opacity-70"
      />
      <div
        aria-hidden="true"
        className="animate-ambient pointer-events-none absolute -left-32 top-16 h-[480px] w-[480px] rounded-full bg-[#D4AF37]/14 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="animate-ambient pointer-events-none absolute -right-24 bottom-0 h-[520px] w-[520px] rounded-full bg-[#F0CF6E]/10 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <div className="hero-reveal inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/35 bg-[#121826]/85 py-1.5 pl-2.5 pr-4 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#F0CF6E]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F0CF6E]" />
              </span>
              <span className="text-xs font-medium tracking-wide text-[#F5EFE0]">
                A briefing for business owners
              </span>
            </div>

            <h1 className="hero-reveal mt-7 font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl lg:text-[64px]">
              Your company&apos;s data{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-[#FFF5D6] via-[#F0CF6E] to-[#D4AF37] bg-clip-text text-transparent">
                  has value.
                </span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-px w-full bg-gradient-to-r from-[#F0CF6E] via-[#D4AF37] to-transparent"
                />
              </span>
            </h1>

            <p className="hero-reveal mt-6 max-w-xl text-base leading-relaxed text-[#F5EFE0]/80 sm:text-lg">
              AI companies are paying established businesses to license the
              internal data they already hold: emails, documents, CRM and
              project history.
            </p>

            <div className="hero-reveal mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton href="#qualify" variant="glow" size="lg">
                Check if you qualify — 10 minutes
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton href="#how-it-works" variant="secondary" size="lg">
                See how it works
                <ChevronDown className="h-4 w-4 text-[#F0CF6E]" />
              </MagneticButton>
            </div>

            <p className="hero-reveal mt-6 max-w-lg text-xs leading-relaxed text-[#F5EFE0]/55">
              *Pricing is set by the partner after reviewing your data and is
              not guaranteed.
            </p>
          </div>

          <div className="relative lg:col-span-6">
            <HeroSceneWrapper />
          </div>
        </div>
      </div>
    </section>
  );
}
