"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion, useWebGLSupport } from "@/lib/webgl";

const Scroll3DBackdrop = dynamic(
  () => import("./Scroll3DBackdrop").then((mod) => mod.Scroll3DBackdrop),
  { ssr: false }
);

export function Scroll3DBackdropWrapper() {
  const webglSupported = useWebGLSupport();
  const prefersReducedMotion = usePrefersReducedMotion();
  const scrollProgress = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.current = docHeight > 0 ? window.scrollY / docHeight : 0;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!webglSupported || prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 opacity-65"
    >
      <Scroll3DBackdrop
        scrollProgress={scrollProgress}
        reducedMotion={prefersReducedMotion}
      />
    </div>
  );
}
