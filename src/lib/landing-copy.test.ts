import { describe, expect, it } from "vitest";

import {
  LANDING_CTA,
  LANDING_FAQ,
  LANDING_HERO,
  LANDING_PRODUCTS,
  LANDING_PROOF,
  LANDING_STEPS,
} from "./landing-copy";

describe("LANDING_HERO", () => {
  it("names NFS-e Paulistana and NF-e 55 without a trailing period", () => {
    expect(LANDING_HERO.title).toMatch(/NFS-e Paulistana/);
    expect(LANDING_HERO.title).toMatch(/Prefeitura/);
    expect(LANDING_HERO.subtitle).toMatch(/NF-e 55/);
    expect(LANDING_HERO.subtitle).toMatch(/SEFAZ/);
    expect(LANDING_HERO.title).not.toMatch(/\.$/);
    expect(LANDING_HERO.subtitle).not.toMatch(/\.$/);
    expect(LANDING_HERO.lede).toMatch(/certificado A1/);
    expect(LANDING_HERO.lede).toMatch(/Focus/);
  });
});

describe("LANDING_FAQ", () => {
  it("is exactly the four spec questions", () => {
    expect(LANDING_FAQ.map((item) => item.q)).toEqual([
      "Preciso de certificado A1?",
      "Emite NFS-e fora de São Paulo?",
      "Vocês passam por Focus ou TecnoSpeed?",
      "Tem mensalidade?",
    ]);
  });
});

describe("LANDING_PROOF", () => {
  it("lists four official facts in sentence case, without quotes", () => {
    expect(LANDING_PROOF).toHaveLength(4);
    expect(LANDING_PROOF.join(" ")).not.toMatch(/[“”"]/);
    expect(LANDING_PROOF).toEqual([
      "NFS-e na Prefeitura de São Paulo",
      "NF-e 55 na SEFAZ da UF",
      "Assinatura com o A1 da empresa",
      "Sem Focus e sem TecnoSpeed",
    ]);
  });
});

describe("LANDING_PRODUCTS", () => {
  it("explains both documents with official nouns", () => {
    expect(LANDING_PRODUCTS.map((item) => item.title)).toEqual([
      "NFS-e Paulistana",
      "NF-e modelo 55",
    ]);
    expect(LANDING_PRODUCTS[0].text).toMatch(/RPS/);
    expect(LANDING_PRODUCTS[0].text).toMatch(/Pref\. SP|Prefeitura/);
    expect(LANDING_PRODUCTS[1].text).toMatch(/XML 4\.00/);
    expect(LANDING_PRODUCTS[1].text).toMatch(/SEFAZ/);
  });
});

describe("LANDING_STEPS", () => {
  it("keeps the three emit steps", () => {
    expect(LANDING_STEPS.map((item) => item.n)).toEqual(["01", "02", "03"]);
    expect(LANDING_STEPS[0].text).toMatch(/CCM/);
    expect(LANDING_STEPS[2].text).toMatch(/NFS-e/);
  });
});

describe("LANDING_CTA", () => {
  it("has a short heading without a trailing period", () => {
    expect(LANDING_CTA.title).toMatch(/NFS-e/);
    expect(LANDING_CTA.title).not.toMatch(/\.$/);
  });
});
