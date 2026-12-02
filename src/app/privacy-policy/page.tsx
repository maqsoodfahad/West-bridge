import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Westbridge Value Partners Limited handles information provided through the eligibility assessment, what we do not collect, and your rights.",
};

const POLICY_SECTIONS = [
  {
    num: "01",
    title: "Who this policy covers",
    paragraphs: [
      'This policy explains how Westbridge Value Partners Limited ("Westbridge", "we", "us") handles information collected through this website, including the eligibility assessment.',
      "Westbridge acts as an introducer. We help established businesses understand whether their existing operational records may be of interest to specialist data partners, and we arrange introductions where there is a potential match. We are not party to any licence agreed between a business and a partner.",
      "Company registration details, registered address and formal contact information are placeholders on this website pending confirmation, and should be completed before publication.",
    ],
  },
  {
    num: "02",
    title: "Information we collect",
    paragraphs: [
      "Through the eligibility assessment we collect business contact details and a description of your company and the broad categories of records it holds.",
    ],
    bullets: [
      "Your name, job title, email address, optional phone number and whether you own, run or advise the business",
      "Business name, optional website, where the business is based, what it does, approximate staff numbers and whether it is currently trading",
      "The systems you use — such as email, shared files, chat, CRM, accounts, projects, support or design files — which product you use, roughly how many years of records you hold, and who looks after your IT",
      "How many staff have a work email, whether records are mainly in English, whether outcomes are visible in your systems, whether the work is specialist, and your answers about licensing",
      "Whether your records include personal data about the public, health records, legal advice, card details, work involving children, or defence and security work, plus any optional note about unusual records",
      "The consents you give when sending your answers",
    ],
  },
  {
    num: "03",
    title: "Information we do not collect",
    paragraphs: [
      "The assessment is designed to collect a business profile, not business records. We do not ask you to upload or send emails, documents, exports, drawings, databases or any other dataset in order to make an introduction.",
      "Please do not include confidential information, personal data about identifiable individuals, or dataset content in the free-text fields. If you do, we may delete it.",
    ],
  },
  {
    num: "04",
    title: "How we use your information",
    paragraphs: [
      "We do not sell your contact details, and we do not use the assessment to build marketing lists for third parties.",
    ],
    bullets: [
      "To assess whether your business may be suitable for introduction to a data partner",
      "To contact you about that assessment and respond to your enquiry",
      "To prepare a written summary of your answers for potential partner review, shared only with your agreement",
      "To keep records of enquiries, consents and fee disclosures",
      "To meet legal, regulatory and accounting obligations that apply to us",
    ],
  },
  {
    num: "05",
    title: "Lawful basis",
    paragraphs: [
      "Where UK GDPR or the EU GDPR applies, we rely on legitimate interests to respond to a business enquiry you have submitted and to carry out the assessment you have asked for, and on consent where you have given it — for example, to share your summary with a partner. You may withdraw consent at any time.",
      "Where we are required to retain records for legal or accounting purposes, we rely on compliance with a legal obligation.",
    ],
  },
  {
    num: "06",
    title: "Sharing your information",
    paragraphs: [
      "Your summary is shared with a data partner only where you have agreed to that. Before any introduction, we will tell you who the partner is and disclose our fee basis in writing.",
      "We also use service providers — for example, hosting, email and productivity tools — which process information on our behalf under appropriate terms. Any such processing is limited to what is necessary to operate the service.",
      "If a partner proceeds with you, they act independently in relation to any data they receive under a licence. Their own privacy terms and data protection obligations will apply to that processing, and those obligations should be set out in the contract you review before signing.",
    ],
  },
  {
    num: "07",
    title: "Retention",
    paragraphs: [
      "We keep assessment submissions for as long as is necessary to deal with your enquiry and to maintain a reasonable record of the introduction process, and for longer only where a legal or accounting obligation requires it.",
      "You may ask us to delete your submission at any time, subject to any records we are required to keep.",
    ],
  },
  {
    num: "08",
    title: "Your rights",
    paragraphs: [
      "Depending on where you are located, you may have rights to access the personal data we hold about you, to have it corrected or deleted, to restrict or object to processing, to data portability, and to withdraw consent. You also have the right to complain to your local data protection authority.",
      "To exercise any of these rights, contact us using the details published on this website (currently hello@example.com, a placeholder pending confirmation).",
    ],
  },
  {
    num: "09",
    title: "Security",
    paragraphs: [
      "We take reasonable technical and organisational measures to protect the information submitted through this website. No method of transmission or storage is completely secure, and we do not claim or certify otherwise.",
    ],
  },
  {
    num: "10",
    title: "Changes to this policy",
    paragraphs: [
      "We may update this policy from time to time. The date shown at the top of this page indicates when it was last revised.",
      "This policy is provided as a starting template and is not legal advice. It should be reviewed and completed by a qualified adviser, with company registration details, registered address, contact information, named data protection contact and retention periods confirmed, before the website is published.",
    ],
  },
];

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              How we handle the information you provide through the eligibility
              assessment, what we deliberately do not collect, and the rights
              available to you.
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
                {POLICY_SECTIONS.map((s) => (
                  <a
                    key={s.num}
                    href={`#section-${s.num}`}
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
              {POLICY_SECTIONS.map((sec) => (
                <section key={sec.num} id={`section-${sec.num}`}>
                  <h2 className="font-display text-lg font-bold text-[#0A0E17] sm:text-xl">
                    <span className="mr-2 font-mono text-sm text-[#9A7412]">
                      {sec.num}
                    </span>
                    {sec.title}
                  </h2>
                  {sec.paragraphs.map((p, idx) => (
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
