import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/ncd",
        destination: "/ncd-and-fixed-deposit",
        permanent: true,
      },
      {
        source: "/ncd.php",
        destination: "/ncd-and-fixed-deposit",
        permanent: true,
      },
      {
        source: "/fixed-deposit",
        destination: "/ncd-and-fixed-deposit",
        permanent: true,
      },
      {
        source: "/fixed-deposit.php",
        destination: "/ncd-and-fixed-deposit",
        permanent: true,
      },
      {
        source: "/fixed_deposit",
        destination: "/ncd-and-fixed-deposit",
        permanent: true,
      },
      {
        source: "/ncd-fixed-deposit",
        destination: "/ncd-and-fixed-deposit",
        permanent: true,
      },
      {
        source: "/sitemap",
        destination: "/sitemap.html",
        statusCode: 301,
      },
      {
        source: "/sitemap.html.php",
        destination: "/sitemap.html",
        statusCode: 301,
      },
      {
        source: "/sitemap.html/.php",
        destination: "/sitemap.html",
        statusCode: 301,
      },
      {
        source: "/statutory",
        destination: "/statutory-compliances",
        statusCode: 301,
      },
      {
        source: "/statutory-compliance",
        destination: "/statutory-compliances",
        statusCode: 301,
      },
      {
        source: "/insolvency-audit",
        destination: "/insolvency",
        statusCode: 301,
      },
      {
        source: "/insolvencyaudit",
        destination: "/insolvency",
        statusCode: 301,
      },
      {
        source: "/insolvency-auditing",
        destination: "/insolvency",
        statusCode: 301,
      },
      {
        source: "/insolvency-compliances",
        destination: "/insolvency",
        statusCode: 301,
      },
      {
        source: "/insolvency-compliance",
        destination: "/insolvency",
        statusCode: 301,
      },
      {
        source: "/insolvency-audit-compliances",
        destination: "/insolvency",
        statusCode: 301,
      },
      {
        source: "/company-setup",
        destination: "/firm-company-setup",
        statusCode: 301,
      },
      {
        source: "/firm-and-company-setup",
        destination: "/firm-company-setup",
        statusCode: 301,
      },
      {
        source: "/workmen_insurance",
        destination: "/workmen-insurance",
        statusCode: 301,
      },
      {
        source: "/sksinfin",
        destination: "/#why-sks-infi",
        permanent: true,
      },
      {
        source: "/sksinfin.php",
        destination: "/#why-sks-infi",
        permanent: true,
      },
      {
        source: "/index.php",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/index.htm",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/index.html",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/loan.php",
        destination: "/loan",
        statusCode: 301,
      },
      {
        source: "/commercial_vehicle.php",
        destination: "/commercial-vehicle",
        statusCode: 301,
      },
      {
        source: "/about.php",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/contact.php",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/calculate_sip.php",
        destination: "/calculate_sip",
        permanent: true,
      },
      {
        source: "/partner-with-us.php",
        destination: "/partner-with-us",
        permanent: true,
      },
      {
        source: "/partner_with_us.php",
        destination: "/partner-with-us",
        permanent: true,
      },
      {
        source: "/enquirynow",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/enquirynow.php",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/apply-now",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/apply-now.php",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/admin/:path*.php",
        destination: "/admin",
        permanent: true,
      },
      {
        source: "/:slug.php",
        destination: "/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
