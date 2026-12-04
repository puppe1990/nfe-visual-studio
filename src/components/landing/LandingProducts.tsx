import { LANDING_PRODUCTS } from "../../lib/landing-copy";

export function LandingProducts() {
  return (
    <section id="produto">
      <div className="mx-auto grid max-w-6xl gap-4 px-6 py-16 sm:grid-cols-2 sm:px-8 lg:py-20">
        {LANDING_PRODUCTS.map((product) => (
          <article key={product.title} className="rounded-xl border border-border bg-card p-6">
            <p className="text-xs tracking-wide text-muted-foreground uppercase">{product.kicker}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">{product.title}</h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">{product.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
