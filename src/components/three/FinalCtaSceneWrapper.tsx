"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion, useWebGLSupport } from "@/lib/webgl";

const FinalCtaScene = dynamic(
  () => import("./FinalCtaScene").then((mod) => mod.FinalCtaScene),
  { ssr: false }
);

export function FinalCtaSceneWrapper() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const webglSupported = useWebGLSupport();
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-architectural-grid-dark opacity-45" />
      <div className="absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/16 blur-[120px]" />
      {inView && webglSupported ? (
        <FinalCtaScene reducedMotion={prefersReducedMotion} />
      ) : null}
    </div>
  );
}
