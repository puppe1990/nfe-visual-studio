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

  it("paints public LP surfaces with paper, not the panel primary", () => {
    expect(LANDING_THEME_COLOR).toBe("#f6f2e7");
    expect(LANDING_THEME_COLOR).not.toBe(APP_THEME_COLOR);
    expect(themeColorForPath("/")).toBe(LANDING_THEME_COLOR);
    expect(themeColorForPath("/login")).toBe(LANDING_THEME_COLOR);
    expect(themeColorForPath("/cadastro")).toBe(LANDING_THEME_COLOR);
    expect(themeColorForPath("/blog")).toBe(LANDING_THEME_COLOR);
    expect(themeColorForPath("/blog/codigo-servico-nfse-sao-paulo")).toBe(LANDING_THEME_COLOR);
    expect(themeColorForPath("/login/")).toBe(LANDING_THEME_COLOR);
  });

  it("does not treat the public API as landing chrome", () => {
    expect(themeColorForPath("/api/v1")).toBe(APP_THEME_COLOR);
    expect(themeColorForPath("/sitemap.xml")).toBe(APP_THEME_COLOR);
  });
});

describe("public funnel markup", () => {
  it.each(["routes/login.tsx", "routes/cadastro.tsx"])(
    "%s does not use panel primary classes",
    (relativeFromSrc) => {
      const src = readSrc(relativeFromSrc);
      expect(src).not.toMatch(/\bbg-primary\b/);
      expect(src).not.toMatch(/\btext-primary\b/);
      expect(src).toMatch(/LandingAuthFrame/);
    },
  );

  it("auth frame sits on landing paper", () => {
    const src = readSrc("components/landing/LandingAuthFrame.tsx");
    expect(src).toMatch(/className="landing /);
    expect(src).not.toMatch(/\bbg-primary\b/);
    expect(src).not.toMatch(/\btext-primary\b/);
  });

  it("root theme-color follows the path instead of hardcoding panel blue", () => {
    const src = readSrc("routes/__root.tsx");
    expect(src).toMatch(/themeColorForPath/);
    expect(src).not.toMatch(/name: "theme-color", content: "#005589"/);
  });
});
