import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Caveat, Nunito } from "next/font/google";
import { Providers } from "./providers";
import { ClipDefs } from "@/components/decor/ClipDefs";
import "./globals.css";

// Both fonts ship full Cyrillic + Cyrillic Extended → all Kazakh letters (Ә Ғ Қ Ң Ө Ұ Ү Һ І).
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["600", "700"],
  display: "swap",
});

const title = "Айару балабақшасы | Алматы, Шұғыла";
const description =
  "Алматы қаласы, Шұғыла шағын ауданындағы «Айару» балабақшасы. 2–5 жас аралығындағы балаларға арналған қазақ тіліндегі тәрбие, 5 мезгіл тамақтану және дамыту сабақтары.";

// Optional: set NEXT_PUBLIC_SITE_URL when a real domain is known (used for absolute OG URLs).
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title,
  description,
  applicationName: "Айару балабақшасы",
  keywords: ["балабақша", "Айару", "Алматы", "Шұғыла", "Наурызбай ауданы", "детский сад", "Шугыла"],
  openGraph: {
    type: "website",
    locale: "kk_KZ",
    alternateLocale: ["ru_RU"],
    siteName: "«Айару» балабақшасы",
    title,
    description,
  },
  twitter: { card: "summary", title, description },
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FFFAF0",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="kk" className={`${nunito.variable} ${caveat.variable}`} style={{ colorScheme: "light" }}>
      <body className="min-h-dvh antialiased">
        <ClipDefs />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
