import { notFound } from "next/navigation";
import { LbNav, LbFoot, lbFonts } from "../../b/Shell";
import { POLICIES } from "@/lib/policies";

export const dynamicParams = false;
export function generateStaticParams() {
  return POLICIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = POLICIES.find((x) => x.slug === slug);
  return p ? { title: p.title, description: `Bone Appétit ${p.title.toLowerCase()} policy.`, alternates: { canonical: `/policy/${p.slug}` } } : {};
}

export default async function Policy({ params }) {
  const { slug } = await params;
  const p = POLICIES.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <div className={`lb ${lbFonts}`}>
      <LbNav />
      <main className="lw lb-policy">
        <h1>{p.title}</h1>
        {p.text ? p.text.split(/\n{2,}/).map((para, i) => <p key={i}>{para}</p>) : <p>Coming soon.</p>}
      </main>
      <LbFoot />
    </div>
  );
}
