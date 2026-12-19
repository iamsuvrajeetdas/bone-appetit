import { SITE_URL } from "./layout";
import { POLICIES } from "@/lib/policies";
import { SETTINGS } from "@/lib/catalog";

export default function sitemap() {
  const paths = ["/", "/wholesale", ...POLICIES.filter((p) => p.text).map((p) => `/policy/${p.slug}`)];
  if (SETTINGS.contactEmail || SETTINGS.whatsappNumber) paths.push("/contact");
  return paths.map((p) => ({ url: `${SITE_URL}${p}` }));
}
