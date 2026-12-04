import { BLOG_POSTS } from "../content/blog";
import type { BlogBlock, BlogPost } from "../content/blog/post-types";

export type { BlogBlock, BlogPost } from "../content/blog/post-types";

const WORDS_PER_MINUTE = 200;

const BLOG_DATE_FORMATTER = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function sortBlogPosts(posts: readonly BlogPost[]): BlogPost[] {
  return [...posts].sort((left, right) => {
    if (left.publishedAt !== right.publishedAt) {
      return right.publishedAt.localeCompare(left.publishedAt);
    }
    return left.slug.localeCompare(right.slug);
  });
}

export function findBlogPost(posts: readonly BlogPost[], slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function listBlogPosts(): BlogPost[] {
  return sortBlogPosts(BLOG_POSTS);
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return findBlogPost(BLOG_POSTS, slug);
}

export function blogPath(slug: string): string {
  return `/blog/${slug}`;
}

export function blogCoverPath(slug: string): string {
  return `/img/blog/${slug}.jpg`;
}

export function blogCoverThumbPath(slug: string): string {
  return `/img/blog/${slug}-sm.jpg`;
}

const FEATURED_SLUG = "como-emitir-nfs-e-sao-paulo";

export function isBlogArticlePath(pathname: string): boolean {
  return /^\/blog\/[a-z0-9]+(?:-[a-z0-9]+)*\/?$/.test(pathname);
}

export function splitFeaturedBlogPost(posts: readonly BlogPost[]): {
  featured: BlogPost | undefined;
  rest: BlogPost[];
} {
  if (posts.length === 0) return { featured: undefined, rest: [] };
  const preferred = posts.find((post) => post.slug === FEATURED_SLUG);
  const featured = preferred ?? posts[0];
  return {
    featured,
    rest: posts.filter((post) => post.slug !== featured.slug),
  };
}

export function relatedBlogPosts(
  posts: readonly BlogPost[],
  slug: string,
  limit = 3,
): BlogPost[] {
  const current = findBlogPost(posts, slug);
  const others = posts.filter((post) => post.slug !== slug);
  if (!current) return others.slice(0, limit);
  const sameTag = others.filter((post) => post.tag === current.tag);
  const otherTag = others.filter((post) => post.tag !== current.tag);
  return [...sameTag, ...otherTag].slice(0, limit);
}

export function postLastModified(post: BlogPost): string {
  return post.updatedAt ?? post.publishedAt;
}

export function formatBlogDate(isoDate: string): string {
  return BLOG_DATE_FORMATTER.format(new Date(`${isoDate}T12:00:00Z`));
}

export function estimateReadingMinutes(blocks: readonly BlogBlock[]): number {
  const words = blocks.reduce((total, block) => total + blockWordCount(block), 0);
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

function blockWordCount(block: BlogBlock): number {
  switch (block.kind) {
    case "list":
      return block.items.reduce((total, item) => total + wordCount(item), 0);
    case "callout":
      return wordCount(block.title) + wordCount(block.text);
    default:
      return wordCount(block.text);
  }
}

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}
