import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";
import localFont from "next/font/local";
import { siteUrl } from "@/data/site";

const hostGrotesk = localFont({
  src: "./fonts/HostGrotesk.woff2",
  weight: "300 800",
  display: "swap",
});

const title = "Vincent Durret, développeur front-end";
const description =
  "Portfolio de Vincent Durret, développeur front-end : sites vitrines, boutiques en ligne et une application Shopify, avec Next.js, Sanity, Shopify et WordPress.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Vincent Durret",
    locale: "fr_FR",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const RootLayout = ({ children }) => {
  return (
    <html lang='fr' className={hostGrotesk.className}>
      <body>
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
};

export default RootLayout;
