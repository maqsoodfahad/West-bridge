"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Compass,
  ListChecks,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

const FAQ_GROUPS = [
  {
    id: "basics",
    groupLabel: "Group 01",
    title: "The Basics",
    icon: Compass,
    items: [
      {
        q: "Is this a genuine opportunity?",
        a: "It is a real and growing commercial market, though it is still early and far from universal. Organisations developing AI systems need examples of how work is actually carried out inside operating businesses, and some are prepared to license that material commercially. What we cannot tell you is whether your specific records will attract interest. That depends on what you hold, the rights you have in it, and what individual partners are looking for at the time. The honest position is that it is worth checking, not that it is certain to succeed.",
      },
      {
        q: "Why would anyone pay for our emails and files?",
        a: "Publicly available text describes outcomes; operational records show process. An email thread that moves from an ambiguous customer complaint to a diagnosed cause and an agreed fix contains reasoning that rarely appears online. The same is true of a project file showing how a delay was absorbed, or a specification showing how a technical requirement was revised and signed off. For AI systems intended to perform business tasks rather than just discuss them, that kind of material is difficult to obtain any other way — which is what gives it potential commercial value.",
      },
      {
        q: "Do we sell our data or license it?",
        a: "These arrangements are structured as licences. A sale transfers ownership outright; a licence grants defined permission to use material in agreed ways, for agreed purposes, usually for an agreed period, while ownership stays with you. Your business carries on using its own records exactly as before. The practical detail — what the partner may do, what they may not do, whether rights are exclusive, how long they last — is defined in the contract, which is why that document deserves proper review before signature.",
      },
      {
        q: "How much is it worth?",
        a: "We do not quote figures, and we would be cautious about anyone who does before seeing anything. Value is determined by the partner after their own assessment, and it reflects factors such as the volume and time span of records, how structured and complete they are, how specialised the subject matter is, how clean the rights position is, and what that partner currently needs. Some enquiries lead to a proposal; others do not lead to one at all. Any indication you receive comes from the partner, not from us.",
      },
      {
        q: "What makes data worth more?",
        a: "Partners generally respond to depth and coherence rather than raw volume. Several years of continuous history is usually more useful than a large one-off dump. Records that show a complete arc — enquiry through delivery to resolution — carry more signal than isolated fragments. Technical and specialist material, such as engineering documentation, CAD output, surveying data or detailed research, is often of particular interest because it is scarce. Consistent internal processes, sensible file structure and a clear rights position all help. Material that is fragmentary, duplicated, or heavily dependent on personal data is typically harder to work with.",
      },
    ],
  },
  {
    id: "privacy",
    groupLabel: "Group 02",
    title: "Privacy and Safety",
    icon: ShieldCheck,
    items: [
      {
        q: "What if a partner misuses our data?",
        a: "Your protection comes from the contract, which is why it matters more than any assurance given verbally. A well-drafted licence should define the permitted purpose precisely, restrict onward transfer or sublicensing, impose confidentiality and security obligations, set retention and deletion terms, and provide remedies if those obligations are breached. Review those provisions carefully and take independent legal advice on them. Westbridge is an introducer: we are not party to the licence and cannot enforce its terms on your behalf.",
      },
      {
        q: "What happens to names and personal details?",
        a: "Most operational records contain names and other personal details. Where a partner wants to use that material, they are normally expected to anonymise or otherwise mask those details before it is used, and to agree retention and deletion in the contract. You should be able to review what is proposed before you sign. Westbridge does not hold your datasets and does not do that anonymisation. No method removes every risk, so ask the partner how their process works and where its limits are.",
      },
      {
        q: "What about GDPR?",
        a: "If you hold personal data about people in the UK or EU, UK GDPR or the EU GDPR is likely to be relevant, and comparable regimes apply elsewhere. In practice that means establishing a lawful basis for the processing involved, considering transparency and individual rights, assessing the arrangement before it begins, and documenting the roles and responsibilities of each party. These are decisions for your business, taken with proper advice. Westbridge is not a law firm, does not provide legal or data protection advice, and does not certify compliance. We strongly encourage you to involve your own legal or data protection adviser early.",
      },
      {
        q: "Will our clients or competitors find out?",
        a: "Enquiries are handled confidentially, and we do not publish the names of businesses we speak with. Partner discussions are normally conducted under confidentiality terms agreed between you and the partner. Separately, you should check your own position: client contracts, supplier agreements, employment terms and professional obligations may restrict what you can do with records relating to third parties, and may require consent or notification. That review is part of establishing whether a licence is possible at all, and it is worth doing early.",
      },
    ],
  },
  {
    id: "eligibility",
    groupLabel: "Group 03",
    title: "Eligibility",
    icon: Building2,
    items: [
      {
        q: "Is my business big enough?",
        a: "Many partners work with an indicative guide of around 30 or more desk-based employees, and some set higher thresholds such as 50+ full-time staff at peak headcount. Headcount is really a proxy for something else: whether enough documented work has accumulated over enough time to form a coherent dataset. A smaller firm with deep technical archives spanning many years may be of more interest than a larger one with little written record. If you are close to the line, completing the assessment is the quickest way to find out.",
      },
      {
        q: "What kinds of business fit?",
        a: "Established, process-driven organisations with several years of trading history and work that is documented as it happens. IT support, engineering, architecture, surveying, facilities management, logistics, marketing and creative agencies, software companies and corporate finance come up frequently, because those sectors tend to generate detailed written records. That list is illustrative rather than exhaustive, and sector alone decides nothing — what matters is the depth and nature of what you actually hold.",
      },
      {
        q: "What is not suitable?",
        a: "Categories that are commonly out of scope include customer personal data held primarily because it identifies individuals, health and medical records, care sector information, legally privileged material, payment card data and anything concerning children. Beyond category, three practical questions apply to everything else: do you hold the necessary rights, do your existing contractual and employment terms permit this use, and does the partner accept that type of material? If any of those is unclear, it needs resolving before an arrangement can be considered.",
      },
      {
        q: "Do we have to be UK-based?",
        a: "No. Partner requirements commonly centre on businesses operating in the UK, Europe, the USA, Canada or Australia, and current demand is mainly for English-language records. Requirements vary by partner and change over time, so if your business sits outside those regions it is still worth completing the assessment — we will tell you if there is no realistic match rather than keep you waiting.",
      },
    ],
  },
  {
    id: "process",
    groupLabel: "Group 04",
    title: "The Process",
    icon: ListChecks,
    items: [
      {
        q: "How does it work?",
        a: "There are four stages. You complete a short qualification form about your business and the broad categories of records you hold. We organise those answers into a written summary for partner review. Where a partner indicates genuine interest, we arrange an introduction and support the first commercial conversation. The partner then carries out their own assessment and may present a licensing proposal with their contract and data protection terms, which you review and decide on. You can stop at any stage.",
      },
      {
        q: "How much work is it for us?",
        a: "Very little at the start. The form takes about ten minutes and rough answers are fine. No data is shared at that stage. If a detail is missing, someone who knows the systems — often an IT lead or an accountant — can fill the gap later. The heavier work only starts if a partner is interested and you decide to continue.",
      },
      {
        q: "Am I committed if I fill in the form?",
        a: "No. Completing the form does not license anything, transfer anything, grant anyone rights over your records, or oblige you to proceed. It starts a conversation, nothing more. You can decline an introduction, end discussions with a partner, or simply stop responding at any point. A commitment only exists once you have signed an agreement — which is precisely why we recommend taking independent legal advice before you do.",
      },
      {
        q: "What does it cost us?",
        a: "There is no upfront fee for completing the assessment or being considered for introduction. Westbridge is compensated on success, meaning our fee is contingent on a licensing arrangement actually completing. The fee basis is agreed in writing and disclosed to you before any introduction is made, so you understand how we are paid before you decide whether to continue. Any costs you incur for your own legal, technical or data protection advice are separate and are yours to manage.",
      },
    ],
  },
];

export function FaqSection() {
  const [activeGroupId, setActiveGroupId] = useState<string>(FAQ_GROUPS[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [openQuestions, setOpenQuestions] = useState<Record<string, boolean>>({
    "Is this a genuine opportunity?": true,
  });

  const activeGroup =
    FAQ_GROUPS.find((g) => g.id === activeGroupId) || FAQ_GROUPS[0];

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return activeGroup.items.map((item, idx) => ({
        ...item,
        groupTitle: activeGroup.title,
        indexLabel: String(idx + 1).padStart(2, "0"),
      }));
    }
    const matches: {
      q: string;
      a: string;
      groupTitle: string;
      indexLabel: string;
    }[] = [];
    let counter = 1;
    for (const group of FAQ_GROUPS) {
      for (const item of group.items) {
        if (
          item.q.toLowerCase().includes(q) ||
          item.a.toLowerCase().includes(q)
        ) {
          matches.push({
            ...item,
            groupTitle: group.title,
            indexLabel: String(counter++).padStart(2, "0"),
          });
        }
      }
    }
    return matches;
  }, [activeGroup, searchQuery]);

  const toggleQuestion = (question: string) => {
    setOpenQuestions((prev) => ({
      ...prev,
      [question]: !prev[question],
    }));
  };

  const expandAllVisible = () => {
    const next: Record<string, boolean> = { ...openQuestions };
    for (const item of filteredItems) next[item.q] = true;
    setOpenQuestions(next);
  };

  const collapseAllVisible = () => {
    const next: Record<string, boolean> = { ...openQuestions };
    for (const item of filteredItems) next[item.q] = false;
    setOpenQuestions(next);
  };

  const handleGroupChange = (groupId: string) => {
    setSearchQuery("");
    setActiveGroupId(groupId);
    const group = FAQ_GROUPS.find((g) => g.id === groupId);
    if (group && group.items[0]) {
      setOpenQuestions((prev) => ({ ...prev, [group.items[0].q]: true }));
    }
  };

  return (
    <section
      id="faqs"
      className="relative overflow-hidden bg-[#FAF9F5] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid-light opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#F5EFE0] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Header & Search Bar */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-md border border-[#D4AF37]/35 bg-[#F5EFE0] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#8A660D]">
              06 &mdash; FAQs
            </div>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-[#0A0E17] sm:text-4xl lg:text-[46px]">
              Questions Owners Usually Ask.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              Straight answers to the questions that come up first. Where the
              contract or the partner decides, we say so.
            </p>
          </div>

          {/* Interactive Search Input */}
          <div className="w-full max-w-md">
            <label htmlFor="faq-search" className="sr-only">
              Search frequently asked questions
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5563]" />
              <input
                id="faq-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search all 17 questions (e.g. GDPR, cost, CAD)..."
                className="w-full rounded-xl border border-[#0A0E17]/15 bg-white py-3.5 pl-11 pr-10 text-sm text-[#0A0E17] shadow-sm outline-none transition-all placeholder:text-[#4B5563]/60 focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#4B5563] hover:bg-[#FAF9F5] hover:text-[#0A0E17] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Category Sidebar */}
          <div className="lg:col-span-4">
            <div
              role="tablist"
              aria-label="FAQ categories"
              className="grid grid-cols-2 gap-2.5 lg:flex lg:flex-col lg:overflow-visible"
            >
              {FAQ_GROUPS.map((group) => {
                const Icon = group.icon;
                const isSelected = !searchQuery && group.id === activeGroupId;
                return (
                  <button
                    key={group.id}
                    role="tab"
                    aria-selected={isSelected}
                    type="button"
                    onClick={() => handleGroupChange(group.id)}
                    className={`group flex min-w-0 items-center justify-between gap-2 rounded-xl border px-3 py-3 text-left transition-all duration-300 cursor-pointer sm:px-4 sm:py-4 lg:w-full lg:px-5 ${
                      isSelected
                        ? "border-[#0A0E17] bg-[#0A0E17] text-white shadow-[0_16px_34px_-14px_rgba(10,14,23,0.65)]"
                        : "border-[#0A0E17]/12 bg-white text-[#4B5563] hover:border-[#D4AF37]/50 hover:bg-[#F5EFE0]/35"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:h-9 sm:w-9 ${
                          isSelected
                            ? "bg-[#D4AF37] text-[#0A0E17]"
                            : "bg-[#F5EFE0] text-[#8A660D]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <span
                          className={`block font-mono text-[10px] uppercase tracking-[0.2em] ${
                            isSelected ? "text-[#F0CF6E]" : "text-[#4B5563]/75"
                          }`}
                        >
                          {group.groupLabel} &bull; {group.items.length} Qs
                        </span>
                        <span className="mt-0.5 block text-xs font-bold leading-tight sm:text-sm">
                          {group.title}
                        </span>
                      </div>
                    </div>
                    <ArrowRight
                      className={`hidden h-4 w-4 transition-transform lg:block ${
                        isSelected
                          ? "translate-x-0 text-[#F0CF6E]"
                          : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Sidebar Direct CTA Card */}
            <div className="mt-6 hidden rounded-2xl border border-[#D4AF37]/30 bg-[#0A0E17] p-6 text-white lg:block">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F0CF6E]">
                <Sparkles className="h-3.5 w-3.5" />
                Quickest Answer
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#F5EFE0]/80">
                Still unsure? The qualification form below is the quickest way
                to find out whether your records are worth a partner review
                &mdash; and it commits you to nothing.
              </p>
              <a
                href="#qualify"
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#F0CF6E] hover:underline"
              >
                Start 10-minute check
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Accordion Panel */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4B5563]">
                {searchQuery
                  ? `${filteredItems.length} matching result${
                      filteredItems.length === 1 ? "" : "s"
                    }`
                  : `${activeGroup.title} (${filteredItems.length})`}
              </span>
              {filteredItems.length > 0 && (
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={expandAllVisible}
                    className="text-[#8A660D] hover:underline cursor-pointer"
                  >
                    Expand all
                  </button>
                  <span className="text-[#0A0E17]/20">|</span>
                  <button
                    type="button"
                    onClick={collapseAllVisible}
                    className="text-[#4B5563] hover:text-[#0A0E17] hover:underline cursor-pointer"
                  >
                    Collapse all
                  </button>
                </div>
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={searchQuery ? "search" : activeGroup.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-3"
              >
                {filteredItems.length === 0 ? (
                  <div className="surface-enterprise rounded-2xl p-10 text-center">
                    <p className="font-display text-lg font-bold text-[#0A0E17]">
                      No matching questions found
                    </p>
                    <p className="mt-2 text-sm text-[#4B5563]">
                      Try a different keyword or clear the search filter to
                      browse all categories.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="mt-4 rounded-lg bg-[#0A0E17] px-4 py-2 text-xs font-semibold text-[#F0CF6E] cursor-pointer"
                    >
                      Clear search
                    </button>
                  </div>
                ) : (
                  filteredItems.map((item) => {
                    const isOpen = Boolean(openQuestions[item.q]);
                    return (
                      <div
                        key={item.q}
                        className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                          isOpen
                            ? "border-[#D4AF37]/55 bg-white shadow-[0_18px_40px_-18px_rgba(10,14,23,0.16)]"
                            : "border-[#0A0E17]/10 bg-white/90 hover:border-[#D4AF37]/35"
                        }`}
                      >
                        {/* Active Gold Left Accent */}
                        <span
                          aria-hidden="true"
                          className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#F0CF6E] to-[#9A7412] transition-opacity duration-300 ${
                            isOpen ? "opacity-100" : "opacity-0"
                          }`}
                        />

                        <button
                          type="button"
                          onClick={() => toggleQuestion(item.q)}
                          aria-expanded={isOpen}
                          className="flex w-full min-w-0 items-start justify-between gap-3 px-4 py-4 text-left cursor-pointer sm:gap-4 sm:px-7 sm:py-6"
                        >
                          <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                            <span
                              className={`mt-1 shrink-0 font-mono text-xs font-bold ${
                                isOpen ? "text-[#9A7412]" : "text-[#4B5563]/60"
                              }`}
                            >
                              {item.indexLabel}
                            </span>
                            <div className="min-w-0">
                              {searchQuery && (
                                <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A7412]">
                                  {item.groupTitle}
                                </span>
                              )}
                              <span
                                className={`font-display text-base font-bold leading-snug sm:text-lg ${
                                  isOpen ? "text-[#0A0E17]" : "text-[#0A0E17]/90"
                                }`}
                              >
                                {item.q}
                              </span>
                            </div>
                          </div>

                          <span
                            className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isOpen
                                ? "border-[#0A0E17] bg-[#0A0E17] text-[#F0CF6E]"
                                : "border-[#0A0E17]/15 bg-[#FAF9F5] text-[#4B5563]"
                            }`}
                          >
                            {isOpen ? (
                              <Minus className="h-3.5 w-3.5" />
                            ) : (
                              <Plus className="h-3.5 w-3.5" />
                            )}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: 0.28,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <p className="px-4 pb-5 pl-12 text-sm leading-relaxed text-[#4B5563] sm:px-7 sm:pb-6 sm:pl-16 sm:text-[15px]">
                                {item.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
