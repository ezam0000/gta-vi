import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Inter } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Ga4 } from "@/components/ga4";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteUrl } from "@/lib/site";
import "./globals.css";

config.autoAddCss = false;

const display = Big_Shoulders({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-display-face",
  adjustFontFallback: false,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Countdown",
    template: "%s",
  },
  description:
    "A fan site about Grand Theft Auto VI. Dates, editions, trailers, and official news for the November 19, 2026 launch.",
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#111117",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${inter.variable}`}>
      <body>
        <Ga4 />
        <div className="site-shell">
          <SiteHeader />
          <main className="site-main">
            <Breadcrumbs />
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
