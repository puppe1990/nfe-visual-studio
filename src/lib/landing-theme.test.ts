import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { APP_THEME_COLOR, LANDING_THEME_COLOR, themeColorForPath } from "./landing-theme";

const srcRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

function readSrc(relativeFromSrc: string): string {
  return readFileSync(join(srcRoot, relativeFromSrc), "utf8");
}

describe("themeColorForPath", () => {
  it("keeps the authenticated shell on the system blue", () => {
    expect(APP_THEME_COLOR).toBe("#005589");
    expect(themeColorForPath("/painel")).toBe(APP_THEME_COLOR);
    expect(themeColorForPath("/nfse")).toBe(APP_THEME_COLOR);
    expect(themeColorForPath("/configuracoes")).toBe(APP_THEME_COLOR);
  });

  it("paints the public LP with the same system blue", () => {
    expect(LANDING_THEME_COLOR).toBe(APP_THEME_COLOR);
    expect(themeColorForPath("/")).toBe(APP_THEME_COLOR);
    expect(themeColorForPath("/login")).toBe(APP_THEME_COLOR);
    expect(themeColorForPath("/cadastro")).toBe(APP_THEME_COLOR);
    expect(themeColorForPath("/blog")).toBe(APP_THEME_COLOR);
    expect(themeColorForPath("/blog/codigo-servico-nfse-sao-paulo")).toBe(APP_THEME_COLOR);
    expect(themeColorForPath("/login/")).toBe(APP_THEME_COLOR);
  });

  it("does not treat the public API as landing chrome", () => {
    expect(themeColorForPath("/api/v1")).toBe(APP_THEME_COLOR);
    expect(themeColorForPath("/sitemap.xml")).toBe(APP_THEME_COLOR);
  });
});

describe("public funnel markup", () => {
  it("landing primary chrome uses system --primary, not ink", () => {
    const css = readSrc("styles.css");
    expect(css).toMatch(/\.landing-btn\s*\{[^}]*background:\s*var\(--primary\)/);
    expect(css).toMatch(/\.landing-btn\s*\{[^}]*color:\s*var\(--primary-foreground\)/);

    const header = readSrc("components/landing/LandingHeader.tsx");
    expect(header).not.toMatch(/\bbg-primary\b/);
  });

  it.each(["routes/login.tsx", "routes/cadastro.tsx"])(
    "%s uses panel primary on the submit button",
    (relativeFromSrc) => {
      const src = readSrc(relativeFromSrc);
      expect(src).toMatch(/\bbg-primary\b/);
      expect(src).not.toMatch(/LandingAuthFrame/);
    },
  );

  it("root theme-color follows the path helper", () => {
    const src = readSrc("routes/__root.tsx");
    expect(src).toMatch(/themeColorForPath/);
  });
});
