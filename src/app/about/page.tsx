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

const page = pagesData["about"];

export const metadata: Metadata = {
  title: {
    absolute:
      page?.title ||
      "Financial Consultant in India | SKS INFI Financial Consultancy"
  },
  description:
    page?.metaDescription ||
    "SKS INFI is a trusted Financial Consultancy Firm in Rajasthan & Gujarat and a leading Financial Service Provider in India for complete Financial Solutions in India.",
  keywords: [
    "Financial Consultant in India",
    "Financial Service Provider in India",
    "Financial Consultancy Firm in Rajasthan",
    "Financial Solutions in India",
    "Financial Advisory Rajasthan and Gujarat",
    "SKS INFI"
  ],
  alternates: {
    canonical: "https://www.sksinfi.com/about"
  },
  openGraph: {
    title:
      page?.ogTitle ||
      page?.title ||
      "Financial Consultant in India | SKS INFI Financial Consultancy",
    description:
      page?.ogDescription ||
      page?.metaDescription ||
      "SKS INFI is a trusted Financial Consultancy Firm in Rajasthan & Gujarat and a leading Financial Service Provider in India for complete Financial Solutions in India.",
    url: "https://www.sksinfi.com/about",
    siteName: "SKS INFI",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.sksinfi.com/img/aboutus.png",
        alt: "SKS INFI — Financial Consultancy Firm in Rajasthan & Financial Consultant in India"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title:
      page?.twitterTitle ||
      page?.title ||
      "Financial Consultant in India | SKS INFI Financial Consultancy",
    description:
      page?.twitterDescription ||
      page?.metaDescription ||
      "SKS INFI is a trusted Financial Consultancy Firm in Rajasthan & Gujarat and a leading Financial Service Provider in India for complete Financial Solutions in India.",
    images: ["https://www.sksinfi.com/img/aboutus.png"]
  }
};

export default function AboutPage() {
  return <LegacyPageRenderer slug="about" initialData={page} />;
}
