"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/webgl";

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "glow";
  size?: "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  onClick,
  href,
  variant = "primary",
  size = "lg",
  className = "",
  type = "button",
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.16;
    const deltaY = (e.clientY - centerY) * 0.16;
    setPosition({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const sizeClasses =
    size === "lg"
      ? "px-7 py-4 text-[15px] font-semibold"
      : "px-5 py-2.5 text-sm font-semibold";

  const variantClasses = {
    primary:
      "bg-[#D4AF37] text-[#0A0E17] border border-[#F0CF6E]/60 shadow-[0_12px_32px_-8px_rgba(212,175,55,0.45)] hover:bg-[#E2BE46] hover:shadow-[0_18px_40px_-8px_rgba(240,207,110,0.55)]",
    glow:
      "bg-gradient-to-r from-[#C89F28] via-[#E2BE48] to-[#F5DC87] text-[#0A0E17] border border-[#FFF0B8]/60 shadow-[0_0_38px_-6px_rgba(212,175,55,0.65)] hover:shadow-[0_0_52px_-2px_rgba(240,207,110,0.85)]",
    secondary:
      "bg-white/[0.06] text-white border border-white/20 backdrop-blur-md hover:bg-white/[0.12] hover:border-[#D4AF37]/60",
  }[variant];

  const baseClasses = `relative inline-flex items-center justify-center gap-2.5 rounded-lg tracking-[-0.01em] transition-all duration-300 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses} ${variantClasses} ${className}`;

  const content = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
      {(variant === "primary" || variant === "glow") && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-lg bg-gradient-to-t from-transparent via-white/15 to-white/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 260, damping: 20, mass: 0.5 }}
      className="inline-block group"
    >
      {href ? (
        <a href={href} onClick={onClick} className={baseClasses} aria-label={ariaLabel}>
          {content}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={baseClasses}
          aria-label={ariaLabel}
        >
          {content}
        </button>
      )}
    </motion.div>
  );
}
