import React from "react";
import type { Metadata } from "next";
import { BLOGS_DATA } from "@/data/blogsData";
import { resolveBlogPost, cleanBlogSlug, getAllCurrentBlogs } from "@/lib/blogsResolver";
import SingleBlogClient from "./SingleBlogClient";

export const dynamic = "force-dynamic";
export const dynamicParams = true;
export const revalidate = 0;

const SITE_URL = "https://www.sksinfi.com";
const FALLBACK_IMAGE = `${SITE_URL}/images/homeloan.avif`;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOGS_DATA.map((post) => ({
    slug: post.slug,
  }));
}

function toAbsoluteImageUrl(src?: string): string {
  if (!src || src.startsWith("data:")) return FALLBACK_IMAGE;
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  return `${SITE_URL}${src.startsWith("/") ? "" : "/"}${src}`;
}

function toIsoDate(dateStr?: string): string {
  if (dateStr) {
    const trimmed = dateStr.trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
      const parsed = new Date(trimmed);
      if (!isNaN(parsed.getTime())) return parsed.toISOString();
    }
    const parsed = new Date(trimmed);
    if (!isNaN(parsed.getTime())) return parsed.toISOString();
  }
  return new Date().toISOString();
}

function countWords(html: string): number {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return text ? text.split(" ").length : 0;
}

function extractContentImages(
  html: string,
  primaryUrl: string,
  fallbackCaption: string
): Array<{ url: string; caption: string }> {
  const seen = new Set<string>([primaryUrl]);
  const images: Array<{ url: string; caption: string }> = [];
  const imgRegex = /<img\b([^>]*)>/gi;
  let match: RegExpExecArray | null;

  while ((match = imgRegex.exec(html)) !== null) {
    const attrs = match[1];
    const srcMatch = attrs.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
    if (!srcMatch) continue;
    const rawSrc = srcMatch[1].trim();
    if (!rawSrc || rawSrc.startsWith("data:")) continue;
    const absUrl = toAbsoluteImageUrl(rawSrc);
    if (seen.has(absUrl)) continue;
    seen.add(absUrl);
    const altMatch = attrs.match(/\balt\s*=\s*["']([^"']*)["']/i);
    images.push({
      url: absUrl,
      caption: (altMatch?.[1] || fallbackCaption).trim() || fallbackCaption,
    });
  }
  return images;
}

function extractFaqItems(content: string): Array<{ question: string; answer: string }> {
  const faqItems: Array<{ question: string; answer: string }> = [];
  try {
    const faqSectionMatch = content.match(
      /<h[23][^>]*>[^<]*(?:Frequently Asked Questions|FAQ|FAQs)[^<]*<\/h[23]>([\s\S]*)/i
    );
    if (!faqSectionMatch) return [];

    const sectionHtml = faqSectionMatch[1];
    const regex = /<h[34][^>]*>([\s\S]*?)<\/h[34]>\s*<p[^>]*>([\s\S]*?)<\/p>/gi;
    let match;
    while ((match = regex.exec(sectionHtml)) !== null) {
      const q = match[1].replace(/<[^>]+>/g, "").trim();
      const a = match[2].replace(/<[^>]+>/g, "").trim();
      if (q && a) {
        faqItems.push({ question: q, answer: a });
      }
    }
  } catch {}
  return faqItems;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const clean = cleanBlogSlug(slug);
  const post = await resolveBlogPost(clean);

  if (!post) {
    return {
      title: "Financial Article | SKS INFI",
      description:
        "Read expert financial planning, loan advisory and investment insights from SKS INFI.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const metaTitle = post.metaTitle?.trim() || `${post.title} | SKS INFI`;
  const metaDescription = post.metaDescription?.trim() || post.excerpt;
  const canonicalUrl = `${SITE_URL}/blogs/${post.slug}`;
  const absoluteImageUrl = toAbsoluteImageUrl(post.coverImage);
  const isoPublished = toIsoDate(post.publishedDate);

  return {
    title: metaTitle,
    description: metaDescription,
    keywords:
      post.tags && post.tags.length > 0
        ? post.tags
        : ["Financial Planning", "Mutual Funds", "SIP", "SKS INFI"],
    authors: [{ name: post.author?.name || "SKS INFI" }],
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
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: canonicalUrl,
      siteName: "SKS INFI",
      locale: "en_IN",
      type: "article",
      publishedTime: isoPublished,
      modifiedTime: isoPublished,
      section: post.category,
      authors: [post.author?.name || "SKS INFI"],
      tags: post.tags,
      images: [
        {
          url: absoluteImageUrl,
          width: 1200,
          height: 630,
          alt: metaTitle,
        },
      ],
    },
    alternates: {
      canonical: canonicalUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [absoluteImageUrl],
    },
  };
}

export default async function SingleBlogPage({ params }: PageProps) {
  const { slug } = await params;
  const clean = cleanBlogSlug(slug);
  const post = await resolveBlogPost(clean);

  // Find related articles (same category or recent)
  const allPosts = await getAllCurrentBlogs();
  const relatedPosts = allPosts.filter((p) => !post || p.slug !== post.slug).slice(0, 3);

  let jsonLd = null;
  if (post) {
    const canonicalUrl = `${SITE_URL}/blogs/${post.slug}`;
    const metaTitle = post.metaTitle?.trim() || post.title;
    const metaDescription = post.metaDescription?.trim() || post.excerpt;
    const absoluteImageUrl = toAbsoluteImageUrl(post.coverImage);
    const isoDate = toIsoDate(post.publishedDate);
    const wordCount = countWords(post.content || "");
    const inlineImages = extractContentImages(post.content || "", absoluteImageUrl, metaTitle);

    const primaryImageId = `${canonicalUrl}#primaryimage`;
    const primaryImageSchema = {
      "@type": "ImageObject",
      "@id": primaryImageId,
      inLanguage: "en-IN",
      url: absoluteImageUrl,
      contentUrl: absoluteImageUrl,
      width: 1200,
      height: 630,
      caption: metaTitle,
      representativeOfPage: true,
    };

    const inlineImageSchemas = inlineImages.map((img, idx) => ({
      "@type": "ImageObject",
      "@id": `${canonicalUrl}#image-${idx + 1}`,
      inLanguage: "en-IN",
      url: img.url,
      contentUrl: img.url,
      caption: img.caption,
    }));

    const breadcrumbId = `${canonicalUrl}#breadcrumb`;
    const webPageId = `${canonicalUrl}#webpage`;

    const webPageSchema = {
      "@type": "WebPage",
      "@id": webPageId,
      url: canonicalUrl,
      name: metaTitle,
      description: metaDescription,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      primaryImageOfPage: { "@id": primaryImageId },
      image: { "@id": primaryImageId },
      thumbnailUrl: absoluteImageUrl,
      datePublished: isoDate,
      dateModified: isoDate,
      breadcrumb: { "@id": breadcrumbId },
    };

    const authorName = post.author?.name?.trim() || "SKS INFI";
    const articleSchema: Record<string, unknown> = {
      "@type": ["Article", "BlogPosting"],
      "@id": `${canonicalUrl}#article`,
      isPartOf: { "@id": webPageId },
      headline: metaTitle,
      name: post.title,
      description: metaDescription,
      image: [
        { "@id": primaryImageId },
        ...inlineImageSchemas.map((s) => ({ "@id": s["@id"] })),
      ],
      thumbnailUrl: absoluteImageUrl,
      datePublished: isoDate,
      dateModified: isoDate,
      wordCount,
      articleSection: post.category,
      inLanguage: "en-IN",
      isAccessibleForFree: true,
      author:
        authorName === "SKS INFI"
          ? {
              "@type": "Organization",
              name: "SKS INFI",
              url: SITE_URL,
            }
          : {
              "@type": "Person",
              name: authorName,
              ...(post.author?.role ? { jobTitle: post.author.role } : {}),
              url: `${SITE_URL}/about`,
            },
      publisher: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "SKS INFI",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/skslogo.png`,
        },
      },
      mainEntityOfPage: { "@id": webPageId },
    };

    if (post.tags && post.tags.length > 0) {
      articleSchema.keywords = post.tags.join(", ");
    }

    const breadcrumbSchema = {
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blogs",
          item: `${SITE_URL}/blogs`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: canonicalUrl,
        },
      ],
    };

    const faqItems = extractFaqItems(post.content);
    const faqSchema =
      faqItems.length > 0
        ? {
            "@type": "FAQPage",
            "@id": `${canonicalUrl}#faq`,
            mainEntity: faqItems.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          }
        : null;

    jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        webPageSchema,
        primaryImageSchema,
        ...inlineImageSchemas,
        articleSchema,
        breadcrumbSchema,
        ...(faqSchema ? [faqSchema] : []),
      ],
    };
  }

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <SingleBlogClient post={post || null} slug={clean} relatedPosts={relatedPosts} />
    </>
  );
}
