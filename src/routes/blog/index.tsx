import { Link, createFileRoute } from "@tanstack/react-router";

import { BlogCard } from "../../components/blog/BlogCard";
import { JsonLd } from "../../components/blog/JsonLd";
import { LandingFooter } from "../../components/landing/LandingFooter";
import { LandingHeader } from "../../components/landing/LandingHeader";
import { LandingPageFrame } from "../../components/landing/LandingPageFrame";
import {
  blogCoverPath,
  estimateReadingMinutes,
  listBlogPosts,
  splitFeaturedBlogPost,
} from "../../domain/blog";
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
  const { featured, rest } = splitFeaturedBlogPost(listBlogPosts());

  return (
    <LandingPageFrame>
      <JsonLd data={buildBlogIndexJsonLd(listBlogPosts(), SITE_URL)} />
      <LandingHeader signedIn={signedIn} />
      <main className="mx-auto max-w-6xl px-6 py-14 sm:px-8">
        <p className="text-xs font-medium tracking-widest text-primary uppercase">Conteúdo</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Nota fiscal sem mistério
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
          O que a Prefeitura e a SEFAZ exigem, explicado sem jargão de contabilidade. Guias para
          quem emite sozinho.
        </p>
        {featured ? (
          <Link
            to="/blog/$slug"
            params={{ slug: featured.slug }}
            className="group mt-10 flex flex-col overflow-hidden rounded-2xl border border-border bg-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/60"
          >
            <span className="relative isolate block h-52 overflow-hidden sm:h-64 md:h-72">
              <img
                src={blogCoverPath(featured.slug)}
                alt=""
                width={1200}
                height={630}
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </span>
            <span className="flex flex-col gap-2 p-6 md:p-8">
              <span className="text-xs font-medium tracking-widest text-primary uppercase">
                Comece por aqui
              </span>
              <span className="text-2xl font-semibold tracking-tight text-balance">
                {featured.title}
              </span>
              <span className="max-w-2xl text-sm leading-6 text-muted-foreground">
                {featured.description}
              </span>
              <span className="pt-1 text-xs text-primary">
                {estimateReadingMinutes(featured.blocks)} min de leitura
              </span>
            </span>
          </Link>
        ) : null}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {rest.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </main>
      <LandingFooter />
    </LandingPageFrame>
  );
}
