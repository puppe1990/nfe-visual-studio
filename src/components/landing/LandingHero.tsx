import { Link } from "@tanstack/react-router";
import { FileCheck } from "lucide-react";

import { LANDING_HERO } from "../../lib/landing-copy";
import { landingPrimaryLabel, landingPrimaryTo } from "../../lib/landing-session";
import { LandingAppPreview } from "./LandingAppPreview";

export function LandingHero({ signedIn }: { signedIn: boolean }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-10 lg:py-20">
      <div>
        <p className="mb-4 text-sm text-muted-foreground">{LANDING_HERO.kicker}</p>
        <h1 className="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
          {LANDING_HERO.title}
          <span className="mt-1 block">{LANDING_HERO.subtitle}</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">{LANDING_HERO.lede}</p>
        <ul className="mt-6 max-w-xl space-y-2.5">
          {LANDING_HERO.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5 text-sm leading-6">
              <FileCheck className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to={landingPrimaryTo(signedIn)}
            className="inline-flex h-10 items-center whitespace-nowrap rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
          >
            {landingPrimaryLabel(signedIn, "hero")}
          </Link>
          {!signedIn && (
            <Link
              to="/login"
              className="inline-flex h-10 items-center whitespace-nowrap rounded-md border border-border bg-card px-4 text-sm font-medium hover:bg-secondary"
            >
              Já tenho conta
            </Link>
          )}
        </div>
      </div>
      <LandingAppPreview />
    </section>
  );
}
