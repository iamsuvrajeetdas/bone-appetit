import Stripe from "stripe";


let client;
export function stripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set (see .env.example)");
  if (key.startsWith("sk_live_")) throw new Error("Refusing a live key: this prototype is test-mode only");
  return (client ??= new Stripe(key));
}

export async function priceId(key) {
  const { data } = await stripe().prices.list({ lookup_keys: [key], active: true, limit: 1 });
  if (!data[0]) throw new Error(`No Stripe price with lookup key ${key}. Run npm run setup:stripe`);
  return data[0].id;
}

// Every country Stripe Checkout can collect a shipping address for (Stripe's own list, minus "ZZ" unknown).
const ALL_COUNTRIES = "AC AD AE AF AG AI AL AM AO AQ AR AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CD CF CG CH CI CK CL CM CN CO CR CV CW CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HN HR HT HU ID IE IL IM IN IO IQ IS IT JE JM JO JP KE KG KH KI KM KN KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MK ML MM MN MO MQ MR MS MT MU MV MW MX MY MZ NA NC NE NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SZ TA TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VN VU WF WS XK YE YT ZA ZM ZW".split(" ");

// SHIP_TO=US,GB limits shipping; unset or ALL ships worldwide.
export function shipCountries() {
  const list = (process.env.SHIP_TO || "ALL").split(",").map((c) => c.trim().toUpperCase()).filter(Boolean);
  return list.includes("ALL") ? ALL_COUNTRIES : list;
}

// Fields every checkout shares (retail, upsell, wholesale): export rules need billing + shipping addresses.
export function baseSession(origin, metadata) {
  return {
    billing_address_collection: "required",
    shipping_address_collection: { allowed_countries: shipCountries() },
    phone_number_collection: { enabled: true }, // international couriers need a phone number
    allow_promotion_codes: true,
    custom_text: { shipping_address: { message: "Made in India, shipped to your door." } },
    metadata,
    success_url: `${origin}/thanks?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/#pricing`,
  };
}


// Shows a readable message in the browser instead of a blank 500 (e.g. missing key, missing prices).
export function withErrors(handler) {
  return async (req) => {
    try {
      return await handler(req);
    } catch (err) {
      // A bad or old order ID posted by the browser is the caller's mistake, not a server fault.
      if (err.statusCode === 404 || err.code === "resource_missing") {
        return new Response("That order couldn't be found. Check the link from your receipt.", { status: 400, headers: { "content-type": "text/plain; charset=utf-8" } });
      }
      console.error(err);
      return new Response(`Checkout isn't ready: ${err.message}`, { status: 500, headers: { "content-type": "text/plain; charset=utf-8" } });
    }
  };
}

// Ad attribution: utm_* fields posted by the pricing form, kept short and only these keys.
export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
export function utmFrom(form) {
  return Object.fromEntries(UTM_KEYS.map((k) => [k, String(form.get(k) || "").slice(0, 100)]).filter(([, v]) => v));
}
