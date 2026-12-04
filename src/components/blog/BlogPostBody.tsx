import type { BlogBlock } from "../../domain/blog";

export function BlogPostBody({ blocks }: { blocks: readonly BlogBlock[] }) {
  return (
    <div className="mt-10 space-y-6">
      {blocks.map((block, index) => (
        <BlogBlockView key={`${block.kind}-${index}`} block={block} />
      ))}
    </div>
  );
}

function BlogBlockView({ block }: { block: BlogBlock }) {
  switch (block.kind) {
    case "heading":
      return (
        <h2 className="pt-4 text-xl font-semibold tracking-tight">{block.text}</h2>
      );
    case "list":
      return (
        <ul className="space-y-2">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-[17px] leading-relaxed">
              <span
                aria-hidden
                className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary/40"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="border-l-2 border-primary pl-5 text-base leading-7 text-muted-foreground">
          {block.text}
        </blockquote>
      );
    case "callout":
      return (
        <aside className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm font-semibold">{block.title}</p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            {block.text}
          </p>
        </aside>
      );
    default:
      return <p className="text-[17px] leading-relaxed">{block.text}</p>;
  }
}
