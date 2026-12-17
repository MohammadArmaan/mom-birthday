import type { Metadata, Viewport } from "next";
import { Playfair_Display, Great_Vibes, Cormorant_Garamond, Noto_Nastaliq_Urdu, Noto_Serif_Kannada } from "next/font/google";
import "./globals.css";
import { SITE_DESC, SITE_TITLE, SITE_URL } from "@/lib/site";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", style: ["normal", "italic"] });
const script = Great_Vibes({ subsets: ["latin"], variable: "--font-script", weight: "400" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-cormorant", weight: ["400", "500", "600"], style: ["normal", "italic"] });
const urdu = Noto_Nastaliq_Urdu({ subsets: ["arabic"], variable: "--font-urdu", display: "swap", preload: false });
const kannada = Noto_Serif_Kannada({ subsets: ["kannada"], variable: "--font-kannada", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: "%s | Happy Birthday Mummy" },
  description: SITE_DESC,
  applicationName: "Happy Birthday Mummy",
  keywords: ["happy birthday mummy", "birthday wishes for mother", "Salma Begum", "امی سالگرہ مبارک", "ಅಮ್ಮನಿಗೆ ಜನ್ಮದಿನದ ಶುಭಾಶಯಗಳು", "birthday card for mom"],
  authors: [{ name: "Mohammad Armaan" }],
  creator: "Mohammad Armaan",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Happy Birthday Mummy", title: SITE_TITLE, description: SITE_DESC, locale: "en_IN", alternateLocale: ["ur_IN", "kn_IN"] },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESC },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#26091a", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org", "@type": "WebPage", name: SITE_TITLE, description: SITE_DESC, url: SITE_URL,
  inLanguage: ["en", "ur", "kn"], author: { "@type": "Person", name: "Mohammad Armaan" }, about: { "@type": "Person", name: "Salma Begum" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${script.variable} ${cormorant.variable} ${urdu.variable} ${kannada.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
