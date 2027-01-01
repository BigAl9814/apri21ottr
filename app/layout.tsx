import type { Metadata } from "next";
import { Bowlby_One, Caveat, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import EmergencyCTA from "@/components/EmergencyCTA";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import { OG_IMAGE, siteGraph } from "@/lib/schema";

// Self-hosted at build time: no request to Google Fonts and less layout shift.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const bowlby = Bowlby_One({ subsets: ["latin"], weight: "400", variable: "--font-bowlby", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: "600", variable: "--font-caveat", display: "swap" });

const title = "Welland & Niagara Plumber | 24/7 Service | Ottr Plumr";
const description = "Red Seal plumbing and heating services in Welland and across Niagara. Emergency plumbing, drain cleaning, sump pumps and water heaters. Call 289-488-1007.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | Ottr Plumr" },
  description,
  metadataBase: new URL("https://www.plumr.ca"),
  verification: { google: "Iu3AOZz2CkZ7tTJ_50Es7Sa-feUi-zfpi0osdH3gh2s" },
  openGraph: { type: "website", locale: "en_CA", siteName: "Ottr Plumr Plumbing & Heating", title, description, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 } },
};

/** Set NEXT_PUBLIC_GTM_ID in Netlify to switch measurement on. Unset, nothing loads. */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

// Netlify Identity is only needed when someone opens an editor invite or reset link.
const identityLoader = `if(/(invite|recovery|confirmation|email_change)_token=/.test(location.hash)){var s=document.createElement("script");s.src="https://identity.netlify.com/v1/netlify-identity-widget.js";document.head.appendChild(s)}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${inter.variable} ${bowlby.variable} ${caveat.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraph) }} />
        <script dangerouslySetInnerHTML={{ __html: identityLoader }} />
        {GTM_ID && (
          <Script id="gtm" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied"});(function(w,d,s,l,i){w[l].push({"gtm.start":new Date().getTime(),event:"gtm.js"});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id="+i;f.parentNode.insertBefore(j,f)})(window,document,"script","dataLayer","${GTM_ID}");`}
          </Script>
        )}
        <AnalyticsEvents />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-primary-foreground">Skip to content</a>
        <div className="min-h-screen flex flex-col bg-background">
          <Header />
          <main id="main" className="flex-1 pb-20">{children}</main>
          <Footer />
          <EmergencyCTA />
        </div>
      </body>
    </html>
  );
}
