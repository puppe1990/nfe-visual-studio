import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { BlogCover } from "../../components/blog/BlogCover";
import { BlogPostBody } from "../../components/blog/BlogPostBody";
import { JsonLd } from "../../components/blog/JsonLd";
import { LandingFooter } from "../../components/landing/LandingFooter";
import { LandingHeader } from "../../components/landing/LandingHeader";
import { LandingPageFrame } from "../../components/landing/LandingPageFrame";
import {
  blogCoverPath,
  blogPath,
  estimateReadingMinutes,
  formatBlogDate,
  getBlogPost,
  listBlogPosts,
  relatedBlogPosts,
} from "../../domain/blog";
import { buildBlogPostingJsonLd, buildBreadcrumbListJsonLd } from "../../domain/blog-jsonld";
import { absoluteUrl } from "../../domain/blog-sitemap";
import { landingPrimaryLabel, landingPrimaryTo } from "../../lib/landing-session";
import { SITE_URL } from "../../lib/site";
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
    const cover = absoluteUrl(SITE_URL, blogCoverPath(post.slug));
    return {
      meta: [
        { title: `${post.title} — NFeFácil` },
        { name: "description", content: post.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.description },
        { property: "og:image", content: cover },
        { property: "og:image:secure_url", content: cover },
        { property: "og:image:type", content: "image/jpeg" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: post.title },
        { property: "article:published_time", content: post.publishedAt },
        { property: "article:tag", content: post.tag },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: post.title },
        { name: "twitter:description", content: post.description },
        { name: "twitter:image", content: cover },
        { name: "twitter:image:alt", content: post.title },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { post, signedIn } = Route.useLoaderData();
  const related = relatedBlogPosts(listBlogPosts(), post.slug);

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
      <header className="w-full bg-background">
        <div className="relative isolate h-52 w-full overflow-hidden sm:h-64 md:h-80">
          <BlogCover
            slug={post.slug}
            size="hero"
            priority
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 pt-8 pb-8 sm:px-8">
          <nav
            className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-widest text-muted-foreground uppercase"
            aria-label="Você está em"
          >
            <Link to="/blog" className="text-primary hover:text-primary/80">
              Blog
            </Link>
            <span aria-hidden>/</span>
            <span>{post.tag}</span>
          </nav>
          <h1 className="max-w-4xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl">
            {post.title}
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">{post.description}</p>
          <p className="text-xs text-muted-foreground">
            {estimateReadingMinutes(post.blocks)} min de leitura
            <span className="mx-2 text-border" aria-hidden>
              ·
            </span>
            <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
          </p>
        </div>
      </header>
      <main className="mx-auto max-w-2xl px-6 py-12 sm:px-8">
        <BlogPostBody blocks={post.blocks} />
        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6">
          <p className="text-sm font-semibold">Emita a NFS-e direto na Prefeitura</p>
          <Link
            to={landingPrimaryTo(signedIn)}
            className="inline-flex h-10 w-fit items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm"
          >
            {landingPrimaryLabel(signedIn, "cta")}
          </Link>
        </div>
        {related.length > 0 ? (
          <section className="mt-12 flex flex-col gap-2" aria-label="Continue nos guias">
            <h2 className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              Continue nos guias
            </h2>
            <ul className="flex flex-col">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: item.slug }}
                    className="group flex items-center justify-between gap-4 border-b border-border py-3 transition-colors hover:text-primary"
                  >
                    <span className="text-base leading-6">{item.title}</span>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {estimateReadingMinutes(item.blocks)} min
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>
      <LandingFooter />
    </LandingPageFrame>
  );
}
