import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#060910] pt-16 pb-10 text-[#F5EFE0]"
    >
      {/* Top Gold Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid-dark opacity-25"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Quick-Action Bar */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-12 sm:flex-row sm:items-center">
          <BrandLogo variant="light" />
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#qualify"
              className="inline-flex items-center gap-2 rounded-lg border border-[#F0CF6E]/45 bg-[#D4AF37] px-4 py-2.5 text-xs font-semibold text-[#0A0E17] transition-all hover:bg-[#E5C158]"
            >
              Check if you qualify
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/#home"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-[#F5EFE0]/85 transition-colors hover:border-[#D4AF37]/40 hover:text-white"
            >
              Back to top
            </Link>
          </div>
        </div>

        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-[#F5EFE0]/75">
              Westbridge Value Partners introduces established companies to
              specialist data partners who may license existing operational
              business records for AI development. We act as an introducer only
              &mdash; any licence, payment or commercial term is agreed directly
              between your business and the data partner.
            </p>

            {/* Structured Contact Card */}
            <div className="mt-6 max-w-md rounded-xl border border-white/10 bg-[#0B101C]/90 p-5">
              <ul className="space-y-3 text-sm text-[#F5EFE0]/85">
                <li className="flex items-center gap-3">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#D4AF37]/15 text-[#F0CF6E]">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span>hello@example.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#D4AF37]/15 text-[#F0CF6E]">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <span>+44 (0)00 0000 0000</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#D4AF37]/15 text-[#F0CF6E]">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <span>United Kingdom</span>
                </li>
              </ul>
              <p className="mt-3 border-t border-white/8 pt-3 text-[11px] text-[#F5EFE0]/50">
                Contact details shown are placeholders pending confirmation.
              </p>
            </div>
          </div>

          <div className="md:col-span-2 md:col-start-7">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#F0CF6E]">
              The Opportunity
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/#opportunity"
                  className="text-[#F5EFE0]/75 transition-colors hover:text-white"
                >
                  Why AI needs business data
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="text-[#F5EFE0]/75 transition-colors hover:text-white"
                >
                  How it works
                </Link>
              </li>
              <li>
                <Link
                  href="/#partners"
                  className="text-[#F5EFE0]/75 transition-colors hover:text-white"
                >
                  Our partner network
                </Link>
              </li>
              <li>
                <Link
                  href="/#industries"
                  className="text-[#F5EFE0]/75 transition-colors hover:text-white"
                >
                  Industries
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#F0CF6E]">
              Getting Started
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/#who-qualifies"
                  className="text-[#F5EFE0]/75 transition-colors hover:text-white"
                >
                  Who qualifies
                </Link>
              </li>
              <li>
                <Link
                  href="/#privacy"
                  className="text-[#F5EFE0]/75 transition-colors hover:text-white"
                >
                  Privacy
                </Link>
              </li>
              <li>
                <Link
                  href="/#faqs"
                  className="text-[#F5EFE0]/75 transition-colors hover:text-white"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/#qualify"
                  className="text-[#F5EFE0]/75 transition-colors hover:text-white"
                >
                  Apply
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#F0CF6E]">
              Legal
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/privacy-policy"
                  className="group inline-flex items-center gap-1.5 text-[#F5EFE0]/75 transition-colors hover:text-white"
                >
                  Privacy Policy
                  <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="group inline-flex items-center gap-1.5 text-[#F5EFE0]/75 transition-colors hover:text-white"
                >
                  Terms and Conditions
                  <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <p className="max-w-5xl text-xs leading-relaxed text-[#F5EFE0]/55">
            Westbridge Value Partners Limited provides introductions only.
            Nothing on this website is an offer, a valuation, or legal,
            financial or data protection advice, and no payment, eligibility or
            privacy outcome is guaranteed. Any licensing arrangement, including
            commercial terms and data protection obligations, is agreed directly
            between your business and the data partner. We recommend taking
            independent legal advice before signing.
          </p>
          <p className="mt-4 text-xs text-[#F5EFE0]/60">
            &copy; 2026 Westbridge Value Partners Limited. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
