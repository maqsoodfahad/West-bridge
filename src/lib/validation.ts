export interface SystemSelection {
  selected: boolean;
  product: string;
  years: string;
}

export type SystemCategoryKey =
  | "email"
  | "files"
  | "chat"
  | "crm"
  | "accounts"
  | "jobs"
  | "support"
  | "cad";

export interface EligibilityFormData {
  // Step 1 — About You
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  roleType: string;

  // Step 2 — Business
  businessName: string;
  website: string;
  location: string;
  sector: string;
  staffCount: string;
  currentlyTrading: string;

  // Step 3 — Systems
  systems: Record<SystemCategoryKey, SystemSelection>;
  itSupport: string;

  // Step 4 — Records
  workEmailStaffCount: string;
  mostlyEnglish: string;
  outcomesVisible: string;
  specialistWork: string;
  exclusivePartnerOpen: string;
  approachedBefore: string;

  // Step 5 — Checks
  publicPersonalData: string;
  healthRecords: string;
  legalAdvice: string;
  paymentCardDetails: string;
  childrenWork: string;
  defenceSecurity: string;
  unusualValuableNote: string;

  // Step 6 — Confirm
  consentSharePartner: boolean;
  consentNoGuarantee: boolean;
  consentPrivacyPolicy: boolean;
}

export type FormStep = 1 | 2 | 3 | 4 | 5 | 6;
export type ValidationErrors = Record<string, string>;

export const ROLE_OPTIONS = [
  { value: "owner", label: "I own or run the business" },
  { value: "adviser", label: "I advise the business (e.g. accountant)" },
  { value: "other", label: "Other" },
] as const;

export const LOCATION_OPTIONS = [
  { value: "uk", label: "United Kingdom" },
  { value: "europe", label: "Europe (excluding UK)" },
  { value: "usa", label: "United States" },
  { value: "canada", label: "Canada" },
  { value: "australia", label: "Australia or New Zealand" },
  { value: "other", label: "Elsewhere" },
] as const;

export const SECTOR_OPTIONS = [
  { value: "it-support", label: "IT Support & Managed Services" },
  { value: "engineering", label: "Engineering" },
  { value: "architecture", label: "Architecture" },
  { value: "surveying", label: "Surveying" },
  { value: "facilities", label: "Facilities Management" },
  { value: "logistics", label: "Logistics & Supply Chain" },
  { value: "marketing", label: "Marketing & Creative" },
  { value: "software", label: "Software & Technology" },
  { value: "finance", label: "Corporate Finance & Advisory" },
  { value: "construction", label: "Construction & Built Environment" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "professional", label: "Other Professional Services" },
  { value: "other", label: "Other" },
] as const;

export const STAFF_COUNT_OPTIONS = [
  { value: "1-29", label: "1-29" },
  { value: "30-49", label: "30-49" },
  { value: "50-99", label: "50-99" },
  { value: "100-249", label: "100-249" },
  { value: "250-999", label: "250-999" },
  { value: "1000-plus", label: "1,000+" },
  { value: "not-sure", label: "Not sure" },
] as const;

export const TRADING_STATUS_OPTIONS = [
  { value: "yes", label: "Yes" },
  { value: "administration", label: "In administration" },
  { value: "liquidation", label: "In liquidation" },
  { value: "not-sure", label: "Not sure" },
] as const;

export const YEARS_RECORDS_OPTIONS = [
  { value: "under-2", label: "Under 2" },
  { value: "2-5", label: "2-5" },
  { value: "6-10", label: "6-10" },
  { value: "over-10", label: "Over 10" },
  { value: "not-sure", label: "Not sure" },
] as const;

export const SYSTEM_CATEGORIES: {
  key: SystemCategoryKey;
  label: string;
  products: { value: string; label: string }[];
}[] = [
  {
    key: "email",
    label: "Email",
    products: [
      { value: "microsoft-365", label: "Microsoft 365" },
      { value: "google-workspace", label: "Google Workspace" },
      { value: "not-sure", label: "Not sure" },
      { value: "other", label: "Other" },
    ],
  },
  {
    key: "files",
    label: "Shared files and documents",
    products: [
      { value: "sharepoint", label: "SharePoint or OneDrive" },
      { value: "google-drive", label: "Google Drive" },
      { value: "dropbox", label: "Dropbox" },
      { value: "box", label: "Box" },
      { value: "not-sure", label: "Not sure" },
      { value: "other", label: "Other" },
    ],
  },
  {
    key: "chat",
    label: "Team chat",
    products: [
      { value: "teams", label: "Microsoft Teams" },
      { value: "slack", label: "Slack" },
      { value: "google-chat", label: "Google Chat" },
      { value: "not-sure", label: "Not sure" },
      { value: "other", label: "Other" },
    ],
  },
  {
    key: "crm",
    label: "Customer or sales system (CRM)",
    products: [
      { value: "hubspot", label: "HubSpot" },
      { value: "salesforce", label: "Salesforce" },
      { value: "dynamics", label: "Microsoft Dynamics 365" },
      { value: "pipedrive", label: "Pipedrive" },
      { value: "zoho", label: "Zoho CRM" },
      { value: "not-sure", label: "Not sure" },
      { value: "other", label: "Other" },
    ],
  },
  {
    key: "accounts",
    label: "Accounts software",
    products: [
      { value: "xero", label: "Xero" },
      { value: "quickbooks", label: "QuickBooks" },
      { value: "sage", label: "Sage" },
      { value: "freeagent", label: "FreeAgent" },
      { value: "not-sure", label: "Not sure" },
      { value: "other", label: "Other" },
    ],
  },
  {
    key: "jobs",
    label: "Jobs, projects or tasks",
    products: [
      { value: "planner", label: "Microsoft Planner" },
      { value: "monday", label: "Monday.com" },
      { value: "jira", label: "Jira" },
      { value: "asana", label: "Asana" },
      { value: "not-sure", label: "Not sure" },
      { value: "other", label: "Other" },
    ],
  },
  {
    key: "support",
    label: "Customer support or helpdesk",
    products: [
      { value: "zendesk", label: "Zendesk" },
      { value: "freshdesk", label: "Freshdesk" },
      { value: "intercom", label: "Intercom" },
      { value: "servicenow", label: "ServiceNow" },
      { value: "not-sure", label: "Not sure" },
      { value: "other", label: "Other" },
    ],
  },
  {
    key: "cad",
    label: "Drawings or design files (CAD)",
    products: [
      { value: "autocad", label: "AutoCAD" },
      { value: "revit", label: "Revit" },
      { value: "solidworks", label: "SolidWorks" },
      { value: "sketchup", label: "SketchUp" },
      { value: "not-sure", label: "Not sure" },
      { value: "other", label: "Other" },
    ],
  },
];

export const IT_SUPPORT_OPTIONS = [
  { value: "in-house", label: "In-house person/team" },
  { value: "outside", label: "Outside IT company" },
  { value: "none", label: "No one really" },
  { value: "not-sure", label: "Not sure" },
] as const;

export const WORK_EMAIL_STAFF_OPTIONS = [
  { value: "under-30", label: "Under 30" },
  { value: "30-49", label: "30-49" },
  { value: "50-99", label: "50-99" },
  { value: "100-249", label: "100-249" },
  { value: "250-plus", label: "250+" },
  { value: "not-sure", label: "Not sure" },
] as const;

export const ENGLISH_RECORDS_OPTIONS = [
  { value: "yes", label: "Yes" },
  { value: "mostly", label: "Mostly" },
  { value: "no", label: "No" },
  { value: "not-sure", label: "Not sure" },
] as const;

export const OUTCOMES_VISIBLE_OPTIONS = [
  { value: "yes-clearly", label: "Yes, clearly" },
  { value: "partly", label: "Partly" },
  { value: "no", label: "No" },
  { value: "not-sure", label: "Not sure" },
] as const;

export const YES_NO_UNSURE_OPTIONS = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "not-sure", label: "Not sure" },
] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d][\d\s().-]{6,20}$/;

export function normalizeUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function isValidOptionalWebsite(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  try {
    const url = new URL(normalizeUrl(trimmed));
    return url.hostname.includes(".") && url.hostname.length >= 4;
  } catch {
    return false;
  }
}

export function createInitialFormData(): EligibilityFormData {
  return {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    roleType: "",
    businessName: "",
    website: "",
    location: "",
    sector: "",
    staffCount: "",
    currentlyTrading: "",
    systems: {
      email: { selected: false, product: "", years: "" },
      files: { selected: false, product: "", years: "" },
      chat: { selected: false, product: "", years: "" },
      crm: { selected: false, product: "", years: "" },
      accounts: { selected: false, product: "", years: "" },
      jobs: { selected: false, product: "", years: "" },
      support: { selected: false, product: "", years: "" },
      cad: { selected: false, product: "", years: "" },
    },
    itSupport: "",
    workEmailStaffCount: "",
    mostlyEnglish: "",
    outcomesVisible: "",
    specialistWork: "",
    exclusivePartnerOpen: "",
    approachedBefore: "",
    publicPersonalData: "",
    healthRecords: "",
    legalAdvice: "",
    paymentCardDetails: "",
    childrenWork: "",
    defenceSecurity: "",
    unusualValuableNote: "",
    consentSharePartner: false,
    consentNoGuarantee: false,
    consentPrivacyPolicy: false,
  };
}

export function validateStep(
  step: FormStep,
  data: EligibilityFormData
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (step === 1) {
    if (!data.fullName.trim()) {
      errors.fullName = "Please enter your full name";
    }
    if (!data.jobTitle.trim()) {
      errors.jobTitle = "Please enter your job title";
    }
    if (!data.email.trim()) {
      errors.email = "Please enter your email";
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      errors.email = "Please enter a valid email address";
    }
    if (data.phone.trim() && !PHONE_REGEX.test(data.phone.trim())) {
      errors.phone = "Please enter a valid phone number, or leave this blank";
    }
    if (!data.roleType) {
      errors.roleType = "Please choose the option that best describes you";
    }
  }

  if (step === 2) {
    if (!data.businessName.trim()) {
      errors.businessName = "Please enter the business name";
    }
    if (!isValidOptionalWebsite(data.website)) {
      errors.website =
        "Please enter a valid website, for example www.example.co.uk";
    }
    if (!data.location) {
      errors.location = "Please select where the business is based";
    }
    if (!data.sector) {
      errors.sector = "Please select what the business does";
    }
    if (!data.staffCount) {
      errors.staffCount = "Please select roughly how many staff the business has";
    }
    if (!data.currentlyTrading) {
      errors.currentlyTrading =
        "Please tell us whether the business is currently trading";
    }
  }

  if (step === 3) {
    for (const cat of SYSTEM_CATEGORIES) {
      const sel = data.systems[cat.key];
      if (sel?.selected) {
        if (!sel.product) {
          errors[`systems.${cat.key}.product`] = "Please select which one";
        }
        if (!sel.years) {
          errors[`systems.${cat.key}.years`] =
            "Please select how many years of records";
        }
      }
    }
    if (!data.itSupport) {
      errors.itSupport = "Please tell us who looks after your IT";
    }
  }

  if (step === 4) {
    if (!data.workEmailStaffCount) {
      errors.workEmailStaffCount =
        "Please select roughly how many staff have a work email address";
    }
    if (!data.mostlyEnglish) {
      errors.mostlyEnglish =
        "Please tell us whether most emails and documents are written in English";
    }
    if (!data.outcomesVisible) {
      errors.outcomesVisible =
        "Please tell us whether you can see how things turned out in your systems";
    }
    if (!data.specialistWork) {
      errors.specialistWork =
        "Please tell us whether the business does something specialist";
    }
    if (!data.exclusivePartnerOpen) {
      errors.exclusivePartnerOpen =
        "Please tell us whether you would be open to licensing your data to one partner";
    }
    if (!data.approachedBefore) {
      errors.approachedBefore =
        "Please tell us whether anyone else has approached you about your data";
    }
  }

  if (step === 5) {
    const checkKeys = [
      "publicPersonalData",
      "healthRecords",
      "legalAdvice",
      "paymentCardDetails",
      "childrenWork",
      "defenceSecurity",
    ] as const;
    for (const key of checkKeys) {
      if (!data[key]) {
        errors[key] = "Please answer this question";
      }
    }
    if (data.unusualValuableNote.length > 1000) {
      errors.unusualValuableNote = "Please keep this under 1000 characters";
    }
  }

  if (step === 6) {
    if (!data.consentSharePartner) {
      errors.consentSharePartner =
        "Please tick this box before sending your answers";
    }
    if (!data.consentNoGuarantee) {
      errors.consentNoGuarantee =
        "Please tick this box before sending your answers";
    }
    if (!data.consentPrivacyPolicy) {
      errors.consentPrivacyPolicy =
        "Please agree to the Privacy Policy before sending your answers";
    }
  }

  return errors;
}

export function validateAllSteps(data: EligibilityFormData): ValidationErrors {
  return {
    ...validateStep(1, data),
    ...validateStep(2, data),
    ...validateStep(3, data),
    ...validateStep(4, data),
    ...validateStep(5, data),
    ...validateStep(6, data),
  };
}
