import { LANDING_CAPABILITIES, LANDING_PRODUCTS, LANDING_PRODUCTS_HEADING } from "../../lib/landing-copy";

export function LandingProducts() {
  return (
    <section id="produto" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:py-20">
        <h2 className="text-2xl font-semibold tracking-tight">{LANDING_PRODUCTS_HEADING.title}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{LANDING_PRODUCTS_HEADING.lede}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {LANDING_PRODUCTS.map((product) => (
            <article key={product.title} className="rounded-xl border border-border bg-card p-6">
              <p className="text-xs tracking-wide text-muted-foreground uppercase">{product.kicker}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">{product.title}</h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">{product.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {LANDING_CAPABILITIES.map((capability) => (
            <article key={capability.title} className="rounded-xl border border-border bg-card p-5">
              <p className="text-xs tracking-wide text-muted-foreground uppercase">{capability.kicker}</p>
              <h3 className="mt-2 text-sm font-medium">{capability.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{capability.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
