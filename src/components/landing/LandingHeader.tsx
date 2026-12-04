import { Link } from "@tanstack/react-router";
import { FileCheck } from "lucide-react";

import { landingPrimaryLabel, landingPrimaryTo } from "../../lib/landing-session";

export function LandingHeader({ signedIn }: { signedIn: boolean }) {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-card/60 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8">
        <Link to="/" hash="topo" className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
            <FileCheck className="size-5" />
          </span>
          <span>
            <span className="block leading-tight font-semibold">NFeFácil</span>
            <span className="block text-xs text-muted-foreground">Emissão de NF-e</span>
          </span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            to="/"
            hash="produto"
            className="hidden h-9 items-center px-2 text-sm text-muted-foreground hover:text-foreground sm:inline-flex"
          >
            Produto
          </Link>
          <Link
            to="/"
            hash="como"
            className="hidden h-9 items-center px-2 text-sm text-muted-foreground hover:text-foreground sm:inline-flex"
          >
            Como funciona
          </Link>
          <Link
            to="/blog"
            className="hidden h-9 items-center px-2 text-sm text-muted-foreground hover:text-foreground md:inline-flex"
          >
            Blog
          </Link>
          <Link
            to="/"
            hash="faq"
            className="hidden h-9 items-center px-2 text-sm text-muted-foreground hover:text-foreground md:inline-flex"
          >
            FAQ
          </Link>
          {signedIn ? (
            <Link
              to={landingPrimaryTo(true)}
              className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm"
            >
              {landingPrimaryLabel(true, "header")}
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden h-9 items-center px-3 text-sm text-muted-foreground hover:text-foreground sm:inline-flex"
              >
                Entrar
              </Link>
              <Link
                to={landingPrimaryTo(false)}
                className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm"
              >
                {landingPrimaryLabel(false, "header")}
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
