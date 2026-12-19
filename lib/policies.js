import { SETTINGS } from "./catalog.js";

// Policy pages. Wording lives in data/site-settings.json (policies); an empty one shows "Coming soon" and stays out of the sitemap.
export const POLICIES = [
  { slug: "shipping", title: "Shipping" },
  { slug: "returns", title: "Returns and refunds" },
  { slug: "privacy", title: "Privacy" },
  { slug: "terms", title: "Terms" },
].map((p) => ({ ...p, text: SETTINGS.policies?.[p.slug] || "" }));
