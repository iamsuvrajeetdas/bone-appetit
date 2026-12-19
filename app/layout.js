import "./globals.css";
import Tracking from "./Tracking";

export const SITE_URL = "https://bone-appetit-neon.vercel.app";
const DESCRIPTION = "Bone broth chews for dogs, made in India. Bone broth, pork gelatin and sea salt, plus what each flavour adds.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { template: "%s | Bone Appétit", default: "Bone Appétit | Bone broth chews for dogs" },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Bone Appétit",
    title: "Bone Appétit | Bone broth chews for dogs",
    description: DESCRIPTION,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "A Bone Appétit chew tossed to a dog" }],
  },
  twitter: { card: "summary_large_image", title: "Bone Appétit | Bone broth chews for dogs", description: DESCRIPTION, images: ["/og.jpg"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>{/* intro gate adds a class before hydration */}
      <body>
        {children}
        <Tracking />
      </body>
    </html>
  );
}
