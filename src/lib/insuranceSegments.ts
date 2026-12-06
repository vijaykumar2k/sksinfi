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

export function isInsuranceSegmentPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const clean = pathname
    .trim()
    .replace(/^\/+|\/+$/g, "")
    .replace(/\.php$/i, "")
    .toLowerCase();

  if (clean === "services/insurance") return true;
  return INSURANCE_SEGMENT_SLUGS.has(clean);
}
