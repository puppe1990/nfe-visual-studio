import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { BlogPostBody } from "../../components/blog/BlogPostBody";
import { JsonLd } from "../../components/blog/JsonLd";
import { LandingFooter } from "../../components/landing/LandingFooter";
import { LandingHeader } from "../../components/landing/LandingHeader";
import { LandingPageFrame } from "../../components/landing/LandingPageFrame";
import { blogPath, estimateReadingMinutes, formatBlogDate, getBlogPost } from "../../domain/blog";
import { buildBlogPostingJsonLd, buildBreadcrumbListJsonLd } from "../../domain/blog-jsonld";
import { absoluteUrl } from "../../domain/blog-sitemap";
import { landingPrimaryLabel, landingPrimaryTo } from "../../lib/landing-session";
import { OG_IMAGE_URL, SITE_URL } from "../../lib/site";
import { readVisitorSignedIn } from "../../lib/visitor-session";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    return { post, signedIn: await readVisitorSignedIn() };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { post } = loaderData;
    const url = absoluteUrl(SITE_URL, blogPath(post.slug));
    return {
      meta: [
        { title: `${post.title} — NFeFácil` },
        { name: "description", content: post.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.description },
        { property: "og:image", content: OG_IMAGE_URL },
        { property: "article:published_time", content: post.publishedAt },
        { property: "article:tag", content: post.tag },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: post.title },
        { name: "twitter:description", content: post.description },
        { name: "twitter:image", content: OG_IMAGE_URL },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { post, signedIn } = Route.useLoaderData();

  return (
    <LandingPageFrame>
      <JsonLd data={buildBlogPostingJsonLd(post, SITE_URL)} />
      <JsonLd
        data={buildBreadcrumbListJsonLd(
          [
            { name: "Início", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: blogPath(post.slug) },
          ],
          SITE_URL,
        )}
      />
      <LandingHeader signedIn={signedIn} />
      <main className="mx-auto max-w-2xl px-6 py-12 sm:px-8">
        <Link to="/blog" className="text-sm text-muted-foreground hover:text-foreground">
          ← Blog
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span>{post.tag}</span>
          <span aria-hidden>·</span>
          <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
          <span aria-hidden>·</span>
          <span>{estimateReadingMinutes(post.blocks)} min de leitura</span>
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{post.title}</h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">{post.description}</p>
        <BlogPostBody blocks={post.blocks} />
        <div className="mt-12 border-t border-border pt-6">
          <Link
            to={landingPrimaryTo(signedIn)}
            className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm"
          >
            {landingPrimaryLabel(signedIn, "cta")}
          </Link>
        </div>
      </main>
      <LandingFooter />
    </LandingPageFrame>
  );
}
