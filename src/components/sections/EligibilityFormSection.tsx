"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileLock2,
  Loader2,
  Mail,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import {
  ENGLISH_RECORDS_OPTIONS,
  EligibilityFormData,
  FormStep,
  IT_SUPPORT_OPTIONS,
  LOCATION_OPTIONS,
  OUTCOMES_VISIBLE_OPTIONS,
  ROLE_OPTIONS,
  SECTOR_OPTIONS,
  STAFF_COUNT_OPTIONS,
  SYSTEM_CATEGORIES,
  SystemCategoryKey,
  TRADING_STATUS_OPTIONS,
  ValidationErrors,
  WORK_EMAIL_STAFF_OPTIONS,
  YEARS_RECORDS_OPTIONS,
  YES_NO_UNSURE_OPTIONS,
  createInitialFormData,
  validateStep,
} from "@/lib/validation";

const STEPS: { id: FormStep; key: string; title: string; summary: string }[] = [
  { id: 1, key: "about", title: "About You", summary: "Who we should speak with" },
  { id: 2, key: "business", title: "Business", summary: "Name, place and scale" },
  { id: 3, key: "systems", title: "Systems", summary: "What you use day to day" },
  { id: 4, key: "records", title: "Records", summary: "How the data looks" },
  { id: 5, key: "checks", title: "Checks", summary: "What we need to rule out" },
  { id: 6, key: "confirm", title: "Confirm", summary: "Tick each box to send" },
];

const TRUST_BADGES = [
  {
    icon: Clock,
    title: "Around 10 minutes",
    sub: "Approximate answers are fine",
  },
  {
    icon: FileLock2,
    title: "No files requested",
    sub: "Categories only, never content",
  },
  {
    icon: ShieldCheck,
    title: "No obligation",
    sub: "Nothing is agreed without a contract",
  },
];

interface SubmissionResult {
  delivered: boolean;
  mode: string;
  referenceId: string;
  submittedAt: string;
  message: string;
}

export function EligibilityFormSection({
  selectedSector = "",
  onSectorChange,
}: {
  selectedSector?: string;
  onSectorChange?: (sector: string) => void;
}) {
  const [step, setStep] = useState<FormStep>(1);
  const [furthestStep, setFurthestStep] = useState<FormStep>(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [formData, setFormData] = useState<EligibilityFormData>(() =>
    createInitialFormData()
  );
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  const effectiveSector = selectedSector || formData.sector;
  const effectiveFormData: EligibilityFormData = {
    ...formData,
    sector: effectiveSector,
  };

  const updateField = <K extends keyof EligibilityFormData>(
    key: K,
    value: EligibilityFormData[K]
  ) => {
    if (key === "sector" && onSectorChange) {
      onSectorChange(String(value));
    }
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const toggleSystem = (key: SystemCategoryKey) => {
    setFormData((prev) => {
      const current = prev.systems[key];
      return {
        ...prev,
        systems: {
          ...prev.systems,
          [key]: {
            ...current,
            selected: !current.selected,
          },
        },
      };
    });
    setErrors((prev) => {
      const next = { ...prev };
      delete next[`systems.${key}.product`];
      delete next[`systems.${key}.years`];
      return next;
    });
  };

  const updateSystemField = (
    key: SystemCategoryKey,
    field: "product" | "years",
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      systems: {
        ...prev.systems,
        [key]: {
          ...prev.systems[key],
          [field]: value,
        },
      },
    }));
    const errKey = `systems.${key}.${field}`;
    if (errors[errKey]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[errKey];
        return next;
      });
    }
  };

  const goToStep = (target: FormStep) => {
    setDirection(target > step ? 1 : -1);
    setStep(target);
    if (target > furthestStep) setFurthestStep(target);
  };

  const handleNext = () => {
    const stepErrors = validateStep(step, effectiveFormData);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    if (step < 6) {
      goToStep((step + 1) as FormStep);
    }
  };

  const handleBack = () => {
    setErrors({});
    if (step > 1) {
      goToStep((step - 1) as FormStep);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const step6Errors = validateStep(6, effectiveFormData);
    if (Object.keys(step6Errors).length > 0) {
      setErrors(step6Errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/eligibility", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(effectiveFormData),
      });
      const json = await response.json();

      if (!response.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        setSubmitError(
          json.message ||
            "We could not submit your assessment just now. Please try again in a moment."
        );
        return;
      }

      setResult({
        delivered: Boolean(json.delivered),
        mode: String(json.mode || "unconfigured"),
        referenceId: String(json.referenceId || ""),
        submittedAt: String(json.submittedAt || new Date().toISOString()),
        message: String(json.message || ""),
      });
    } catch {
      setSubmitError(
        "We could not submit your assessment just now. Please try again in a moment."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildPlainSummary = () => {
    const selectedSystems = SYSTEM_CATEGORIES.filter(
      (c) => formData.systems[c.key]?.selected
    )
      .map(
        (c) =>
          `${c.label}: ${formData.systems[c.key].product} (${
            formData.systems[c.key].years
          } yrs)`
      )
      .join("; ");

    return [
      `Westbridge Value Partners — Eligibility Assessment (${
        result?.referenceId || "Draft"
      })`,
      `Full Name: ${formData.fullName}`,
      `Job Title: ${formData.jobTitle}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone || "Not provided"}`,
      `Role: ${formData.roleType}`,
      `Business Name: ${formData.businessName}`,
      `Website: ${formData.website || "Not provided"}`,
      `Location: ${formData.location}`,
      `Sector: ${effectiveSector}`,
      `Staff Count: ${formData.staffCount}`,
      `Trading: ${formData.currentlyTrading}`,
      `Systems: ${selectedSystems || "None selected"}`,
      `IT Support: ${formData.itSupport}`,
      `Work Email Staff: ${formData.workEmailStaffCount}`,
      `Mostly English: ${formData.mostlyEnglish}`,
      `Outcomes Visible: ${formData.outcomesVisible}`,
      `Specialist Work: ${formData.specialistWork}`,
      `Exclusive Partner Open: ${formData.exclusivePartnerOpen}`,
      `Approached Before: ${formData.approachedBefore}`,
      `Notable Records Note: ${formData.unusualValuableNote || "None"}`,
    ].join("\n");
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainSummary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  const handleReset = () => {
    setFormData(createInitialFormData());
    onSectorChange?.("");
    setErrors({});
    setSubmitError(null);
    setResult(null);
    setStep(1);
    setFurthestStep(1);
    setDirection(-1);
  };

  const activeStepMeta = STEPS.find((s) => s.id === step) || STEPS[0];

  return (
    <section
      id="qualify"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5EFE0]/40 via-[#FAF9F5] to-white py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid-light opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[22rem] w-[42rem] -translate-x-1/2 rounded-full bg-[#F0CF6E]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-md border border-[#D4AF37]/35 bg-[#F5EFE0] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#8A660D]">
            07 &mdash; Check Your Eligibility
          </div>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-[#0A0E17] sm:text-4xl lg:text-[46px]">
            Find Out Whether Your Data May Qualify.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563]">
            About ten minutes. Rough answers are fine. No files or datasets are
            shared at this stage.
          </p>
        </div>

        {/* Split-Panel Enterprise SaaS Intake Console */}
        <div className="surface-enterprise mt-12 grid overflow-hidden rounded-3xl lg:grid-cols-12">
          {/* Left Obsidian Stepper & Trust Sidebar */}
          <aside className="flex flex-col justify-between bg-[#0A0E17] p-6 text-white sm:p-8 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F0CF6E]">
                  {result
                    ? "Complete"
                    : `Step ${String(step).padStart(2, "0")} of 06`}
                </span>
                <span className="text-xs text-[#F5EFE0]/60">
                  {Math.round(result ? 100 : (step / 6) * 100)}%
                </span>
              </div>

              {/* Mobile Progress Bar */}
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/15 lg:hidden">
                <motion.span
                  className="block h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F0CF6E]"
                  initial={false}
                  animate={{ width: `${result ? 100 : (step / 6) * 100}%` }}
                  transition={{ duration: 0.35 }}
                />
              </div>

              {/* Vertical 6-Step List (Desktop) */}
              <div className="mt-6 hidden space-y-2 lg:block">
                {STEPS.map((s) => {
                  const isActive = !result && step === s.id;
                  const isDone = Boolean(result) || step > s.id;
                  const canJump =
                    !result && s.id <= furthestStep && s.id !== step;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      disabled={!canJump}
                      onClick={() => canJump && goToStep(s.id)}
                      className={`flex w-full items-center gap-3.5 rounded-xl border px-3.5 py-3 text-left transition-all ${
                        isActive
                          ? "border-[#D4AF37]/50 bg-[#121826] shadow-sm"
                          : isDone
                          ? "border-white/10 bg-white/[0.03] hover:border-[#D4AF37]/30"
                          : "border-transparent opacity-50"
                      } ${canJump ? "cursor-pointer" : "cursor-default"}`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                          isActive
                            ? "border-[#F0CF6E] bg-[#D4AF37] text-[#0A0E17]"
                            : isDone
                            ? "border-[#D4AF37] bg-[#121826] text-[#F0CF6E]"
                            : "border-white/20 text-white/60"
                        }`}
                      >
                        {isDone ? <Check className="h-3.5 w-3.5" /> : s.id}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white">
                          {s.title}
                        </div>
                        <div className="truncate text-[11px] text-[#F5EFE0]/60">
                          {s.summary}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Trust Guarantees */}
            <div className="mt-8 hidden space-y-3 border-t border-white/10 pt-6 lg:block">
              {TRUST_BADGES.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div key={badge.title} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#121826] text-[#F0CF6E]">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-white">
                        {badge.title}
                      </div>
                      <div className="text-[11px] text-[#F5EFE0]/60">
                        {badge.sub}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>

          {/* Right Form Body */}
          <div className="p-6 sm:p-10 lg:col-span-8">
            {!result && (
              <div className="mb-7 border-b border-[#0A0E17]/8 pb-5">
                <h3 className="font-display text-xl font-bold text-[#0A0E17] sm:text-2xl">
                  {activeStepMeta.title}
                </h3>
                <p className="mt-1 text-sm text-[#4B5563]">
                  {activeStepMeta.summary}
                </p>
              </div>
            )}
            {result ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-4"
              >
                {result.delivered ? (
                  <div className="text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#F0CF6E] to-[#D4AF37] text-white shadow-[0_18px_40px_-16px_rgba(49,94,243,0.75)]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-bold text-[#0A0E17] sm:text-3xl">
                      Assessment received
                    </h3>
                    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
                      Thank you. We will review your answers and come back to
                      you{" "}
                      <span className="font-medium text-[#0A0E17]">
                        ({formData.email})
                      </span>
                      . Submitting this assessment creates no obligation and
                      licenses nothing.
                    </p>
                    <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#0A0E17]/12 bg-[#FAF9F5] px-4 py-2 font-mono text-xs font-semibold text-[#0A0E17]">
                      Reference: {result.referenceId}
                    </div>

                    <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-[#0A0E17]/10 bg-[#FAF9F5]/75 p-5 text-left sm:p-6">
                      <h4 className="text-sm font-bold text-[#0A0E17]">
                        What happens next
                      </h4>
                      <ol className="mt-4 space-y-3 text-sm text-[#4B5563]">
                        <li className="flex gap-3">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white font-mono text-[11px] font-semibold text-[#D4AF37] ring-1 ring-[#0A0E17]/12">
                            1
                          </span>
                          <span>
                            We review your answers and check them against current
                            partner requirements.
                          </span>
                        </li>
                        <li className="flex gap-3">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white font-mono text-[11px] font-semibold text-[#D4AF37] ring-1 ring-[#0A0E17]/12">
                            2
                          </span>
                          <span>
                            If there is a potential match, we will contact you to
                            discuss an introduction and confirm our fee basis in
                            writing.
                          </span>
                        </li>
                        <li className="flex gap-3">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white font-mono text-[11px] font-semibold text-[#D4AF37] ring-1 ring-[#0A0E17]/12">
                            3
                          </span>
                          <span>
                            Any licensing proposal, contract and data protection
                            terms would come from the partner &mdash; you remain
                            free to decline at any point.
                          </span>
                        </li>
                      </ol>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-8 text-sm font-medium text-[#D4AF37] underline underline-offset-4 hover:text-[#C49B27] cursor-pointer"
                    >
                      Submit another assessment
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="rounded-xl border border-amber-500/30 bg-amber-50 p-6">
                      <div className="flex items-start gap-3.5">
                        <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-amber-700" />
                        <div>
                          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-amber-800">
                            Validated Locally &bull; Backend Not Connected
                          </span>
                          <h3 className="mt-1 font-display text-xl font-bold text-[#0A0E17]">
                            Your Answers Are Validated, But Not Yet Transmitted
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                            {result.message} To remain transparent, this site
                            does not simulate a submitted confirmation until{" "}
                            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#0A0E17]">
                              ELIGIBILITY_WEBHOOK_URL
                            </code>{" "}
                            or{" "}
                            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#0A0E17]">
                              RESEND_API_KEY
                            </code>{" "}
                            is configured in{" "}
                            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#0A0E17]">
                              .env.local
                            </code>
                            .
                          </p>
                          <div className="mt-3 font-mono text-xs font-semibold text-[#0A0E17]">
                            Prepared Reference: {result.referenceId}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-2 rounded-lg border border-[#0A0E17]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#0A0E17] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
                      >
                        <Copy className="h-4 w-4" />
                        {copied ? "Copied Summary" : "Copy Assessment Summary"}
                      </button>

                      <a
                        href={`mailto:hello@example.com?subject=${encodeURIComponent(
                          `Eligibility Assessment: ${formData.businessName} (${result.referenceId})`
                        )}&body=${encodeURIComponent(buildPlainSummary())}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C49B27]"
                      >
                        <Mail className="h-4 w-4" />
                        Open in Email Client
                      </a>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-[#4B5563] transition-colors hover:text-[#0A0E17] cursor-pointer"
                      >
                        <RotateCcw className="h-4 w-4" />
                        Submit another assessment
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <AnimatePresence mode="wait" custom={direction}>
                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      custom={direction}
                      initial={{ opacity: 0, x: direction * 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -20 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-5"
                    >
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field
                          id="fullName"
                          label="Your full name"
                          required
                          error={errors.fullName}
                        >
                          <input
                            id="fullName"
                            type="text"
                            autoComplete="name"
                            value={formData.fullName}
                            onChange={(e) =>
                              updateField("fullName", e.target.value)
                            }
                            className={inputStyle(Boolean(errors.fullName))}
                          />
                        </Field>

                        <Field
                          id="jobTitle"
                          label="Your job title"
                          required
                          error={errors.jobTitle}
                        >
                          <input
                            id="jobTitle"
                            type="text"
                            placeholder="e.g. Managing director"
                            value={formData.jobTitle}
                            onChange={(e) =>
                              updateField("jobTitle", e.target.value)
                            }
                            className={inputStyle(Boolean(errors.jobTitle))}
                          />
                        </Field>

                        <Field
                          id="email"
                          label="Email"
                          required
                          error={errors.email}
                        >
                          <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            value={formData.email}
                            onChange={(e) =>
                              updateField("email", e.target.value)
                            }
                            className={inputStyle(Boolean(errors.email))}
                          />
                        </Field>

                        <Field
                          id="phone"
                          label="Phone"
                          optional
                          error={errors.phone}
                        >
                          <input
                            id="phone"
                            type="tel"
                            autoComplete="tel"
                            value={formData.phone}
                            onChange={(e) =>
                              updateField("phone", e.target.value)
                            }
                            className={inputStyle(Boolean(errors.phone))}
                          />
                        </Field>
                      </div>

                      <div>
                        <span className="mb-2 block text-sm font-semibold text-[#0A0E17]">
                          Which best describes you?{" "}
                          <span className="text-[#D4AF37]">*</span>
                        </span>
                        <div className="flex flex-wrap gap-2.5">
                          {ROLE_OPTIONS.map((opt) => (
                            <PillOption
                              key={opt.value}
                              label={opt.label}
                              selected={formData.roleType === opt.value}
                              onClick={() => updateField("roleType", opt.value)}
                            />
                          ))}
                        </div>
                        {errors.roleType && (
                          <ErrorText>{errors.roleType}</ErrorText>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      custom={direction}
                      initial={{ opacity: 0, x: direction * 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -20 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-5"
                    >
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field
                          id="businessName"
                          label="Business name"
                          required
                          error={errors.businessName}
                        >
                          <input
                            id="businessName"
                            type="text"
                            autoComplete="organization"
                            value={formData.businessName}
                            onChange={(e) =>
                              updateField("businessName", e.target.value)
                            }
                            className={inputStyle(Boolean(errors.businessName))}
                          />
                        </Field>

                        <Field
                          id="website"
                          label="Website"
                          optional
                          error={errors.website}
                        >
                          <input
                            id="website"
                            type="url"
                            placeholder="www.example.co.uk"
                            value={formData.website}
                            onChange={(e) =>
                              updateField("website", e.target.value)
                            }
                            className={inputStyle(Boolean(errors.website))}
                          />
                        </Field>

                        <Field
                          id="location"
                          label="Where is the business based?"
                          required
                          error={errors.location}
                        >
                          <select
                            id="location"
                            value={formData.location}
                            onChange={(e) =>
                              updateField("location", e.target.value)
                            }
                            className={inputStyle(Boolean(errors.location))}
                          >
                            <option value="">Please select…</option>
                            {LOCATION_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </Field>

                        <Field
                          id="sector"
                          label="What does the business do?"
                          required
                          error={errors.sector}
                        >
                          <select
                            id="sector"
                            value={effectiveSector}
                            onChange={(e) =>
                              updateField("sector", e.target.value)
                            }
                            className={inputStyle(Boolean(errors.sector))}
                          >
                            <option value="">Please select…</option>
                            {SECTOR_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </Field>
                      </div>

                      <div>
                        <span className="mb-2 block text-sm font-semibold text-[#0A0E17]">
                          Roughly how many staff?{" "}
                          <span className="text-[#D4AF37]">*</span>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {STAFF_COUNT_OPTIONS.map((opt) => (
                            <PillOption
                              key={opt.value}
                              label={opt.label}
                              selected={formData.staffCount === opt.value}
                              onClick={() =>
                                updateField("staffCount", opt.value)
                              }
                            />
                          ))}
                        </div>
                        {errors.staffCount && (
                          <ErrorText>{errors.staffCount}</ErrorText>
                        )}
                      </div>

                      <div>
                        <span className="mb-2 block text-sm font-semibold text-[#0A0E17]">
                          Is the business currently trading?{" "}
                          <span className="text-[#D4AF37]">*</span>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {TRADING_STATUS_OPTIONS.map((opt) => (
                            <PillOption
                              key={opt.value}
                              label={opt.label}
                              selected={formData.currentlyTrading === opt.value}
                              onClick={() =>
                                updateField("currentlyTrading", opt.value)
                              }
                            />
                          ))}
                        </div>
                        {errors.currentlyTrading && (
                          <ErrorText>{errors.currentlyTrading}</ErrorText>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step-3"
                      custom={direction}
                      initial={{ opacity: 0, x: direction * 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -20 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-6"
                    >
                      <p className="text-sm text-[#4B5563]">
                        Tick what you use. Rough answers are fine.
                      </p>

                      <div className="space-y-3">
                        {SYSTEM_CATEGORIES.map((cat) => {
                          const state = formData.systems[cat.key];
                          const prodErr = errors[`systems.${cat.key}.product`];
                          const yrsErr = errors[`systems.${cat.key}.years`];
                          return (
                            <div
                              key={cat.key}
                              className={`rounded-xl border px-4 py-3.5 transition-colors ${
                                state.selected
                                  ? "border-[#D4AF37]/40 bg-[#FAF9F5]/80"
                                  : "border-[#0A0E17]/12 bg-white"
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => toggleSystem(cat.key)}
                                className="flex w-full items-center gap-3 text-left cursor-pointer"
                              >
                                <span
                                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                    state.selected
                                      ? "border-[#D4AF37] bg-[#D4AF37] text-white"
                                      : "border-[#0A0E17]/25 bg-white"
                                  }`}
                                >
                                  {state.selected && (
                                    <Check className="h-3.5 w-3.5" />
                                  )}
                                </span>
                                <span className="text-sm font-semibold text-[#0A0E17]">
                                  {cat.label}
                                </span>
                              </button>

                              {state.selected && (
                                <div className="mt-4 grid gap-4 border-t border-[#0A0E17]/8 pt-4 sm:grid-cols-2">
                                  <div>
                                    <label
                                      htmlFor={`${cat.key}-product`}
                                      className="mb-1.5 block text-xs font-semibold text-[#0A0E17]"
                                    >
                                      Which one?{" "}
                                      <span className="text-[#D4AF37]">*</span>
                                    </label>
                                    <select
                                      id={`${cat.key}-product`}
                                      value={state.product}
                                      onChange={(e) =>
                                        updateSystemField(
                                          cat.key,
                                          "product",
                                          e.target.value
                                        )
                                      }
                                      className={inputStyle(Boolean(prodErr))}
                                    >
                                      <option value="">Please select…</option>
                                      {cat.products.map((p) => (
                                        <option key={p.value} value={p.value}>
                                          {p.label}
                                        </option>
                                      ))}
                                    </select>
                                    {prodErr && <ErrorText>{prodErr}</ErrorText>}
                                  </div>

                                  <div>
                                    <label
                                      htmlFor={`${cat.key}-years`}
                                      className="mb-1.5 block text-xs font-semibold text-[#0A0E17]"
                                    >
                                      How many years of records?{" "}
                                      <span className="text-[#D4AF37]">*</span>
                                    </label>
                                    <select
                                      id={`${cat.key}-years`}
                                      value={state.years}
                                      onChange={(e) =>
                                        updateSystemField(
                                          cat.key,
                                          "years",
                                          e.target.value
                                        )
                                      }
                                      className={inputStyle(Boolean(yrsErr))}
                                    >
                                      <option value="">Please select…</option>
                                      {YEARS_RECORDS_OPTIONS.map((y) => (
                                        <option key={y.value} value={y.value}>
                                          {y.label}
                                        </option>
                                      ))}
                                    </select>
                                    {yrsErr && <ErrorText>{yrsErr}</ErrorText>}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      <div>
                        <span className="mb-2 block text-sm font-semibold text-[#0A0E17]">
                          Who looks after your IT?{" "}
                          <span className="text-[#D4AF37]">*</span>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {IT_SUPPORT_OPTIONS.map((opt) => (
                            <PillOption
                              key={opt.value}
                              label={opt.label}
                              selected={formData.itSupport === opt.value}
                              onClick={() =>
                                updateField("itSupport", opt.value)
                              }
                            />
                          ))}
                        </div>
                        {errors.itSupport && (
                          <ErrorText>{errors.itSupport}</ErrorText>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.div
                      key="step-4"
                      custom={direction}
                      initial={{ opacity: 0, x: direction * 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -20 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-6"
                    >
                      <PillQuestion
                        question="Roughly how many staff have a work email address?"
                        options={WORK_EMAIL_STAFF_OPTIONS}
                        value={formData.workEmailStaffCount}
                        onChange={(v) => updateField("workEmailStaffCount", v)}
                        error={errors.workEmailStaffCount}
                      />

                      <PillQuestion
                        question="Are most of your emails and documents written in English?"
                        options={ENGLISH_RECORDS_OPTIONS}
                        value={formData.mostlyEnglish}
                        onChange={(v) => updateField("mostlyEnglish", v)}
                        error={errors.mostlyEnglish}
                      />

                      <PillQuestion
                        question="Can you look back in your systems and see how things turned out — e.g. jobs completed, quotes won or lost, problems fixed?"
                        options={OUTCOMES_VISIBLE_OPTIONS}
                        value={formData.outcomesVisible}
                        onChange={(v) => updateField("outcomesVisible", v)}
                        error={errors.outcomesVisible}
                      />

                      <PillQuestion
                        question="Does your business do something specialist that few others do?"
                        options={YES_NO_UNSURE_OPTIONS}
                        value={formData.specialistWork}
                        onChange={(v) => updateField("specialistWork", v)}
                        error={errors.specialistWork}
                      />

                      <PillQuestion
                        question="Would you be open to licensing your data to just one partner, usually for a higher fee?"
                        options={YES_NO_UNSURE_OPTIONS}
                        value={formData.exclusivePartnerOpen}
                        onChange={(v) => updateField("exclusivePartnerOpen", v)}
                        error={errors.exclusivePartnerOpen}
                      />

                      <PillQuestion
                        question="Has anyone else approached you about buying or licensing your data?"
                        options={YES_NO_UNSURE_OPTIONS}
                        value={formData.approachedBefore}
                        onChange={(v) => updateField("approachedBefore", v)}
                        error={errors.approachedBefore}
                      />
                    </motion.div>
                  )}

                  {step === 5 && (
                    <motion.div
                      key="step-5"
                      custom={direction}
                      initial={{ opacity: 0, x: direction * 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -20 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-5"
                    >
                      <p className="text-sm leading-relaxed text-[#4B5563]">
                        Some types of data can&apos;t be used. This helps us
                        check quickly.
                      </p>

                      <CheckRow
                        question="Is most of your data about members of the public — for example customers' personal details — rather than your business's own work?"
                        value={formData.publicPersonalData}
                        onChange={(v) => updateField("publicPersonalData", v)}
                        error={errors.publicPersonalData}
                      />

                      <CheckRow
                        question="Do you hold patient, medical or health records?"
                        value={formData.healthRecords}
                        onChange={(v) => updateField("healthRecords", v)}
                        error={errors.healthRecords}
                      />

                      <CheckRow
                        question="Are you a law firm, or is much of your data legal advice given to clients?"
                        value={formData.legalAdvice}
                        onChange={(v) => updateField("legalAdvice", v)}
                        error={errors.legalAdvice}
                      />

                      <CheckRow
                        question="Do you store customers' bank card details?"
                        value={formData.paymentCardDetails}
                        onChange={(v) => updateField("paymentCardDetails", v)}
                        error={errors.paymentCardDetails}
                      />

                      <CheckRow
                        question="Does your work mainly involve children — for example a school, nursery or childcare?"
                        value={formData.childrenWork}
                        onChange={(v) => updateField("childrenWork", v)}
                        error={errors.childrenWork}
                      />

                      <CheckRow
                        question="Do you do work for defence, the military, or government security?"
                        value={formData.defenceSecurity}
                        onChange={(v) => updateField("defenceSecurity", v)}
                        error={errors.defenceSecurity}
                      />

                      <Field
                        id="unusualValuableNote"
                        label="Anything unusual or valuable in your records?"
                        optional
                        error={errors.unusualValuableNote}
                      >
                        <textarea
                          id="unusualValuableNote"
                          rows={3}
                          placeholder="For example engineering drawings, design files, research, or many years of project history."
                          value={formData.unusualValuableNote}
                          onChange={(e) =>
                            updateField("unusualValuableNote", e.target.value)
                          }
                          className={inputStyle(
                            Boolean(errors.unusualValuableNote)
                          )}
                        />
                      </Field>
                    </motion.div>
                  )}

                  {step === 6 && (
                    <motion.div
                      key="step-6"
                      custom={direction}
                      initial={{ opacity: 0, x: direction * 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -20 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-5"
                    >
                      <p className="text-sm text-[#4B5563]">
                        Nearly done. Please tick each box before sending your
                        answers.
                      </p>

                      {/* Quick Profile Summary */}
                      <div className="rounded-xl border border-[#0A0E17]/10 bg-[#FAF9F5]/70 p-4 text-xs text-[#4B5563]">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span>
                            <strong className="text-[#0A0E17]">
                              {formData.businessName}
                            </strong>{" "}
                            &bull; {formData.fullName} ({formData.email})
                          </span>
                          <button
                            type="button"
                            onClick={() => goToStep(1)}
                            className="font-semibold text-[#D4AF37] hover:underline cursor-pointer"
                          >
                            Edit details
                          </button>
                        </div>
                      </div>

                      <ConsentCard
                        checked={formData.consentSharePartner}
                        onChange={(checked) =>
                          updateField("consentSharePartner", checked)
                        }
                        error={errors.consentSharePartner}
                      >
                        I&apos;m happy for Westbridge Value Partners to share
                        these answers with its partner, so they can see whether
                        my business is a good fit.
                      </ConsentCard>

                      <ConsentCard
                        checked={formData.consentNoGuarantee}
                        onChange={(checked) =>
                          updateField("consentNoGuarantee", checked)
                        }
                        error={errors.consentNoGuarantee}
                      >
                        I understand that sending this form does not guarantee
                        an offer or a price.
                      </ConsentCard>

                      <ConsentCard
                        checked={formData.consentPrivacyPolicy}
                        onChange={(checked) =>
                          updateField("consentPrivacyPolicy", checked)
                        }
                        error={errors.consentPrivacyPolicy}
                      >
                        I agree to the{" "}
                        <Link
                          href="/privacy-policy"
                          className="font-semibold text-[#0A0E17] underline underline-offset-2 hover:text-[#D4AF37]"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </ConsentCard>

                      {submitError && (
                        <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>{submitError}</span>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation Footer */}
                <div className="mt-10 flex flex-col-reverse gap-3 border-t border-[#0A0E17]/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    disabled={step === 1}
                    onClick={handleBack}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#0A0E17]/15 px-6 text-sm font-medium text-[#4B5563] transition-colors hover:border-[#0A0E17]/30 hover:text-[#0A0E17] disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Previous
                  </button>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span className="hidden text-xs text-[#4B5563] sm:block">
                      Step {step} of 6
                    </span>

                    {step < 6 ? (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F0CF6E] px-7 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(49,94,243,0.7)] transition-all hover:brightness-105 cursor-pointer"
                      >
                        Continue
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F0CF6E] px-8 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(49,94,243,0.75)] transition-all hover:brightness-105 disabled:opacity-60 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Send my answers
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-[#4B5563]">
          Please do not include confidential records or personal information
          about individuals. This form collects a business profile only.
        </p>
      </div>
    </section>
  );
}

function inputStyle(hasError: boolean) {
  return `w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-[#0A0E17] shadow-sm outline-none transition-all duration-200 placeholder:text-[#4B5563]/45 ${
    hasError
      ? "border-rose-400 focus:border-rose-500 focus:ring-4 focus:ring-rose-400/15"
      : "border-[#0A0E17]/15 hover:border-[#D4AF37]/40 focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/12"
  }`;
}

function ErrorText({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600">
      {children}
    </p>
  );
}

function Field({
  id,
  label,
  required,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-semibold text-[#0A0E17]"
      >
        {label}{" "}
        {required && <span className="text-[#D4AF37]">*</span>}
        {optional && (
          <span className="ml-1 text-xs font-normal text-[#4B5563]">
            (optional)
          </span>
        )}
      </label>
      {children}
      {error && <ErrorText>{error}</ErrorText>}
    </div>
  );
}

function PillOption({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center whitespace-nowrap rounded-lg border px-4 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer ${
        selected
          ? "border-[#D4AF37] bg-[#F5EFE0] text-[#0A0E17] shadow-sm"
          : "border-[#0A0E17]/15 bg-white text-[#4B5563] hover:border-[#D4AF37]/40 hover:text-[#0A0E17]"
      }`}
    >
      {label}
    </button>
  );
}

function PillQuestion({
  question,
  options,
  value,
  onChange,
  error,
}: {
  question: string;
  options: readonly { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  return (
    <div>
      <span className="mb-2.5 block text-sm font-semibold leading-relaxed text-[#0A0E17]">
        {question} <span className="text-[#D4AF37]">*</span>
      </span>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <PillOption
            key={opt.value}
            label={opt.label}
            selected={value === opt.value}
            onClick={() => onChange(opt.value)}
          />
        ))}
      </div>
      {error && <ErrorText>{error}</ErrorText>}
    </div>
  );
}

function CheckRow({
  question,
  value,
  onChange,
  error,
}: {
  question: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  return (
    <div className="rounded-xl border border-[#0A0E17]/10 bg-[#FAF9F5]/50 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="text-sm font-medium leading-relaxed text-[#0A0E17]">
          {question} <span className="text-[#D4AF37]">*</span>
        </p>
        <div className="flex shrink-0 gap-2">
          {YES_NO_UNSURE_OPTIONS.map((opt) => (
            <PillOption
              key={opt.value}
              label={opt.label}
              selected={value === opt.value}
              onClick={() => onChange(opt.value)}
            />
          ))}
        </div>
      </div>
      {error && <ErrorText>{error}</ErrorText>}
    </div>
  );
}

function ConsentCard({
  checked,
  onChange,
  error,
  children,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all ${
          checked
            ? "border-[#D4AF37]/50 bg-[#F5EFE0]/60"
            : "border-[#0A0E17]/15 bg-white hover:border-[#D4AF37]/35"
        }`}
      >
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-[#0A0E17]/30 text-[#D4AF37] focus:ring-[#D4AF37]"
        />
        <span className="text-sm leading-relaxed text-[#4B5563]">
          {children}
        </span>
      </label>
      {error && <ErrorText>{error}</ErrorText>}
    </div>
  );
}
