import { LANDING_FAQ } from "../../lib/landing-copy";

export function LandingFaq() {
  return (
    <section id="faq" className="border-b border-[var(--landing-rule)]">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <h2 className="landing-display text-3xl font-medium sm:text-4xl">
          Perguntas de quem já emite
        </h2>
        <dl className="mt-12 divide-y divide-[var(--landing-rule)] border-y border-[var(--landing-rule)]">
          {LANDING_FAQ.map((item) => (
            <div key={item.q} className="grid gap-3 py-8 sm:grid-cols-[1fr_1.2fr] sm:gap-12">
              <dt className="font-medium">{item.q}</dt>
              <dd className="text-[15px] leading-7 text-[var(--landing-mute)]">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
