import { SITE_DESCRIPTION } from "../lib/site";
import { blogCoverPath, blogPath, postLastModified, type BlogPost } from "./blog";
import { absoluteUrl } from "./blog-sitemap";

export const PUBLISHER_NAME = "NFeFácil";

export type JsonLdObject = Record<string, unknown>;

export type BreadcrumbTrailItem = {
  name: string;
  path: string;
};

export function buildBlogPostingJsonLd(post: BlogPost, siteUrl: string): JsonLdObject {
  const url = absoluteUrl(siteUrl, blogPath(post.slug));
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: postLastModified(post),
    inLanguage: "pt-BR",
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: absoluteUrl(siteUrl, blogCoverPath(post.slug)),
    author: { "@type": "Organization", name: PUBLISHER_NAME },
    publisher: publisher(siteUrl),
    keywords: post.tag,
  };
}

export function buildBreadcrumbListJsonLd(
  trail: readonly BreadcrumbTrailItem[],
  siteUrl: string,
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(siteUrl, item.path),
    })),
  };
}

export function buildBlogIndexJsonLd(posts: readonly BlogPost[], siteUrl: string): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `Blog ${PUBLISHER_NAME}`,
    description:
      "Guias curtos sobre NFS-e paulistana, NF-e 55 e certificado A1 para quem emite sozinho.",
    url: absoluteUrl(siteUrl, "/blog"),
    inLanguage: "pt-BR",
    publisher: publisher(siteUrl),
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.publishedAt,
      url: absoluteUrl(siteUrl, blogPath(post.slug)),
      image: absoluteUrl(siteUrl, blogCoverPath(post.slug)),
    })),
  };
}

export function buildWebSiteJsonLd(siteUrl: string): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: PUBLISHER_NAME,
    url: absoluteUrl(siteUrl, "/"),
    description: SITE_DESCRIPTION,
    inLanguage: "pt-BR",
    publisher: publisher(siteUrl),
  };
}

export function buildSoftwareApplicationJsonLd(siteUrl: string): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: PUBLISHER_NAME,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: absoluteUrl(siteUrl, "/"),
    description: SITE_DESCRIPTION,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BRL",
    },
  };
}

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function publisher(siteUrl: string): JsonLdObject {
  return {
    "@type": "Organization",
    name: PUBLISHER_NAME,
    logo: { "@type": "ImageObject", url: publisherLogo(siteUrl) },
  };
}

function publisherLogo(siteUrl: string): string {
  return absoluteUrl(siteUrl, "/og.png");
}
