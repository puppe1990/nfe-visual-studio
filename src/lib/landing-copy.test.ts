import { describe, expect, it } from "vitest";

import {
  LANDING_CAPABILITIES,
  LANDING_COMPARE,
  LANDING_CTA,
  LANDING_FAQ,
  LANDING_FAQ_HEADING,
  LANDING_HERO,
  LANDING_HOW,
  LANDING_INTEGRATIONS,
  LANDING_PRODUCTS,
  LANDING_PRODUCTS_HEADING,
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

  it("lists three outcome bullets without quotes", () => {
    expect(LANDING_HERO.bullets).toHaveLength(3);
    expect(LANDING_HERO.bullets.join(" ")).toMatch(/A1/);
    expect(LANDING_HERO.bullets.join(" ")).toMatch(/Pref\. SP|Prefeitura/);
    expect(LANDING_HERO.bullets.join(" ")).toMatch(/SEFAZ/);
    expect(LANDING_HERO.bullets.join(" ")).not.toMatch(/[“”"]/);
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
    expect(LANDING_CTA.lede).toMatch(/grátis|gratis/i);
  });
});

describe("LANDING_COMPARE", () => {
  it("puts the third-party token against the company A1", () => {
    expect(LANDING_COMPARE.title).toMatch(/A1|certificado/i);
    expect(LANDING_COMPARE.problem.items.join(" ")).toMatch(/Focus|TecnoSpeed/);
    expect(LANDING_COMPARE.solution.items.join(" ")).toMatch(/A1|PFX/);
    expect(LANDING_COMPARE.solution.items.join(" ")).toMatch(/Pref\. SP|Prefeitura|SEFAZ/);
    expect(LANDING_COMPARE.problem.items).toHaveLength(3);
    expect(LANDING_COMPARE.solution.items).toHaveLength(3);
  });
});

describe("LANDING_PRODUCTS_HEADING", () => {
  it("names both documents", () => {
    expect(LANDING_PRODUCTS_HEADING.title).toMatch(/NFS-e|NF-e/);
    expect(LANDING_PRODUCTS_HEADING.lede).toMatch(/Pref\. SP|Prefeitura/);
    expect(LANDING_PRODUCTS_HEADING.lede).toMatch(/SEFAZ/);
  });
});

describe("LANDING_CAPABILITIES", () => {
  it("lists three real emit capabilities", () => {
    expect(LANDING_CAPABILITIES).toHaveLength(3);
    expect(LANDING_CAPABILITIES.map((item) => item.title).join(" ")).toMatch(/A1/);
    expect(LANDING_CAPABILITIES.map((item) => item.text).join(" ")).toMatch(/histórico|Pref/i);
    expect(LANDING_CAPABILITIES.map((item) => item.text).join(" ")).toMatch(/inutiliz/i);
  });
});

describe("LANDING_INTEGRATIONS", () => {
  it("names only Pref. SP and SEFAZ", () => {
    expect(LANDING_INTEGRATIONS.title).toMatch(/Pref|SEFAZ/i);
    expect(LANDING_INTEGRATIONS.items.map((item) => item.name)).toEqual([
      "Prefeitura de São Paulo",
      "SEFAZ da UF",
    ]);
    expect(LANDING_INTEGRATIONS.items[0].text).toMatch(/NFS-e|Paulistana|Nota do Milhão/);
    expect(LANDING_INTEGRATIONS.items[1].text).toMatch(/NF-e|XML 4\.00/);
    expect(JSON.stringify(LANDING_INTEGRATIONS)).not.toMatch(/Focus|TecnoSpeed|Zapier|HubSpot/);
  });
});

describe("LANDING_HOW", () => {
  it("keeps the three emit steps under a short heading", () => {
    expect(LANDING_HOW.title).toMatch(/emite/i);
    expect(LANDING_HOW.lede).toMatch(/CCM/);
    expect(LANDING_STEPS.map((item) => item.n)).toEqual(["01", "02", "03"]);
  });
});

describe("LANDING_FAQ_HEADING", () => {
  it("keeps the FAQ as questions, not a sales pitch", () => {
    expect(LANDING_FAQ_HEADING).toMatch(/Perguntas/);
  });
});
