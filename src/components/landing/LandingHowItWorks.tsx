import { LANDING_STEPS } from "../../lib/landing-copy";

export function LandingHowItWorks() {
  return (
    <section id="como" className="border-b border-[var(--landing-rule)]">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <h2 className="landing-display text-3xl font-medium sm:text-4xl">Como você emite</h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-12">
          {LANDING_STEPS.map((step) => (
            <li key={step.n}>
              <p className="landing-display text-sm text-[var(--landing-mute)]">{step.n}</p>
              <h3 className="mt-3 text-lg font-medium">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--landing-mute)]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
