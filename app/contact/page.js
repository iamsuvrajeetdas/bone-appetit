import { LbNav, LbFoot, lbFonts } from "../b/Shell";
import { SETTINGS } from "@/lib/catalog";

export const metadata = { title: "Contact", description: "How to reach Bone Appétit.", alternates: { canonical: "/contact" } };

export default function Contact() {
  const { contactEmail: email, whatsappNumber: wa } = SETTINGS;
  return (
    <div className={`lb ${lbFonts}`}>
      <LbNav />
      <main className="lw lb-policy">
        <h1>Contact</h1>
        {email && <p>Email: <a href={`mailto:${email}`}>{email}</a></p>}
        {wa && <p>WhatsApp: <a href={`https://wa.me/${wa.replace(/\D/g, "")}`}>Chat with us</a></p>}
        {!email && !wa && <p>Coming soon.</p>}
      </main>
      <LbFoot />
    </div>
  );
}
