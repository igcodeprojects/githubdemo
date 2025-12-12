import { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
  keywords: [
    "JustInvest",
    "SIP",
    "Mutual Funds",
    "Investing",
    "Wealth Management",
    "Financial Planning",
    "Retirement Planning",
    "Tax Optimization",
    "Portfolio Management",
    "Stock Market",
    "Stock Market Investing",
  ],
  authors: [
    {
      name: "JustInvest",
      url: "https://justinvest-web.vercel.app/",
    },
  ],
  creator: "",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    creator: "",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};
