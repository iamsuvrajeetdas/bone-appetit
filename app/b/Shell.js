import Link from "next/link";
import { Young_Serif, Hanken_Grotesk } from "next/font/google";
import "./b.css";
import { SETTINGS } from "@/lib/catalog";
import { POLICIES } from "@/lib/policies";

// Shared look for the home page and /wholesale: fonts, nav and footer.
const serif = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--lb-serif" });
const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--lb-sans" });
export const lbFonts = `${serif.variable} ${sans.variable}`;

const LINKS = [
  ["/#pricing", "Shop"],
  ["/#whats-in-it", "What’s inside"],
  ["/wholesale", "Wholesale"],
  ["/#faq", "FAQ"],
];

export function LbNav() {
  return (
    <nav className="lb-nav" aria-label="Main">
      <Link href="/" className="lb-mark">bone appétit</Link>
      <div className="lb-nav-links">
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href}>{label}</Link>
        ))}
      </div>
      <Link className="lb-pill lb-nav-shop" href="/#pricing">Shop packs</Link>
    </nav>
  );
}

const MORE = [...POLICIES.map((p) => [`/policy/${p.slug}`, p.title]), ["/contact", "Contact"]];

export function LbFoot() {
  return (
    <footer className="lb-foot">
      <p>
        Bone Appétit. Made in India, shipped worldwide.
        {SETTINGS.contactEmail && <> <a href={`mailto:${SETTINGS.contactEmail}`}>{SETTINGS.contactEmail}</a></>}
      </p>
      <nav aria-label="Footer">
        {[...LINKS, ...MORE].map(([href, label]) => (
          <Link key={href} href={href}>{label}</Link>
        ))}
      </nav>
    </footer>
  );
}
