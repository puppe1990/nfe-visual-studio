import { Link } from "@tanstack/react-router";
import { FileCheck } from "lucide-react";

import { landingPrimaryLabel, landingPrimaryTo } from "../../lib/landing-session";

export function LandingHeader({ signedIn }: { signedIn: boolean }) {
  return (
    <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
      <Link to="/" hash="topo" className="flex items-center gap-2">
        <span className="grid size-8 place-items-center rounded-[8px] bg-[var(--landing-ink)] text-[var(--landing-sheet)]">
          <FileCheck className="size-4" strokeWidth={1.5} />
        </span>
        <span>
          <span className="block text-base font-medium leading-tight">NFeFácil</span>
          <span className="block text-xs text-[var(--landing-mute)]">Emissão direta</span>
        </span>
      </Link>
      <nav className="flex items-center gap-1 sm:gap-2">
        <Link
          to="/"
          hash="produto"
          className="hidden h-9 items-center px-2 text-sm text-[var(--landing-mute)] hover:text-[var(--landing-ink)] sm:inline-flex"
        >
          Produto
        </Link>
        <Link
          to="/"
          hash="como"
          className="hidden h-9 items-center px-2 text-sm text-[var(--landing-mute)] hover:text-[var(--landing-ink)] sm:inline-flex"
        >
          Como funciona
        </Link>
        <Link
          to="/blog"
          className="hidden h-9 items-center px-2 text-sm text-[var(--landing-mute)] hover:text-[var(--landing-ink)] md:inline-flex"
        >
          Blog
        </Link>
        <Link
          to="/"
          hash="faq"
          className="hidden h-9 items-center px-2 text-sm text-[var(--landing-mute)] hover:text-[var(--landing-ink)] md:inline-flex"
        >
          FAQ
        </Link>
        {signedIn ? (
          <Link to={landingPrimaryTo(true)} className="landing-btn h-9 px-4">
            {landingPrimaryLabel(true, "header")}
          </Link>
        ) : (
          <>
            <Link
              to="/login"
              className="hidden h-9 items-center px-3 text-sm text-[var(--landing-mute)] hover:text-[var(--landing-ink)] sm:inline-flex"
            >
              Entrar
            </Link>
            <Link
              to={landingPrimaryTo(false)}
              className="inline-flex h-9 items-center px-3 text-sm font-medium text-[var(--landing-ink)]"
            >
              {landingPrimaryLabel(false, "header")}
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
