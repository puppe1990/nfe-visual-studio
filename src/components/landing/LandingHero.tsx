import { Link } from "@tanstack/react-router";

import { LANDING_HERO, LANDING_RPS } from "../../lib/landing-copy";
import { landingPrimaryLabel, landingPrimaryTo } from "../../lib/landing-session";

export function LandingHero({ signedIn }: { signedIn: boolean }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pt-16 lg:pb-24">
      <div className="landing-hero-in">
        <p className="mb-4 text-sm text-[var(--landing-mute)]">{LANDING_HERO.kicker}</p>
        <h1 className="landing-display text-4xl leading-[1.08] font-medium sm:text-5xl lg:text-6xl">
          {LANDING_HERO.title}
          <span className="mt-1 block">{LANDING_HERO.subtitle}</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-[var(--landing-mute)]">
          {LANDING_HERO.lede}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link to={landingPrimaryTo(signedIn)} className="landing-btn h-12 px-5">
            {landingPrimaryLabel(signedIn, "hero")}
          </Link>
          {!signedIn && (
            <Link to="/login" className="landing-btn-ghost h-12 px-5">
              Já tenho conta
            </Link>
          )}
        </div>
      </div>

      <div className="landing-sheet landing-hero-in-delay relative overflow-hidden rounded-2xl border border-[var(--landing-rule)] p-6">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-[var(--landing-mute)]">Recibo provisório</p>
            <p className="landing-display mt-2 text-2xl font-medium">
              RPS {LANDING_RPS.series} / {LANDING_RPS.number}
            </p>
          </div>
          <span className="rounded-md border border-[var(--landing-rule)] px-2 py-1 text-xs">
            Autorizada
          </span>
        </div>
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between gap-4 border-b border-dashed border-[var(--landing-rule)] pb-3">
            <dt className="text-[var(--landing-mute)]">Tomador</dt>
            <dd className="text-right font-medium">{LANDING_RPS.customer}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-dashed border-[var(--landing-rule)] pb-3">
            <dt className="text-[var(--landing-mute)]">Serviço</dt>
            <dd className="text-right font-medium">{LANDING_RPS.service}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[var(--landing-mute)]">Valor</dt>
            <dd className="landing-display text-right text-2xl font-medium tabular-nums">
              {LANDING_RPS.amount}
            </dd>
          </div>
        </dl>
        <p className="mt-6 text-xs text-[var(--landing-mute)]">Envio RPS · Pref. São Paulo · A1</p>
      </div>
    </section>
  );
}
