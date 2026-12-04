import { LANDING_COMPARE } from "../../lib/landing-copy";

export function LandingCompare() {
  return (
    <section id="comparar" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:py-20">
        <h2 className="text-2xl font-semibold tracking-tight">{LANDING_COMPARE.title}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{LANDING_COMPARE.lede}</p>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <article className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-sm font-medium text-muted-foreground">{LANDING_COMPARE.problem.heading}</h3>
            <ul className="mt-4 space-y-3">
              {LANDING_COMPARE.problem.items.map((item) => (
                <li key={item} className="text-sm leading-6 text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-sm font-medium text-primary">{LANDING_COMPARE.solution.heading}</h3>
            <ul className="mt-4 space-y-3">
              {LANDING_COMPARE.solution.items.map((item) => (
                <li key={item} className="text-sm leading-6">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
