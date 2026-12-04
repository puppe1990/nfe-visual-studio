import { FileText, Landmark } from "lucide-react";

import { LANDING_INTEGRATIONS } from "../../lib/landing-copy";

const INTEGRATION_ICONS = [Landmark, FileText] as const;

export function LandingIntegrations() {
  return (
    <section id="integracoes" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:py-20">
        <h2 className="text-2xl font-semibold tracking-tight">{LANDING_INTEGRATIONS.title}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{LANDING_INTEGRATIONS.lede}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {LANDING_INTEGRATIONS.items.map((item, index) => {
            const Icon = INTEGRATION_ICONS[index] ?? Landmark;
            return (
              <article key={item.name} className="rounded-xl border border-border bg-card p-6">
                <span
                  className="grid size-10 place-items-center rounded-lg"
                  style={{
                    background: "color-mix(in oklch, var(--primary) 12%, transparent)",
                    color: "var(--primary)",
                  }}
                >
                  <Icon className="size-4" />
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{item.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
