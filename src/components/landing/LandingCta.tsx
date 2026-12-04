import { Link } from "@tanstack/react-router";

import { LANDING_CTA } from "../../lib/landing-copy";
import { landingPrimaryLabel, landingPrimaryTo } from "../../lib/landing-session";

export function LandingCta({ signedIn }: { signedIn: boolean }) {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-lg">
            <h2 className="text-2xl font-semibold tracking-tight">{LANDING_CTA.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{LANDING_CTA.lede}</p>
          </div>
          <Link
            to={landingPrimaryTo(signedIn)}
            className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
          >
            {landingPrimaryLabel(signedIn, "cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}
