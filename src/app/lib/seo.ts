import type { Metadata } from "next";
import { coverOf, type Post } from "./posts";
import { contact, siteUrl, socialLinks } from "./site";

export const siteName = "SECORVIX";
export const siteTitle = "SECORVIX | Cybersecurity, Integration & AI";
export const siteDescription =
  "SECORVIX delivers cybersecurity, security integration, managed security, AI-driven cyber intelligence and cyber resilience solutions for modern enterprises.";

const shareImage = { url: "/images/hero-home.webp", width: 1920, height: 1080 };

export type PageSeo = {
  title: string;
  description: string;
  path: string; // with leading and trailing slash, e.g. "/about/"
};

// Canonical and social tags for a page. Next.js does not merge `openGraph` with
// the parent layout: a page that omits it inherits the home page's title and URL.
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  const isHome = path === "/";
  return {
    title: isHome ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName,
      title: isHome ? title : `${title} | ${siteName}`,
      description,
      url: path,
      images: [shareImage],
    },
  };
}

// Structured data (schema.org), rendered by components/JsonLd.tsx.

const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;

const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: siteName,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/icon.svg`,
};

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...organization,
      description: siteDescription,
      email: contact.email,
      ...(contact.phone && { telephone: contact.phone }),
      sameAs: socialLinks.map((link) => link.href),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: siteName,
      url: `${siteUrl}/`,
      publisher: { "@id": organizationId },
    },
  ],
};

function breadcrumbs(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map(({ name, path }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${siteUrl}${path}`,
    })),
  };
}

// Pass `service: true` on pages that describe one service SECORVIX sells.
export function pageJsonLd({ title, description, path }: PageSeo, { service = false } = {}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbs([{ name: title, path }]),
      ...(service
        ? [{ "@type": "Service", name: title, description, url: `${siteUrl}${path}`, provider: organization }]
        : []),
    ],
  };
}

export function postJsonLd(post: Post) {
  const path = `/blog/${post.slug}/`;
  // Posts signed by the team are credited to the company, others to a person.
  const byTeam = post.author.toUpperCase().includes(siteName);
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbs([
        { name: "Blog", path: "/blog/" },
        { name: post.title, path },
      ]),
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.seoDescription || post.summary,
        image: new URL(coverOf(post), siteUrl).href,
        datePublished: post.date,
        dateModified: post.updated || post.date,
        author: byTeam ? { "@type": "Organization", name: post.author, url: `${siteUrl}/about/` } : { "@type": "Person", name: post.author },
        publisher: organization,
        mainEntityOfPage: `${siteUrl}${path}`,
      },
    ],
  };
}
