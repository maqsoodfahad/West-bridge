"use client";

import { useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/webgl";

interface PerspectiveCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function PerspectiveCard({
  children,
  className = "",
  spotlightColor = "rgba(212, 175, 55, 0.14)",
}: PerspectiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)"
  );
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const percentX = (x / rect.width) * 100;
    const percentY = (y / rect.height) * 100;
    const rotateY = ((x - rect.width / 2) / rect.width) * 9;
    const rotateX = -((y - rect.height / 2) / rect.height) * 9;

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) translate3d(0, -4px, 0)`
    );
    setSpotlight({ x: percentX, y: percentY, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform(
      "perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)"
    );
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: prefersReducedMotion ? undefined : transform,
        transition:
          "transform 380ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 380ms ease",
        transformStyle: "preserve-3d",
      }}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(460px circle at ${spotlight.x}% ${spotlight.y}%, ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
