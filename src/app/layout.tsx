import "./globals.css";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { FlyerBar } from "@/components/FlyerBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/content/site";

const aileron = localFont({
  src: [
    { path: "../fonts/aileron-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/aileron-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-aileron",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Electronics recycling in ${site.place}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f6f6f5",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={aileron.variable}>
      <body>
        <a className="button skip" href="#main">
          Skip to content
        </a>
        <FlyerBar />
        <div className="site">
          <SiteHeader />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
