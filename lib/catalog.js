// Single source for packs, flavours and prices: the page shows these, the setup script creates them in Stripe.

import flavourData from "../data/flavours.json" with { type: "json" };
import wholesaleData from "../data/wholesale.json" with { type: "json" };
import settingsData from "../data/site-settings.json" with { type: "json" };

// Flavours, ingredients and nutrition live in data/flavours.json so they can be edited without touching the UI.
export const BASE_INGREDIENTS = flavourData.base;
export const FLAVOURS = flavourData.flavours;
export const INGREDIENT_NOTES = flavourData.ingredientNotes;
export const NUTRITION = { status: flavourData.nutritionStatus, chewWeightG: flavourData.chewWeightG, labBatch: flavourData.labBatch, labDate: flavourData.labDate };

// Values the owner fills in later (data/site-settings.json). Every line that needs one stays hidden while it is empty.
export const SETTINGS = settingsData;

// Full ingredient list for the "What's in it" section, with the longer line for each and any optional extras from settings.
export function ingredientDetail(f) {
  const s = SETTINGS;
  const names = [...BASE_INGREDIENTS.slice(0, 2), ...(f.adds ? [f.adds] : []), BASE_INGREDIENTS[2], ...(s.collagenInRecipe ? ["Collagen peptides"] : [])];
  return names.map((name) => {
    let line = flavourData.ingredientDetail[name];
    if (name === "Bone broth" && s.brothBones) line += ` Made from ${s.brothBones} bones.`;
    if (name === "Peanut butter" && s.peanutButterContents) line += ` ${s.peanutButterContents}`;
    return { name, line };
  });
}

// Every ingredient in one flavour, in label order, with what it does. The flavour's own ingredient comes last.
export function ingredientsOf(f) {
  return [...BASE_INGREDIENTS, ...(f.adds ? [f.adds] : [])].map((name) => ({ name, note: INGREDIENT_NOTES[name], added: name === f.adds }));
}

// Wholesale numbers live in data/wholesale.json. The page (live readout) and the server (Checkout) both price with
// wholesaleQuote, so the number on the page is the number Stripe charges.
export const WHOLESALE = wholesaleData;

// Validates untrusted input; returns null unless chews is a whole number of packs within the allowed range.
export function wholesaleQuote(chews, w = WHOLESALE) {
  const n = Number(chews);
  if (!Number.isInteger(n) || n < w.minChews || n > w.maxChews || n % w.basePackSize) return null;
  const tiers = [...w.tiers].sort((a, b) => a.min - b.min);
  const discount = tiers.filter((t) => n >= t.min).at(-1)?.discount ?? 0;
  const packs = n / w.basePackSize;
  const unitCents = Math.round((w.basePackPriceCents * (1 - discount / 100)) / 100) * 100; // per pack, whole rupees
  return {
    chews: n,
    packs,
    discount,
    unitCents,
    perChewCents: perChew(unitCents, w.basePackSize),
    totalCents: unitCents * packs,
    savingCents: (w.basePackPriceCents - unitCents) * packs,
    next: tiers.find((t) => t.min > n) ?? null,
  };
}

// Amounts in paise (INR minor units); fields keep the old "Cents" names. Monthly is 10% off, rounded down to whole rupees.
// Price points: ₹x,x99 charm endings; 12 chews lands on a round ₹500 a chew as the anchor; 25 drops to ₹380,
// so each step up gives clearly more per rupee and the biggest pack is the obvious deal.
export const PACKS = [
  { size: 6, once: 349900, monthly: 314900 },
  { size: 12, once: 599900, monthly: 539900 },
  { size: 25, once: 949900, monthly: 854900 },
];
export const CURRENCY = "inr";

export const PLANS = ["once", "monthly"];

export function lookupKey(flavour, size, plan) {
  return `bone_appetit_${flavour}_${size}_${plan}`;
}

// Validates untrusted form input; returns null when anything is unknown.
export function findItem(flavour, size, plan) {
  const f = FLAVOURS.find((x) => x.id === flavour);
  const p = PACKS.find((x) => x.size === Number(size));
  if (!f || !p || !PLANS.includes(plan)) return null;
  return { flavour: f, pack: p, plan, amount: p[plan], key: lookupKey(f.id, p.size, plan) };
}

const fmt = (digits) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: digits, minimumFractionDigits: digits });
export function inr(paise) {
  return fmt(paise % 100 ? 2 : 0).format(paise / 100);
}

// Subscription saving against the one-off price, as a whole percent (worked out, never a fixed number).
export function savingPercent(pack) {
  return Math.round(((pack.once - pack.monthly) / pack.once) * 100);
}

// Price per chew, rounded to whole rupees for display.
export function perChew(paise, size) {
  return Math.round(paise / size / 100) * 100;
}

export function itemMetadata(item) {
  return { flavour: item.flavour.id, size: String(item.pack.size), plan: item.plan };
}
