import React from "react";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import LegacyPageRenderer from "@/components/LegacyPageRenderer";
import pagesDataRaw from "@/data/pagesContent.json";
import { resolveBlogPost } from "@/lib/blogsResolver";
import { isInsuranceSegmentPath } from "@/lib/insuranceSegments";

interface PageProps {
  params: Promise<{ slug: string }>;
}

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

const RESERVED_APP_ROUTES = new Set([
  "index",
  "about",
  "admin",
  "api",
  "blog",
  "blogs",
  "calculator",
  "careers",
  "contact",
  "msme",
  "partner",
  "partner-with-us",
  "services",
  "sksinfin",
  "sitemap",
  "sitemap.html",
]);

export function generateStaticParams() {
  return Object.keys(pagesData)
    .filter((key) => !RESERVED_APP_ROUTES.has(key.toLowerCase()))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cleanSlug = slug.replace(/\.php$/, "");
  const page =
    pagesData[cleanSlug] ||
    (cleanSlug === "sitemap" || cleanSlug === "sitemap.html"
      ? pagesData["sitemap.html"] || pagesData["sitemap"]
      : undefined);

  if (!page) {
    const blogPost = await resolveBlogPost(cleanSlug);
    if (blogPost) {
      return {
        title: `${blogPost.title} | SKS INFI`,
        description: blogPost.excerpt,
        alternates: {
          canonical: `https://www.sksinfi.com/blogs/${blogPost.slug}`
        }
      };
    }
    return {
      title: "SKS INFI | Financial Consultant in Jaipur",
      description: "SKS INFI provides expert financial planning, investment, loan and insurance services as a trusted Financial Consultant in Jaipur.",
      robots: {
        index: false,
        follow: false
      }
    };
  }

  const isSitemap = cleanSlug === "sitemap" || cleanSlug === "sitemap.html";
  const title = page.title || "SKS INFI | Financial Consultant in Jaipur";
  const description =
    page.metaDescription ||
    "SKS INFI provides expert financial planning, investment, loan and insurance services as a trusted Financial Consultant in Jaipur. Contact us today for guidance.";
  let canonicalUrl = (page.canonical || `https://www.sksinfi.com/${cleanSlug}`).trim();
  if (isSitemap) {
    canonicalUrl = "https://www.sksinfi.com/sitemap.html";
  } else if (canonicalUrl.endsWith(".php")) {
    canonicalUrl = canonicalUrl.replace(/\.php$/, "");
  }
  const ogImg = page.ogImage || "https://www.sksinfi.com/img/aboutus.png";

  const keywordsList = page.keywords
    ? page.keywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean)
    : undefined;

  const isInsurance = isInsuranceSegmentPath(cleanSlug);

  return {
    title: isInsurance ? { absolute: title } : title,
    description,
    keywords: keywordsList,
    ...(isInsurance
      ? {
          authors: [{ name: "IN & INFICARE", url: "https://www.sksinfi.com" }],
          creator: "IN & INFICARE",
          publisher: "IN & INFICARE",
        }
      : {}),
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title: page.ogTitle || title,
      description: page.ogDescription || description,
      url: canonicalUrl,
      siteName: isInsurance ? "IN & INFICARE" : "SKS INFI",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: ogImg,
          alt: title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: page.twitterTitle || title,
      description: page.twitterDescription || description,
      images: [page.twitterImage || ogImg]
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1
      }
    }
  };
}

export default async function DynamicLegacyPage({ params }: PageProps) {
  const { slug } = await params;
  const cleanSlug = slug.replace(/\.php$/, "");
  if (slug.endsWith(".php")) {
    redirect(`/${cleanSlug}`);
  }

  if (cleanSlug === "blog" || cleanSlug === "blogs") {
    redirect("/blogs");
  }
  if (
    cleanSlug === "ncd" ||
    cleanSlug === "fixed-deposit" ||
    cleanSlug === "fixed_deposit" ||
    cleanSlug === "ncd-fixed-deposit"
  ) {
    redirect("/ncd-and-fixed-deposit");
  }
  if (cleanSlug === "msme") {
    redirect("/msme");
  }
  if (cleanSlug === "contact" || cleanSlug === "contactus" || cleanSlug === "contact-us") {
    redirect("/contact");
  }
  if (cleanSlug === "sitemap") {
    redirect("/sitemap.html");
  }
  if (cleanSlug === "sitemap.html") {
    const sitemapPage = pagesData["sitemap.html"] || pagesData["sitemap"];
    if (sitemapPage) {
      return <LegacyPageRenderer slug="sitemap.html" initialData={sitemapPage} />;
    }
  }

  const page = pagesData[cleanSlug];

  if (!page) {
    const blogPost = await resolveBlogPost(cleanSlug);
    if (blogPost) {
      redirect(`/blogs/${blogPost.slug}`);
    }
    notFound();
  }

  return <LegacyPageRenderer slug={cleanSlug} initialData={page} />;
}
