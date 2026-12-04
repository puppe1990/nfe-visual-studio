import { Link } from "@tanstack/react-router";

import { LANDING_GITHUB } from "../../lib/landing-copy";

export function LandingFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:px-8">
        <span>NFeFácil · emissão direta de NFS-e e NF-e</span>
        <span className="flex flex-wrap items-center gap-6">
          <Link to="/blog" className="hover:text-foreground">
            Blog
          </Link>
          <a href="/sitemap.xml" className="hover:text-foreground">
            Sitemap
          </a>
          <a href={LANDING_GITHUB} className="hover:text-foreground">
            Código no GitHub
          </a>
        </span>
      </div>
    </footer>
  );
}
