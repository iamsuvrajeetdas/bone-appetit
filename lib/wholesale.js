export const BUSINESS_TYPES = ["Kennel or breeder", "Shelter or rescue", "Groomer", "Pet shop", "Reseller", "Other"];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validates the wholesale enquiry form (untrusted input). Returns null when required fields are missing or invalid.
export function parseEnquiry(form) {
  const get = (k, max) => String(form.get(k) || "").trim().slice(0, max);
  const lead = {
    name: get("name", 100),
    business: get("business", 120),
    email: get("email", 200),
    country: get("country", 60),
    business_type: BUSINESS_TYPES.includes(get("business_type", 40)) ? get("business_type", 40) : "",
    chews: get("chews", 6),
    flavour: get("flavour", 20),
    message: get("message", 480), // Stripe metadata values max out at 500 characters
  };
  if (!lead.name || !lead.business || !EMAIL.test(lead.email)) return null;
  return lead;
}
