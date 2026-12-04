import { LANDING_PROOF } from "../../lib/landing-copy";

export function LandingProofStrip() {
  return (
    <section id="prova" className="border-y border-[var(--landing-rule)]">
      <ul className="mx-auto grid max-w-6xl gap-8 px-6 py-16 sm:grid-cols-4 sm:px-8 sm:py-20">
        {LANDING_PROOF.map((fact) => (
          <li key={fact} className="text-sm leading-6 font-medium text-[var(--landing-ink)]">
            {fact}
          </li>
        ))}
      </ul>
    </section>
  );
}
