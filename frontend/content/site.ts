// The header and footer share these labels. Keep the keys on the left unchanged.
export const navigation = [
  ["home", "Home"],
  ["about", "About"],
  ["services", "Our services"],
  ["calculator", "Calculate"],
  ["freight", "Freight check"],
  ["enquiry", "Enquiry"],
  ["blog", "Blog"],
  ["contact", "Contact us"],
] as const;
export type Nav = (typeof navigation)[number][0] | "tracking";
export const company = "Fast Logistics";
export const wordmark = { primary: "Total", accent: "cargo" };
export const website = wordmark.primary + wordmark.accent;
export const demoId = "TC123456";
export const siteTitle = website + " | Truck booking by " + company;
export const siteDescription =
  "Plan a truck shipment across India. Compare freight estimates, request a truck and track your shipment with " +
  website +
  " by " +
  company +
  ".";
