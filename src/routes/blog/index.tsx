import { createFileRoute } from "@tanstack/react-router";

import { BlogCard } from "../../components/blog/BlogCard";
import { JsonLd } from "../../components/blog/JsonLd";
import { LandingFooter } from "../../components/landing/LandingFooter";
import { LandingHeader } from "../../components/landing/LandingHeader";
import { LandingPageFrame } from "../../components/landing/LandingPageFrame";
import { listBlogPosts } from "../../domain/blog";
import { buildBlogIndexJsonLd } from "../../domain/blog-jsonld";
import { absoluteUrl } from "../../domain/blog-sitemap";
import { OG_IMAGE_URL, SITE_URL } from "../../lib/site";
import { readVisitorSignedIn } from "../../lib/visitor-session";

const BLOG_TITLE = "Blog NFeFácil — NFS-e, NF-e e certificado A1";
const BLOG_DESCRIPTION =
  "Guias curtos sobre NFS-e paulistana, NF-e 55 e certificado A1: o que conferir antes de emitir e o que muda ao falar direto com a Prefeitura e a SEFAZ.";
const BLOG_URL = absoluteUrl(SITE_URL, "/blog");

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: BLOG_TITLE },
      { name: "description", content: BLOG_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: BLOG_URL },
      { property: "og:title", content: BLOG_TITLE },
      { property: "og:description", content: BLOG_DESCRIPTION },
      { property: "og:image", content: OG_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: BLOG_TITLE },
      { name: "twitter:description", content: BLOG_DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: BLOG_URL }],
  }),
  loader: async () => ({ signedIn: await readVisitorSignedIn() }),
  component: BlogIndexPage,
});

function BlogIndexPage() {
  const { signedIn } = Route.useLoaderData();
  const posts = listBlogPosts();

  return (
    <LandingPageFrame>
      <JsonLd data={buildBlogIndexJsonLd(listBlogPosts(), SITE_URL)} />
      <LandingHeader signedIn={signedIn} />
      <main className="mx-auto max-w-4xl px-6 py-14 sm:px-8">
        <p className="text-xs tracking-wide text-muted-foreground uppercase">Blog</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Nota fiscal sem mistério
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
          O que a Prefeitura e a SEFAZ exigem, explicado sem jargão de contabilidade. Guias curtos
          para quem emite sozinho.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </main>
      <LandingFooter />
    </LandingPageFrame>
  );
}
