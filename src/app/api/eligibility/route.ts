import { NextResponse } from "next/server";
import {
  EligibilityFormData,
  SYSTEM_CATEGORIES,
  SystemCategoryKey,
  createInitialFormData,
  normalizeUrl,
  validateAllSteps,
} from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<EligibilityFormData>;
    const defaults = createInitialFormData();

    const systems = { ...defaults.systems };
    if (body.systems && typeof body.systems === "object") {
      for (const cat of SYSTEM_CATEGORIES) {
        const key = cat.key as SystemCategoryKey;
        const incoming = body.systems[key];
        if (incoming) {
          systems[key] = {
            selected: Boolean(incoming.selected),
            product: String(incoming.product ?? "").trim(),
            years: String(incoming.years ?? "").trim(),
          };
        }
      }
    }

    const payload: EligibilityFormData = {
      fullName: String(body.fullName ?? "").trim(),
      jobTitle: String(body.jobTitle ?? "").trim(),
      email: String(body.email ?? "").trim(),
      phone: String(body.phone ?? "").trim(),
      roleType: String(body.roleType ?? "").trim(),
      businessName: String(body.businessName ?? "").trim(),
      website: normalizeUrl(String(body.website ?? "")),
      location: String(body.location ?? "").trim(),
      sector: String(body.sector ?? "").trim(),
      staffCount: String(body.staffCount ?? "").trim(),
      currentlyTrading: String(body.currentlyTrading ?? "").trim(),
      systems,
      itSupport: String(body.itSupport ?? "").trim(),
      workEmailStaffCount: String(body.workEmailStaffCount ?? "").trim(),
      mostlyEnglish: String(body.mostlyEnglish ?? "").trim(),
      outcomesVisible: String(body.outcomesVisible ?? "").trim(),
      specialistWork: String(body.specialistWork ?? "").trim(),
      exclusivePartnerOpen: String(body.exclusivePartnerOpen ?? "").trim(),
      approachedBefore: String(body.approachedBefore ?? "").trim(),
      publicPersonalData: String(body.publicPersonalData ?? "").trim(),
      healthRecords: String(body.healthRecords ?? "").trim(),
      legalAdvice: String(body.legalAdvice ?? "").trim(),
      paymentCardDetails: String(body.paymentCardDetails ?? "").trim(),
      childrenWork: String(body.childrenWork ?? "").trim(),
      defenceSecurity: String(body.defenceSecurity ?? "").trim(),
      unusualValuableNote: String(body.unusualValuableNote ?? "").trim(),
      consentSharePartner: Boolean(body.consentSharePartner),
      consentNoGuarantee: Boolean(body.consentNoGuarantee),
      consentPrivacyPolicy: Boolean(body.consentPrivacyPolicy),
    };

    const errors = validateAllSteps(payload);
    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          mode: "validation_error",
          errors,
          message: "Please review the highlighted fields before submitting.",
        },
        { status: 400 }
      );
    }

    const referenceId = `WVP-${Date.now().toString(36).toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    const webhookUrl = process.env.ELIGIBILITY_WEBHOOK_URL?.trim();
    const resendApiKey = process.env.RESEND_API_KEY?.trim();

    if (webhookUrl) {
      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          submittedAt,
          source: "westbridge-value-partners-web",
          assessment: payload,
        }),
      });

      if (!webhookResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            delivered: false,
            mode: "delivery_error",
            message:
              "We could not submit your assessment just now. Please try again in a moment.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        mode: "webhook",
        referenceId,
        submittedAt,
        message: "Thank you. We will review your answers and come back to you.",
      });
    }

    if (resendApiKey) {
      const fromEmail =
        process.env.RESEND_FROM_EMAIL?.trim() ||
        "assessments@westbridgevaluepartners.com";
      const toEmail =
        process.env.ELIGIBILITY_TO_EMAIL?.trim() ||
        "enquiries@westbridgevaluepartners.com";

      const selectedSystemsHtml = SYSTEM_CATEGORIES.filter(
        (cat) => payload.systems[cat.key]?.selected
      )
        .map((cat) => {
          const s = payload.systems[cat.key];
          return `<li><strong>${escapeHtml(cat.label)}:</strong> ${escapeHtml(
            s.product
          )} (${escapeHtml(s.years)} years)</li>`;
        })
        .join("");

      const emailHtml = `
        <h2>New Eligibility Assessment (${referenceId})</h2>
        <p><strong>Submitted:</strong> ${submittedAt}</p>
        <h3>01 — About You</h3>
        <ul>
          <li><strong>Full Name:</strong> ${escapeHtml(payload.fullName)}</li>
          <li><strong>Job Title:</strong> ${escapeHtml(payload.jobTitle)}</li>
          <li><strong>Email:</strong> ${escapeHtml(payload.email)}</li>
          <li><strong>Phone:</strong> ${escapeHtml(payload.phone || "Not provided")}</li>
          <li><strong>Role:</strong> ${escapeHtml(payload.roleType)}</li>
        </ul>
        <h3>02 — Business</h3>
        <ul>
          <li><strong>Business Name:</strong> ${escapeHtml(payload.businessName)}</li>
          <li><strong>Website:</strong> ${escapeHtml(payload.website || "Not provided")}</li>
          <li><strong>Location:</strong> ${escapeHtml(payload.location)}</li>
          <li><strong>Sector:</strong> ${escapeHtml(payload.sector)}</li>
          <li><strong>Staff Count:</strong> ${escapeHtml(payload.staffCount)}</li>
          <li><strong>Trading:</strong> ${escapeHtml(payload.currentlyTrading)}</li>
        </ul>
        <h3>03 — Systems</h3>
        <ul>${selectedSystemsHtml || "<li>None selected</li>"}</ul>
        <p><strong>IT Support:</strong> ${escapeHtml(payload.itSupport)}</p>
        <h3>04 — Records</h3>
        <ul>
          <li><strong>Work Email Staff:</strong> ${escapeHtml(payload.workEmailStaffCount)}</li>
          <li><strong>Mostly English:</strong> ${escapeHtml(payload.mostlyEnglish)}</li>
          <li><strong>Outcomes Visible:</strong> ${escapeHtml(payload.outcomesVisible)}</li>
          <li><strong>Specialist Work:</strong> ${escapeHtml(payload.specialistWork)}</li>
          <li><strong>Single Partner Exclusive Open:</strong> ${escapeHtml(payload.exclusivePartnerOpen)}</li>
          <li><strong>Approached Before:</strong> ${escapeHtml(payload.approachedBefore)}</li>
        </ul>
        <h3>05 — Checks</h3>
        <ul>
          <li><strong>Customer Personal Data:</strong> ${escapeHtml(payload.publicPersonalData)}</li>
          <li><strong>Health Records:</strong> ${escapeHtml(payload.healthRecords)}</li>
          <li><strong>Legal Advice:</strong> ${escapeHtml(payload.legalAdvice)}</li>
          <li><strong>Payment Card Details:</strong> ${escapeHtml(payload.paymentCardDetails)}</li>
          <li><strong>Children Work:</strong> ${escapeHtml(payload.childrenWork)}</li>
          <li><strong>Defence / Security:</strong> ${escapeHtml(payload.defenceSecurity)}</li>
          <li><strong>Notable Records Note:</strong> ${escapeHtml(payload.unusualValuableNote || "None")}</li>
        </ul>
      `;

      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: payload.email,
          subject: `Eligibility Assessment: ${payload.businessName} (${referenceId})`,
          html: emailHtml,
        }),
      });

      if (!resendResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            delivered: false,
            mode: "delivery_error",
            message:
              "We could not submit your assessment just now. Please try again in a moment.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        mode: "email",
        referenceId,
        submittedAt,
        message: "Thank you. We will review your answers and come back to you.",
      });
    }

    return NextResponse.json(
      {
        ok: true,
        delivered: false,
        mode: "unconfigured",
        referenceId,
        submittedAt,
        message:
          "Your answers passed validation, but no email or CRM backend is configured in this environment. No information has been transmitted.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        mode: "invalid_request",
        message: "Unable to process request payload.",
      },
      { status: 400 }
    );
  }
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
