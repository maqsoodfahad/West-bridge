"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Code,
  Cog,
  Compass,
  Factory,
  LifeBuoy,
  LineChart,
  Megaphone,
  Truck,
  X,
} from "lucide-react";
import { PerspectiveCard } from "@/components/ui/PerspectiveCard";
import { usePrefersReducedMotion } from "@/lib/webgl";

const GOOD_FIT_ITEMS = [
  "Typically 30+ desk-based staff; some partners look for 50+ full-time staff at peak",
  "Complex businesses that document their processes",
  "Based in the UK, Europe, US, Canada or Australia",
  "Mostly English-language data",
  "Years of history in email, documents, CRM, accounting or project tools",
  "Specialist data (engineering and CAD, deal work, research) is especially valuable",
];

const NOT_SUITABLE_ITEMS = [
  "Customer personal data",
  "Health records and care sector data",
  "Legal privileged material",
  "Payment card data",
  "Children's data",
];

const EXAMPLE_SECTOR_PILLS = [
  "IT support",
  "Engineering",
  "Architecture",
  "Surveying",
  "Facilities management",
  "Logistics",
  "Marketing and creative firms",
  "Software",
  "Corporate finance",
];

const SECTORS_DETAIL = [
  {
    name: "IT Support",
    sectorValue: "it-support",
    body: "Ticket histories, diagnostic threads and resolution notes built up across years of service desk work.",
    icon: LifeBuoy,
  },
  {
    name: "Engineering",
    sectorValue: "engineering",
    body: "Specifications, calculations, revisions and the technical correspondence surrounding delivery.",
    icon: Cog,
  },
  {
    name: "Architecture",
    sectorValue: "architecture",
    body: "Design development, drawing sets, consultant coordination and planning documentation.",
    icon: Building2,
  },
  {
    name: "Surveying",
    sectorValue: "surveying",
    body: "Site reports, measured data, condition assessments and structured field records.",
    icon: Compass,
  },
  {
    name: "Facilities Management",
    sectorValue: "facilities",
    body: "Planned and reactive maintenance logs, asset records and service schedules.",
    icon: Factory,
  },
  {
    name: "Logistics",
    sectorValue: "logistics",
    body: "Routing decisions, exception handling, scheduling history and operational reporting.",
    icon: Truck,
  },
  {
    name: "Marketing & Creative Agencies",
    sectorValue: "marketing",
    body: "Briefs, creative iterations, campaign reporting and client feedback cycles.",
    icon: Megaphone,
  },
  {
    name: "Software Companies",
    sectorValue: "software",
    body: "Issue trackers, technical discussion, release history and support escalations.",
    icon: Code,
  },
  {
    name: "Corporate Finance",
    sectorValue: "finance",
    body: "Transaction workflows, analysis, diligence process records and deal correspondence.",
    icon: LineChart,
  },
];

export function WhoQualifiesSection({
  onSelectSector,
}: {
  onSelectSector?: (sectorValue: string) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  const scrollSlider = (direction: -1 | 1) => {
    const el = sliderRef.current;
    if (!el) return;
    const stepWidth = Math.max(320, el.clientWidth * 0.65);
    el.scrollBy({ left: direction * stepWidth, behavior: "smooth" });
  };

  const handleSliderScroll = () => {
    const el = sliderRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    setActiveSlide(Math.round(ratio * (SECTORS_DETAIL.length - 1)));
  };

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".qualifies-reveal", {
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

      gsap.from(".sector-card-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: { amount: 0.55, from: "start" },
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".sectors-grid",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleSectorClick = (sectorValue: string) => {
    onSelectSector?.(sectorValue);
    document.getElementById("qualify")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="who-qualifies"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[32rem] w-[32rem] rounded-full bg-[#F5EFE0] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <div className="qualifies-reveal inline-flex items-center gap-2 rounded-md border border-[#D4AF37]/35 bg-[#F5EFE0] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#8A660D]">
            04 &mdash; Who Qualifies
          </div>
          <h2 className="qualifies-reveal mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-[#0A0E17] sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
            Established firms with years of records.
          </h2>
        </div>

        {/* High-Contrast Enterprise Qualification Matrix */}
        <div className="qualifies-reveal mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#0A0E17] text-white shadow-[0_28px_64px_-22px_rgba(10,14,23,0.65)] lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-architectural-grid-dark opacity-45"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#D4AF37]/20 blur-[80px]"
            />

            <div className="relative z-10 flex items-center justify-between border-b border-white/10 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F0CF6E]/40 bg-[#D4AF37] text-[#0A0E17] shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                  <Check className="h-4 w-4" />
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  Good fit
                </h3>
              </div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F0CF6E]">
                Target Profile
              </span>
            </div>

            <ul className="relative z-10 divide-y divide-white/10">
              {GOOD_FIT_ITEMS.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-4 px-6 py-4.5 transition-colors hover:bg-white/[0.04] sm:px-8"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#D4AF37]/35 bg-[#121826] font-mono text-[11px] font-bold text-[#F0CF6E]">
                    0{idx + 1}
                  </span>
                  <span className="text-[15px] font-medium leading-relaxed text-[#F5EFE0]/90">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0A0E17]/12 bg-[#FAF9F5] lg:col-span-5">
            <div>
              <div className="border-b border-[#0A0E17]/8 bg-white px-6 py-5 sm:px-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#0A0E17]/15 bg-[#FAF9F5] text-[#4B5563]">
                      <X className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#0A0E17]">
                      Not suitable
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B5563]">
                    Out of Scope
                  </span>
                </div>
                <p className="mt-2.5 text-xs font-medium text-[#4B5563]">
                  Businesses whose core data is:
                </p>
              </div>

              <ul className="divide-y divide-[#0A0E17]/8">
                {NOT_SUITABLE_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3.5 px-6 py-4 sm:px-8"
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#0A0E17]/15 bg-white text-[#4B5563]">
                      <X className="h-3 w-3" />
                    </span>
                    <span className="text-[15px] font-medium text-[#0A0E17]/85">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#0A0E17]/8 bg-white px-6 py-5 sm:px-8">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A660D]">
                Example sectors
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {EXAMPLE_SECTOR_PILLS.map((sector) => (
                  <span
                    key={sector}
                    className="inline-flex items-center rounded-md border border-[#D4AF37]/25 bg-[#F5EFE0]/60 px-2.5 py-1 text-xs font-medium text-[#0A0E17]"
                  >
                    {sector}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Part B: Sectors we speak with */}
        <div
          id="industries"
          className="mt-24 border-t border-[#0A0E17]/10 pt-14"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#D4AF37]/35 bg-[#F5EFE0] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#8A660D]">
                Sectors we speak with
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-[#0A0E17] sm:text-3xl lg:text-[38px] lg:leading-[1.15]">
                Where Operational Depth Tends to Accumulate
              </h3>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-[#4B5563] sm:text-base">
              These sectors frequently generate the kind of detailed,
              documented, long-running records partners ask about. Appearing
              here does not imply that a business in that sector will qualify.
            </p>
          </div>

          <div className="mt-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {SECTORS_DETAIL.map((s, idx) => (
                <button
                  key={s.name}
                  type="button"
                  aria-label={`Go to ${s.name}`}
                  onClick={() => {
                    const el = sliderRef.current;
                    if (!el) return;
                    const maxScroll = el.scrollWidth - el.clientWidth;
                    el.scrollTo({
                      left: (idx / (SECTORS_DETAIL.length - 1)) * maxScroll,
                      behavior: "smooth",
                    });
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeSlide === idx
                      ? "w-7 bg-[#D4AF37]"
                      : "w-1.5 bg-[#0A0E17]/20 hover:bg-[#0A0E17]/40"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollSlider(-1)}
                aria-label="Previous sectors"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0A0E17]/15 bg-white text-[#0A0E17] shadow-sm transition-all hover:border-[#D4AF37] hover:bg-[#0A0E17] hover:text-[#F0CF6E] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider(1)}
                aria-label="Next sectors"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0A0E17]/15 bg-white text-[#0A0E17] shadow-sm transition-all hover:border-[#D4AF37] hover:bg-[#0A0E17] hover:text-[#F0CF6E] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={sliderRef}
            onScroll={handleSliderScroll}
            className="sectors-grid mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {SECTORS_DETAIL.map((sector) => {
              const Icon = sector.icon;
              return (
                <div
                  key={sector.name}
                  className="sector-card-reveal w-[85%] shrink-0 snap-start sm:w-[48%] lg:w-[32%]"
                >
                  <PerspectiveCard
                    className="surface-enterprise group relative h-full rounded-xl p-6 transition-all duration-300 hover:border-[#D4AF37]/50 sm:p-7"
                    spotlightColor="rgba(212, 175, 55, 0.1)"
                  >
                    <button
                      type="button"
                      onClick={() => handleSectorClick(sector.sectorValue)}
                      className="flex h-full w-full flex-col justify-between text-left cursor-pointer"
                    >
                      <div>
                        <div className="flex items-start justify-between">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#0A0E17] to-[#1A2234] text-[#F0CF6E] shadow-[0_10px_24px_-8px_rgba(10,14,23,0.45)] transition-transform duration-300 group-hover:-translate-y-1">
                            <Icon className="h-5 w-5" />
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-[#4B5563]/60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9A7412]" />
                        </div>

                        <h4 className="mt-6 font-display text-lg font-bold text-[#0A0E17]">
                          {sector.name}
                        </h4>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                          {sector.body}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[#0A0E17]/8 pt-3.5 text-xs font-semibold text-[#8A660D] opacity-85 transition-opacity group-hover:opacity-100">
                        <span>Assess sector fit</span>
                        <span>&rarr;</span>
                      </div>
                    </button>
                  </PerspectiveCard>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-xs leading-relaxed text-[#4B5563]">
            Sectors listed are illustrative of where detailed operational
            records commonly build up. Inclusion here does not imply that a
            business in that sector will qualify &mdash; eligibility always
            depends on what you hold, the rights attached to it, and individual
            partner requirements.
          </p>
        </div>
      </div>
    </section>
  );
}
