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
});
