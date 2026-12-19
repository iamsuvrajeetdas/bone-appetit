// The visitor's two-letter country from Vercel's edge (null locally). Lets the static home page pick India wording.
export function GET(req) {
  return Response.json({ country: req.headers.get("x-vercel-ip-country") || null }, { headers: { "cache-control": "private, no-store" } });
}
