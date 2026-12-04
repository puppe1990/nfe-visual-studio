import { LANDING_FAQ, LANDING_FAQ_HEADING } from "../../lib/landing-copy";

export function LandingFaq() {
  return (
    <section id="faq" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:py-20">
        <h2 className="text-2xl font-semibold tracking-tight">{LANDING_FAQ_HEADING}</h2>
        <dl className="mt-8 divide-y divide-border rounded-xl border border-border bg-card">
          {LANDING_FAQ.map((item) => (
            <div key={item.q} className="grid gap-2 px-6 py-5 sm:grid-cols-[1fr_1.2fr] sm:gap-12">
              <dt className="text-sm font-medium">{item.q}</dt>
              <dd className="text-sm leading-6 text-muted-foreground">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
