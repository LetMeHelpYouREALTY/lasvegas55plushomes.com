import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { headers } from "next/headers";
import { getDomainConfig } from "@/lib/domain-config";
import { apexHost, canonicalOrigin } from "@/lib/canonical-host";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const rawHost = headerList.get("x-domain") || headerList.get("host") || "";
  const config = getDomainConfig(apexHost(rawHost));
  const baseUrl = canonicalOrigin(rawHost);
  return {
    metadataBase: new URL(baseUrl),
    title: `${config.neighborhood} | Dr. Jan Duffy, REALTOR®`,
    description: config.description,
    keywords: config.keywords,
    alternates: {
      // Self-referencing canonical per page (path set by middleware).
      canonical: headerList.get("x-pathname") || "/",
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
      shortcut: "/favicon.ico",
    },
    openGraph: {
      title: config.heroHeadline,
      description: config.description,
      type: "website",
      url: baseUrl,
      images: [
        {
          url: "/images/dr-jan-duffy.jpg",
          width: 1200,
          height: 1200,
          alt: "Dr. Jan Duffy, REALTOR® — Las Vegas 55+ real estate",
        },
      ],
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={GeistSans.className}>
      <head>
        {/* WidgetTracker */}
        <Script id="widget-tracker" strategy="afterInteractive">{`
          (function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function()
          {(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"),
          (t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i;
          e.parentNode.insertBefore(t,e);})
          (window,"https://widgetbe.com/agent",document,"widgetTracker");
          window.widgetTracker("create","WT-XQHVYQWW");
          window.widgetTracker("send","pageview");
        `}</Script>
      </head>
      <body>
        {children}
        {/* Defines the <realscout-*> custom elements used across the site.
            This used to come from the realscout-global-injector Cloudflare
            Worker, which never runs because the domain is DNS-only to Vercel. */}
        <Script
          id="realscout-web-components"
          type="module"
          src="https://em.realscout.com/widgets/realscout-web-components.umd.js"
          strategy="afterInteractive"
        />
        <Analytics />
      </body>
    </html>
  );
}
