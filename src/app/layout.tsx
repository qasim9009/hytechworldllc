import "./globals.css";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@/components/Analytics";
import { OnSite } from "@/components/OnSite";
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
    default: `Cash for electronics & recycling in Springfield, VA | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  verification: { google: site.google.searchConsole || undefined },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={aileron.variable}>
      <body>
        <OnSite>
          <a className="button skip" href="#main">
            Skip to content
          </a>
          <SiteHeader />
        </OnSite>
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <OnSite>
          <SiteFooter />
          {process.env.NODE_ENV === "production" && site.google.analytics && (
            <Analytics id={site.google.analytics} />
          )}
        </OnSite>
      </body>
    </html>
  );
}
