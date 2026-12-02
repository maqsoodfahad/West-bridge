"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

const NAV_LINKS = [
  { label: "Apply", href: "/#qualify" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Privacy", href: "/#privacy" },
  { label: "Who Qualifies", href: "/#who-qualifies" },
  { label: "FAQs", href: "/#faqs" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#0A0E17]/95 py-3 backdrop-blur-xl shadow-[0_14px_40px_-14px_rgba(4,6,12,0.85)]"
          : "border-b border-white/[0.08] bg-[#0A0E17]/35 py-4 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <BrandLogo variant="light" />

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-[#F5EFE0]/80 transition-colors duration-200 hover:text-white"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-[#F0CF6E] to-[#D4AF37] transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/#qualify"
            className="inline-flex items-center gap-2 rounded-lg border border-[#F0CF6E]/50 bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#0A0E17] shadow-[0_10px_28px_-8px_rgba(212,175,55,0.5)] transition-all duration-200 hover:bg-[#E5C158] hover:shadow-[0_14px_34px_-6px_rgba(240,207,110,0.6)]"
          >
            Check if you qualify
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/[0.12] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#0A0E17]/98 backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5 sm:px-8"
            >
              {NAV_LINKS.map((link, idx) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-[#F5EFE0]/90 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[#F0CF6E]/75">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
              <Link
                href="/#qualify"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3.5 text-sm font-semibold text-[#0A0E17]"
              >
                Check if you qualify
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-4 text-center text-xs text-[#F5EFE0]/50">
                Westbridge Value Partners introduces businesses to data partners.
                No obligation until a contract is signed.
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
