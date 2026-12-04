import { Link } from "@tanstack/react-router";

import { LANDING_CTA } from "../../lib/landing-copy";
import { landingPrimaryLabel, landingPrimaryTo } from "../../lib/landing-session";

export function LandingCta({ signedIn }: { signedIn: boolean }) {
  return (
    <section>
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 py-20 sm:flex-row sm:items-center sm:px-8 sm:py-24">
        <h2 className="landing-display max-w-lg text-3xl font-medium sm:text-4xl">
          {LANDING_CTA.title}
        </h2>
        <Link to={landingPrimaryTo(signedIn)} className="landing-btn h-12 px-5">
          {landingPrimaryLabel(signedIn, "cta")}
        </Link>
      </div>
    </section>
  );
}
