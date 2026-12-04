import { LANDING_HOW, LANDING_STEPS } from "../../lib/landing-copy";

export function LandingHowItWorks() {
  return (
    <section id="como" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:py-20">
        <h2 className="text-2xl font-semibold tracking-tight">{LANDING_HOW.title}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{LANDING_HOW.lede}</p>
        <ol className="mt-8 grid gap-4 sm:grid-cols-3">
          {LANDING_STEPS.map((step) => (
            <li key={step.n} className="rounded-xl border border-border bg-card p-5">
              <span
                className="grid size-9 place-items-center rounded-lg text-sm font-medium"
                style={{
                  background: "color-mix(in oklch, var(--primary) 12%, transparent)",
                  color: "var(--primary)",
                }}
              >
                {step.n}
              </span>
              <h3 className="mt-4 text-sm font-medium">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
