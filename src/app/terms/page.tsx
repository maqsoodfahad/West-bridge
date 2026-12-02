import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "The basis on which Westbridge Value Partners Limited provides this website and our introduction service.",
};

const TERMS_SECTIONS = [
  {
    num: "01",
    title: "About these terms",
    paragraphs: [
      'These terms govern your use of this website, which is operated by Westbridge Value Partners Limited ("Westbridge", "we", "us"). By using the site you accept them.',
      "Company registration details, registered address and formal contact information are placeholders on this website pending confirmation, and should be completed before publication.",
    ],
  },
  {
    num: "02",
    title: "What we do",
    paragraphs: [
      "Westbridge is an introducer. We assess whether a business may be of interest to specialist data partners who license operational datasets, and we arrange introductions where there appears to be a match.",
      "We do not license data ourselves, do not act as agent for either party in negotiating a licence, and are not party to any agreement reached between a business and a partner.",
    ],
  },
  {
    num: "03",
    title: "No offer, valuation or guarantee",
    paragraphs: [
      "Nothing on this website is an offer to license data, a valuation of any dataset, or a promise of payment.",
      "We do not guarantee that your business will qualify, that a partner will express interest, that a proposal will be made, or that any particular commercial terms will be available. All such matters are determined by the data partner following their own review.",
    ],
  },
  {
    num: "04",
    title: "Not legal, financial or data protection advice",
    paragraphs: [
      "The information on this website is general in nature and is provided for information only. It is not legal, financial, tax or data protection advice, and it should not be relied upon as such.",
      "Before entering into any licensing arrangement you should take independent legal advice, and where personal data is involved, independent data protection advice.",
    ],
  },
  {
    num: "05",
    title: "The eligibility assessment",
    paragraphs: [
      "Completing the assessment does not create a contract, license any data, transfer any rights, or oblige you to proceed. It is an enquiry.",
      "You agree that the information you provide is accurate to the best of your knowledge, that you are authorised to submit it on behalf of the business, and that you will not submit confidential datasets or personal data about identifiable individuals through the form.",
    ],
  },
  {
    num: "06",
    title: "Fees",
    paragraphs: [
      "We do not charge businesses an upfront fee for the assessment or for being considered for introduction. Our compensation is success-based.",
      "Where a fee would become payable, the basis on which it is calculated is agreed in writing and disclosed to you before any introduction is made.",
    ],
  },
  {
    num: "07",
    title: "Your responsibilities",
    bullets: [
      "Confirming that your business holds the rights and permissions needed to consider licensing any data",
      "Checking client contracts, supplier agreements, employment terms and professional obligations that may restrict such use",
      "Satisfying yourself as to the identity, suitability and terms of any partner you choose to deal with",
      "Reviewing and negotiating any contract, including data protection and confidentiality terms, before signing",
    ],
  },
  {
    num: "08",
    title: "Third parties",
    paragraphs: [
      "Any arrangement you enter into with a data partner is between you and that partner. We are not responsible for their conduct, their compliance, the terms they offer, or their performance of any agreement.",
      "This website may link to third-party sites. We are not responsible for their content or practices.",
    ],
  },
  {
    num: "09",
    title: "Liability",
    paragraphs: [
      "To the fullest extent permitted by law, we exclude liability for any indirect or consequential loss, and for any loss of profit, revenue, data or opportunity arising from use of this website or reliance on its content.",
      "Nothing in these terms excludes or limits liability for death or personal injury caused by negligence, for fraud or fraudulent misrepresentation, or for anything else that cannot lawfully be excluded.",
    ],
  },
  {
    num: "10",
    title: "Intellectual property",
    paragraphs: [
      "The content, design, text, graphics and code of this website are owned by or licensed to Westbridge and may not be copied or reproduced without permission.",
    ],
  },
  {
    num: "11",
    title: "Changes and governing law",
    paragraphs: [
      "We may update these terms from time to time; the current version is the one published on this page.",
      "The governing law and jurisdiction applicable to these terms should be confirmed and inserted before publication.",
      "These terms are provided as a starting template and are not legal advice. They should be reviewed and completed by a qualified adviser, with company registration details, governing law, jurisdiction and contact information confirmed, before the website is published.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F5]">
      <Navbar />
      <main className="flex-1 pt-32 pb-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#9A7412] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <div className="surface-enterprise mt-8 rounded-2xl p-8 sm:p-12">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7412]">
              Legal &amp; Governance
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#0A0E17] sm:text-4xl">
              Terms and Conditions
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              The basis on which we provide this website and our introduction
              service, and the limits of what we can and cannot promise.
            </p>
            <p className="mt-3 rounded-lg border border-[#0A0E17]/10 bg-[#FAF9F5] px-4 py-2.5 text-xs text-[#4B5563]">
              Last updated: This is a template document. Insert the publication
              date before launch.
            </p>

            {/* Contents */}
            <div className="mt-8 rounded-xl border border-[#0A0E17]/10 bg-[#FAF9F5]/60 p-5">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0E17]">
                Contents
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {TERMS_SECTIONS.map((s) => (
                  <a
                    key={s.num}
                    href={`#term-${s.num}`}
                    className="text-sm text-[#4B5563] transition-colors hover:text-[#9A7412]"
                  >
                    <span className="mr-2 font-mono text-xs font-semibold text-[#9A7412]">
                      {s.num}
                    </span>
                    {s.title}
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              {TERMS_SECTIONS.map((sec) => (
                <section key={sec.num} id={`term-${sec.num}`}>
                  <h2 className="font-display text-lg font-bold text-[#0A0E17] sm:text-xl">
                    <span className="mr-2 font-mono text-sm text-[#9A7412]">
                      {sec.num}
                    </span>
                    {sec.title}
                  </h2>
                  {sec.paragraphs?.map((p, idx) => (
                    <p key={idx} className="mt-2.5">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5">
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
