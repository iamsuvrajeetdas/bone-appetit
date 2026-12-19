import { SITE_URL } from "./layout";

export default function robots() {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/thanks"] }, sitemap: `${SITE_URL}/sitemap.xml` };
}
