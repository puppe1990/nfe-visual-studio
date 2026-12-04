import { blogCoverPath, blogCoverThumbPath } from "../../domain/blog";

type BlogCoverSize = "hero" | "thumb";

export function BlogCover({
  slug,
  size,
  className,
  priority = false,
}: {
  slug: string;
  size: BlogCoverSize;
  className?: string;
  priority?: boolean;
}) {
  const hero = size === "hero";

  return (
    <img
      src={hero ? blogCoverPath(slug) : blogCoverThumbPath(slug)}
      alt=""
      width={hero ? 1200 : 600}
      height={hero ? 630 : 315}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={className}
    />
  );
}
