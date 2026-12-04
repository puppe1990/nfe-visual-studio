import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

const srcRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

function readSrc(relativeFromSrc: string): string {
  return readFileSync(join(srcRoot, relativeFromSrc), "utf8");
}

describe("landing shell", () => {
  it("uses the panel background instead of the paper landing class", () => {
    const frame = readSrc("components/landing/LandingPageFrame.tsx");
    const home = readSrc("routes/index.tsx");
    expect(frame).toMatch(/bg-background/);
    expect(home).toMatch(/LandingPageFrame/);
    expect(home).not.toMatch(/className="landing /);
    expect(home).not.toMatch(/landing-grain/);
    expect(home).not.toMatch(/fonts\.googleapis\.com/);
    expect(home).not.toMatch(/Fraunces/);
  });

  it("shows the painel as the hero visual", () => {
    const preview = readSrc("components/landing/LandingAppPreview.tsx");
    expect(preview).toMatch(/Painel de emissão/);
    expect(preview).toMatch(/Emitir NFS-e/);
    expect(preview).toMatch(/NFS-e/);
    expect(preview).toMatch(/LANDING_RPS/);
    expect(preview).not.toMatch(/Recibo provisório/);
    expect(preview).not.toMatch(/landing-display/);
  });

  it("keeps primary CTAs on system blue", () => {
    const hero = readSrc("components/landing/LandingHero.tsx");
    const cta = readSrc("components/landing/LandingCta.tsx");
    expect(hero).toMatch(/bg-primary/);
    expect(cta).toMatch(/bg-primary/);
    expect(hero).not.toMatch(/landing-btn/);
    expect(cta).not.toMatch(/landing-btn/);
  });

  it("puts hero bullets and the painel preview in the hero", () => {
    const hero = readSrc("components/landing/LandingHero.tsx");
    expect(hero).toMatch(/LANDING_HERO\.bullets/);
    expect(hero).toMatch(/LandingAppPreview/);
  });

  it("follows the homepage framework section order", () => {
    const home = readSrc("routes/index.tsx");
    const main = home.slice(home.indexOf("<main"));
    const order = [
      "LandingHero",
      "LandingProofStrip",
      "LandingCompare",
      "LandingProducts",
      "LandingIntegrations",
      "LandingHowItWorks",
      "LandingFaq",
      "LandingCta",
    ];
    const indexes = order.map((name) => main.indexOf(name));
    expect(indexes.every((index) => index >= 0)).toBe(true);
    expect(indexes).toEqual([...indexes].sort((left, right) => left - right));
  });

  it("renders compare, capabilities and official integrations on panel cards", () => {
    const compare = readSrc("components/landing/LandingCompare.tsx");
    const products = readSrc("components/landing/LandingProducts.tsx");
    const integrations = readSrc("components/landing/LandingIntegrations.tsx");
    expect(compare).toMatch(/LANDING_COMPARE/);
    expect(compare).toMatch(/id="comparar"/);
    expect(compare).toMatch(/border-border bg-card/);
    expect(products).toMatch(/LANDING_CAPABILITIES/);
    expect(products).toMatch(/LANDING_PRODUCTS_HEADING/);
    expect(integrations).toMatch(/LANDING_INTEGRATIONS/);
    expect(integrations).toMatch(/id="integracoes"/);
    expect(integrations).toMatch(/border-border bg-card/);
    expect(compare).not.toMatch(/landing-btn|Fraunces/);
    expect(integrations).not.toMatch(/landing-btn|Fraunces/);
  });
});

describe("public blog chrome", () => {
  it.each(["routes/blog/index.tsx", "routes/blog/$slug.tsx"])(
    "%s drops paper tokens and Google Fonts",
    (relativeFromSrc) => {
      const src = readSrc(relativeFromSrc);
      expect(src).toMatch(/LandingPageFrame/);
      expect(src).not.toMatch(/className="landing /);
      expect(src).not.toMatch(/landing-grain|landing-btn|landing-display/);
      expect(src).not.toMatch(/fonts\.googleapis\.com/);
    },
  );

  it("article page uses a full-bleed photographic header and per-post og:image", () => {
    const src = readSrc("routes/blog/$slug.tsx");
    expect(src).toMatch(/blogCoverPath/);
    expect(src).toMatch(/h-52/);
    expect(src).toMatch(/object-cover/);
    expect(src).toMatch(/md:h-80/);
    expect(src).not.toMatch(/twitter:image", content: OG_IMAGE_URL/);
    expect(src).not.toMatch(/og:image", content: OG_IMAGE_URL/);
    expect(src).toMatch(/image\/jpeg/);
    expect(src).toMatch(/og:image:secure_url/);
    expect(src).toMatch(/relatedBlogPosts/);
    expect(src).toMatch(/Continue nos guias/);
  });

  it("blog index features a cover then a thumbnail grid", () => {
    const index = readSrc("routes/blog/index.tsx");
    const card = readSrc("components/blog/BlogCard.tsx");
    expect(index).toMatch(/blogCoverPath/);
    expect(index).toMatch(/Comece por aqui/);
    expect(index).toMatch(/splitFeaturedBlogPost/);
    expect(card).toMatch(/blogCoverThumbPath/);
    expect(card).toMatch(/object-cover/);
    expect(card).toMatch(/aspect-\[16\/9\]/);
  });
});
