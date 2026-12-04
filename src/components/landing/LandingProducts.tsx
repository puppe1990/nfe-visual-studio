import { LANDING_PRODUCTS } from "../../lib/landing-copy";

export function LandingProducts() {
  return (
    <section id="produto" className="border-b border-[var(--landing-rule)]">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:grid-cols-2 sm:gap-16 sm:px-8 sm:py-24">
        {LANDING_PRODUCTS.map((product) => (
          <article key={product.title}>
            <p className="text-sm text-[var(--landing-mute)]">{product.kicker}</p>
            <h2 className="landing-display mt-2 text-3xl font-medium sm:text-4xl">
              {product.title}
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-[var(--landing-mute)]">
              {product.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
