"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Compass, FolderKanban, Mail, Users } from "lucide-react";
import { usePrefersReducedMotion, useWebGLSupport } from "@/lib/webgl";

const HeroDataSphere = dynamic(
  () => import("./HeroDataSphere").then((mod) => mod.HeroDataSphere),
  {
    ssr: false,
    loading: () => <HeroSphereStaticFallback />,
  }
);

const HOLOGRAPHIC_HUD_CARDS = [
  {
    id: "emails",
    label: "Email archives",
    meta: "2014 — present",
    icon: Mail,
    positionClass: "left-2 top-4 sm:left-3 sm:top-8",
    parallaxFactor: 14,
    floatOffset: -6,
  },
  {
    id: "projects",
    label: "Project records",
    meta: "Delivery history",
    icon: FolderKanban,
    positionClass: "right-2 top-12 sm:right-3 sm:top-14",
    parallaxFactor: -12,
    floatOffset: 6,
  },
  {
    id: "crm",
    label: "CRM history",
    meta: "Account lifecycle",
    icon: Users,
    positionClass: "left-2 bottom-10 sm:left-4 sm:bottom-14",
    parallaxFactor: 10,
    floatOffset: 5,
  },
  {
    id: "cad",
    label: "CAD & drawings",
    meta: "Technical output",
    icon: Compass,
    positionClass: "right-2 bottom-4 sm:right-4 sm:bottom-8",
    parallaxFactor: -14,
    floatOffset: -5,
  },
];

function HeroSphereStaticFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      <div className="relative h-72 w-72 sm:h-88 sm:w-88">
        <div className="absolute inset-0 rounded-full border border-[#D4AF37]/25 bg-radial from-[#D4AF37]/25 via-[#121826]/65 to-transparent backdrop-blur-sm" />
        <div className="absolute inset-7 rounded-full border border-[#F0CF6E]/35" />
        <div className="absolute inset-16 rounded-full border border-white/15 bg-[#D4AF37]/15 shadow-[0_0_80px_rgba(212,175,55,0.4)]" />
        <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#F0CF6E] to-[#B88E1E] shadow-[0_0_50px_#D4AF37]" />
      </div>
    </div>
  );
}

export function HeroSceneWrapper() {
  const webglSupported = useWebGLSupport();
  const prefersReducedMotion = usePrefersReducedMotion();
  const pointerRef = useRef({ x: 0, y: 0 });
  const [hudOffset, setHudOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
      if (!prefersReducedMotion) {
        setHudOffset({ x: nx, y: ny });
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [prefersReducedMotion]);

  return (
    <div className="relative mx-auto h-[440px] w-full max-w-[600px] sm:h-[520px] lg:h-[580px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/20 blur-[95px] sm:h-[380px] sm:w-[380px]"
      />

      <div className="relative h-full w-full">
        {webglSupported === false || webglSupported === null ? (
          <HeroSphereStaticFallback />
        ) : (
          <HeroDataSphere
            pointer={pointerRef}
            reducedMotion={prefersReducedMotion}
          />
        )}
      </div>

      {HOLOGRAPHIC_HUD_CARDS.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.id}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, card.floatOffset, 0],
                    x: hudOffset.x * card.parallaxFactor * 0.5,
                  }
            }
            transition={{
              y: {
                duration: 4.5 + index * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
              },
              x: {
                type: "spring",
                stiffness: 120,
                damping: 20,
              },
            }}
            className={`pointer-events-none absolute z-20 ${card.positionClass}`}
          >
            <div className="w-[155px] rounded-xl border border-[#D4AF37]/35 bg-[#0A0E17]/88 px-3 py-2.5 backdrop-blur-xl shadow-[0_18px_40px_-14px_rgba(4,6,12,0.9)] sm:w-[184px] sm:px-3.5 sm:py-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#D4AF37]/15 text-[#F0CF6E]">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <span className="block truncate text-xs font-semibold text-white">
                    {card.label}
                  </span>
                  <span className="block truncate font-mono text-[10px] uppercase tracking-[0.12em] text-[#F0CF6E]">
                    {card.meta}
                  </span>
                </div>
              </div>
              <div className="mt-2.5 flex gap-1">
                <span className="h-0.5 flex-1 rounded-full bg-[#D4AF37]/70" />
                <span className="h-0.5 w-5 rounded-full bg-white/20" />
                <span className="h-0.5 w-3 rounded-full bg-white/15" />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
