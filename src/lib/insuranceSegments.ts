export const INSURANCE_SEGMENT_SLUGS = new Set([
  "insurance",
  "why_insurance",
  "health",
  "life",
  "term",
  "travel",
  "general",
  "general-insurance",
  "general_insurance",
  "factory",
  "property",
  "stock",
  "stock-insurance",
  "stock_insurance",
  "workmen",
  "workmen-insurance",
  "workmen_insurance",
]);

export interface InsuranceHeadingParts {
  line1: string;
  line2?: string;
}

const HEADING_MAP: Record<string, InsuranceHeadingParts> = {
  why_insurance: {
    line1: "Why Insurance Matters \u2014",
    line2: "Trusted Insurance Advisor in India",
  },
  insurance: {
    line1: "Why Insurance Matters \u2014",
    line2: "Trusted Insurance Advisor in India",
  },
  health: { line1: "Health Insurance Advisor in India" },
  term: { line1: "Term Insurance Advisor in India" },
  life: { line1: "Life Insurance Advisor in India" },
  travel: { line1: "Travel Insurance Advisor in India & Across Globe" },
  factory: { line1: "Factory Insurance Consultant in India" },
  property: { line1: "Property Insurance Advisor in India" },
  general: { line1: "General Insurance Advisor in India" },
  "general-insurance": { line1: "General Insurance Advisor in India" },
  general_insurance: { line1: "General Insurance Advisor in India" },
  stock: { line1: "Stock Insurance Advisor in India" },
  "stock-insurance": { line1: "Stock Insurance Advisor in India" },
  stock_insurance: { line1: "Stock Insurance Advisor in India" },
  workmen: { line1: "Workmen Compensation Insurance Advisor in India" },
  "workmen-insurance": { line1: "Workmen Compensation Insurance Advisor in India" },
  workmen_insurance: { line1: "Workmen Compensation Insurance Advisor in India" },
};

function normalizeInsuranceSlug(pathOrSlug: string | null | undefined): string {
  if (!pathOrSlug) return "";
  return pathOrSlug
    .trim()
    .replace(/^\/+|\/+$/g, "")
    .replace(/\.php$/i, "")
    .toLowerCase();
}

export function isInsuranceSegmentPath(pathname: string | null | undefined): boolean {
  const clean = normalizeInsuranceSlug(pathname);
  if (clean === "services/insurance") return true;
  return INSURANCE_SEGMENT_SLUGS.has(clean);
}

export function getInsuranceHeading(slugOrPath: string | null | undefined): InsuranceHeadingParts | null {
  const clean = normalizeInsuranceSlug(slugOrPath);
  const key = clean === "services/insurance" ? "insurance" : clean;
  return HEADING_MAP[key] || null;
}
