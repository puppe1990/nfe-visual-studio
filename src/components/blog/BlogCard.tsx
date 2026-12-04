import { Link } from "@tanstack/react-router";

import { blogCoverThumbPath, estimateReadingMinutes } from "../../domain/blog";
import type { BlogPost } from "../../domain/blog";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: post.slug }}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/60"
    >
      <span className="relative isolate block aspect-[16/9] overflow-hidden">
        <img
          src={blogCoverThumbPath(post.slug)}
          alt=""
          width={600}
          height={315}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </span>
      <span className="flex flex-col gap-1 p-4 md:p-5">
        <span className="line-clamp-2 font-semibold tracking-tight">{post.title}</span>
        <span className="text-xs text-muted-foreground">
          {estimateReadingMinutes(post.blocks)} min
        </span>
      </span>
    </Link>
  );
}
