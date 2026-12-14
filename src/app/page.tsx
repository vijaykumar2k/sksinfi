import React from "react";
import type { Metadata } from "next";
import LegacyPageRenderer from "@/components/LegacyPageRenderer";
import pagesDataRaw from "@/data/pagesContent.json";

const pagesData = pagesDataRaw as Record<
  string,
  {
    slug: string;
    file: string;
    title: string;
    metaDescription: string;
    keywords?: string;
    canonical?: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
    twitterTitle?: string;
    twitterDescription?: string;
    twitterImage?: string;
    html: string;
    jsonLd?: string[];
  }
>;

export const metadata: Metadata = {
  title: {
    absolute: "Financial Services in India | SKS INFI Financial Consultancy"
  },
  description:
    "SKS INFI offers Financial Consultancy in Rajasthan, covering loans, MSME funding, investments, insurance, taxation, real estate and financial services for NRIs.",
  keywords: [
    "Financial Services in India",
    "SKS INFI Financial Consultancy",
    "Financial Consultancy in Rajasthan",
    "Financial Consultant in Jaipur",
    "Financial Advisor in Jaipur",
    "Home Loan Jaipur",
    "Business Loan Jaipur",
    "Mutual Fund SIP Advisor Jaipur",
    "SKS INFI"
  ],
  alternates: {
    canonical: "https://www.sksinfi.com/"
  },
  openGraph: {
    title: "Financial Services in India | SKS INFI Financial Consultancy",
    description:
      "SKS INFI offers Financial Consultancy in Rajasthan, covering loans, MSME funding, investments, insurance, taxation, real estate and financial services for NRIs.",
    url: "https://www.sksinfi.com/",
    siteName: "SKS INFI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.sksinfi.com/img/aboutus.png",
        width: 1200,
        height: 630,
        alt: "SKS INFI Financial Consultancy"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Financial Services in India | SKS INFI Financial Consultancy",
    description:
      "SKS INFI offers Financial Consultancy in Rajasthan, covering loans, MSME funding, investments, insurance, taxation, real estate and financial services for NRIs.",
    images: ["https://www.sksinfi.com/img/aboutus.png"]
  }
};

export default function HomePage() {
  const page = pagesData["index"];
  return <LegacyPageRenderer slug="index" initialData={page} />;
}
