import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "light", className = "" }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 group focus-visible:outline-none ${className}`}
      aria-label="Westbridge Value Partners Home"
    >
      <div className="relative flex h-10 w-10 items-center justify-center">
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-500 group-hover:scale-105"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="wvp-gold-grad"
              x1="4"
              y1="4"
              x2="36"
              y2="36"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#F0CF6E" />
              <stop offset="100%" stopColor="#B88E1E" />
            </linearGradient>
          </defs>
          <rect
            x="1.5"
            y="1.5"
            width="37"
            height="37"
            rx="8"
            fill={isLight ? "rgba(18, 24, 38, 0.9)" : "#0A0E17"}
            stroke="url(#wvp-gold-grad)"
            strokeWidth="1.25"
          />
          <path
            d="M9 13.5L14.2 26.5L20 15.5L25.8 26.5L31 13.5"
            stroke="#FAF9F5"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 26.5H29"
            stroke="#D4AF37"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          <circle cx="20" cy="11.5" r="1.75" fill="#F0CF6E" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-[15px] font-bold tracking-[-0.02em] ${
            isLight ? "text-white" : "text-[#0A0E17]"
          }`}
        >
          WESTBRIDGE
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] ${
            isLight ? "text-[#F0CF6E]" : "text-[#9A7412]"
          }`}
        >
          Value Partners
        </span>
      </div>
    </Link>
  );
}
