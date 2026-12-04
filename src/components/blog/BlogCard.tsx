import { Link } from "@tanstack/react-router";

import { estimateReadingMinutes, formatBlogDate } from "../../domain/blog";
import type { BlogPost } from "../../domain/blog";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="rounded-xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span>{post.tag}</span>
        <span aria-hidden>·</span>
        <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
        <span aria-hidden>·</span>
        <span>{estimateReadingMinutes(post.blocks)} min</span>
      </div>
      <h2 className="mt-3 text-lg font-semibold tracking-tight">
        <Link to="/blog/$slug" params={{ slug: post.slug }} className="hover:text-primary">
          {post.title}
        </Link>
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{post.description}</p>
      <Link
        to="/blog/$slug"
        params={{ slug: post.slug }}
        className="mt-4 inline-flex text-sm font-medium text-primary hover:underline"
      >
        Ler artigo
      </Link>
    </article>
  );
}
