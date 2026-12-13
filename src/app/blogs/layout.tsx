import type { Metadata } from "next";

const BLOGS_TITLE = "Financial Blogs in India: Loans & Investments | SKS INFI";
const BLOGS_DESC =
  "Explore financial blogs in India by SKS INFI covering loans, mutual funds, SIPs, insurance, taxation, real estate and financial planning for informed decisions.";

export const metadata: Metadata = {
  title: {
    absolute: BLOGS_TITLE,
  },
  description: BLOGS_DESC,
  keywords: [
    "Financial Blogs Jaipur",
    "Loan Guide Jaipur",
    "Mutual Fund SIP Guide",
    "Taxation Tips India",
    "SKS INFI Blogs",
    "Financial Planning Articles",
  ],
  authors: [{ name: "SKS INFI" }],
  creator: "SKS INFI",
  publisher: "SKS INFI",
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
  alternates: {
    canonical: "https://www.sksinfi.com/blogs",
  },
  openGraph: {
    title: BLOGS_TITLE,
    description: BLOGS_DESC,
    url: "https://www.sksinfi.com/blogs",
    siteName: "SKS INFI",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.sksinfi.com/img/aboutus.png",
        alt: "SKS INFI Financial Insights Hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@infi_sks",
    title: BLOGS_TITLE,
    description: BLOGS_DESC,
    images: [
      {
        url: "https://www.sksinfi.com/img/aboutus.png",
        alt: "SKS INFI Financial Insights Hub",
      },
    ],
  },
};

export default function BlogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
