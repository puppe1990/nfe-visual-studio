import { FileCheck, FileText, Shield, Unplug } from "lucide-react";

import { LANDING_PROOF } from "../../lib/landing-copy";

const PROOF_ICONS = [FileCheck, FileText, Shield, Unplug] as const;

export function LandingProofStrip() {
  return (
    <section id="prova" className="border-y border-border bg-card/40">
      <ul className="mx-auto grid max-w-6xl gap-4 px-6 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {LANDING_PROOF.map((fact, index) => {
          const Icon = PROOF_ICONS[index] ?? FileCheck;
          return (
            <li key={fact} className="rounded-xl border border-border bg-card p-5">
              <span
                className="grid size-10 place-items-center rounded-lg"
                style={{
                  background: "color-mix(in oklch, var(--primary) 12%, transparent)",
                  color: "var(--primary)",
                }}
              >
                <Icon className="size-4" />
              </span>
              <p className="mt-3 text-sm font-medium">{fact}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
