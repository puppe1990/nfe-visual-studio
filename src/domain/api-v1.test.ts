import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { migrate } from "../db/client";
import { createFileDbClient as createDbClient } from "../db/file-client";
import type { LibsqlClient } from "../db/client";
import { handleApiV1 } from "./api-v1";
import { mintApiToken } from "./api-tokens";
import { registerTenant } from "./auth";
import { updateCompany } from "./companies";
import { createCustomer } from "./customers";
import { createProduct } from "./products";

const VALID_CNPJ = "04252011000110";
const VALID_CPF = "52998224725";

describe("handleApiV1", () => {
  let client: LibsqlClient;
  let dbDir: string;
  let token: string;
  let companyId: number;
  let customerId: number;
  let productId: number;

  beforeEach(async () => {
    dbDir = mkdtempSync(join(tmpdir(), "api-v1-"));
    client = createDbClient({ url: `file:${join(dbDir, "test.db")}` });
    await migrate(client);

    const created = await registerTenant(client, {
      email: "ana@example.com",
      name: "Ana",
      password: "senha-ana-123",
      companyName: "Ana Serviços",
      document: VALID_CNPJ,
      whatsapp: "11988887777",
    });
    if (!created.ok) throw new Error("tenant");
    companyId = created.data.company.id;
    await updateCompany(client, companyId, {
      street: "Rua Teste",
      number: "100",
      district: "Centro",
      city: "Sao Paulo",
      state: "SP",
      zip: "01001000",
      stateRegistration: "123456789012",
    });
    const minted = await mintApiToken(client, {
      userId: created.data.user.id,
      companyId,
      label: "mcp",
    });
    if (!minted.ok) throw new Error("token");
    token = minted.data.plaintext;

    const customer = await createCustomer(client, companyId, {
      name: "Mercado Bom Preço",
      document: VALID_CPF,
      email: "cliente@example.com",
      phone: "11999999999",
      street: "Rua A",
      number: "10",
      district: "Centro",
      city: "Sao Paulo",
      state: "SP",
      zip: "01001000",
    });
    if (!customer.ok) throw new Error("customer");
    customerId = customer.data.customer.id;

    const product = await createProduct(client, companyId, {
      name: "Consultoria",
      ncm: "99999999",
      priceCents: 150_000,
    });
    if (!product.ok) throw new Error("product");
    productId = product.data.product.id;
  });

  afterEach(() => {
    client.close();
    rmSync(dbDir, { recursive: true, force: true });
  });

  async function callApi(opts: {
    method?: string;
    path: string;
    token?: string | null;
    body?: unknown;
    query?: Record<string, string>;
  }) {
    const url = new URL(opts.path, "http://nfe.test");
    for (const [key, value] of Object.entries(opts.query ?? {})) {
      url.searchParams.set(key, value);
    }
    const headers: Record<string, string> = { Accept: "application/json" };
    if (opts.token) headers.Authorization = `Bearer ${opts.token}`;
    const init: RequestInit = { method: opts.method ?? "GET", headers };
    if (opts.body !== undefined) {
      headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(opts.body);
    }
    const response = await handleApiV1(new Request(url, init), client);
    return { status: response.status, json: (await response.json()) as Record<string, unknown> };
  }

  it("returns 401 when Bearer is missing", async () => {
    const res = await callApi({ path: "/api/v1/me", token: null });
    expect(res.status).toBe(401);
    expect(res.json).toEqual({
      ok: false,
      error: { code: "UNAUTHENTICATED", message: "Token inválido ou ausente" },
    });
  });

  it("returns compact me with sefazEnvironment and without pfx or phone", async () => {
    const res = await callApi({ path: "/api/v1/me", token });
    expect(res.status).toBe(200);
    expect(res.json.ok).toBe(true);
    const data = res.json.data as {
      user: { email: string };
      company: { sefazEnvironment: string; document: string };
      certificate: null;
    };
    expect(data.user.email).toBe("ana@example.com");
    expect(data.company.sefazEnvironment).toBe("homologation");
    expect(data.company.document).toBe(VALID_CNPJ);
    expect(data.certificate).toBeNull();
    const raw = JSON.stringify(res.json);
    expect(raw).not.toMatch(/pfx|password|phone|zip|xmlContent/i);
  });

  it("lists customers without zip email phone", async () => {
    const res = await callApi({ path: "/api/v1/customers", token });
    expect(res.status).toBe(200);
    const data = (res.json as { data: { customers: Record<string, unknown>[] } }).data;
    expect(data.customers[0]?.name).toBe("Mercado Bom Preço");
    expect(data.customers[0]).not.toHaveProperty("zip");
    expect(data.customers[0]).not.toHaveProperty("email");
    expect(data.customers[0]).not.toHaveProperty("phone");
  });

  it("lists products compact", async () => {
    const res = await callApi({ path: "/api/v1/products", token });
    expect(res.status).toBe(200);
    const data = (res.json as { data: { products: { name: string; priceCents: number }[] } })
      .data;
    expect(data.products[0]?.name).toBe("Consultoria");
    expect(data.products[0]?.priceCents).toBe(150_000);
    expect(JSON.stringify(res.json)).not.toMatch(/notes/);
  });

  it("rejects invalid invoice id", async () => {
    const res = await callApi({ path: "/api/v1/invoices/abc", token });
    expect(res.status).toBe(400);
    expect(res.json).toEqual({
      ok: false,
      error: {
        code: "VALIDATION",
        message: "id inválido: abc (esperado inteiro positivo)",
      },
    });
  });

  it("returns nota id não encontrada", async () => {
    const res = await callApi({ path: "/api/v1/invoices/999", token });
    expect(res.status).toBe(404);
    expect(res.json).toEqual({
      ok: false,
      error: { code: "NOT_FOUND", message: "nota 999 não encontrada" },
    });
  });

  it("returns NFS-e id não encontrada", async () => {
    const res = await callApi({ path: "/api/v1/nfse/42", token });
    expect(res.status).toBe(404);
    expect(res.json).toEqual({
      ok: false,
      error: { code: "NOT_FOUND", message: "NFS-e 42 não encontrada" },
    });
  });

  it("creates a draft, lists without xml, transmits with HTTP 200", async () => {
    const created = await callApi({
      method: "POST",
      path: "/api/v1/invoices",
      token,
      body: {
        customerId,
        items: [
          {
            productId,
            description: "Consultoria",
            ncm: "99999999",
            quantity: 1,
            unitPriceCents: 150_000,
          },
        ],
      },
    });
    expect(created.status).toBe(200);
    const invoice = (created.json as { data: { invoice: { id: number; status: string } } }).data
      .invoice;
    expect(invoice.status).toBe("draft");
    expect(JSON.stringify(created.json)).not.toMatch(/xmlContent/);

    const listed = await callApi({ path: "/api/v1/invoices", token });
    expect(listed.status).toBe(200);
    expect(JSON.stringify(listed.json)).not.toMatch(/xmlContent/);

    const tx = await callApi({
      method: "POST",
      path: `/api/v1/invoices/${invoice.id}/transmit`,
      token,
      body: {},
    });
    expect(tx.status).toBe(200);
    expect((tx.json as { ok: boolean }).ok).toBe(true);
    const after = (tx.json as { data: { invoice: { status: string; xmlContent?: string } } })
      .data.invoice;
    expect(["authorized", "rejected"]).toContain(after.status);
    expect(after).not.toHaveProperty("xmlContent");
  });

  it("rejects cancel justification shorter than 15", async () => {
    const created = await callApi({
      method: "POST",
      path: "/api/v1/invoices",
      token,
      body: {
        customerId,
        items: [
          {
            productId,
            description: "Consultoria",
            ncm: "99999999",
            quantity: 1,
            unitPriceCents: 150_000,
          },
        ],
      },
    });
    const id = (created.json as { data: { invoice: { id: number } } }).data.invoice.id;
    const tx = await callApi({
      method: "POST",
      path: `/api/v1/invoices/${id}/transmit`,
      token,
      body: {},
    });
    expect(tx.status).toBe(200);
    const res = await callApi({
      method: "POST",
      path: `/api/v1/invoices/${id}/cancel`,
      token,
      body: { justification: "muito curta" },
    });
    expect(res.status).toBe(400);
    expect((res.json as { error: { message: string } }).error.message).toMatch(
      /Justificativa deve ter ao menos 15 caracteres/,
    );
  });

  it("rejects nfse draft with short discrimination", async () => {
    const res = await callApi({
      method: "POST",
      path: "/api/v1/nfse",
      token,
      body: { customerId, discrimination: "curta", serviceCents: 1000 },
    });
    expect(res.status).toBe(400);
    expect((res.json as { error: { message: string } }).error.message).toMatch(
      /Discriminação do serviço é obrigatória/,
    );
  });

  it("returns 400 before SOAP when transmitting nfse without IM", async () => {
    const created = await callApi({
      method: "POST",
      path: "/api/v1/nfse",
      token,
      body: {
        customerId,
        discrimination: "Consultoria mensal de TI",
        serviceCents: 10_000,
      },
    });
    expect(created.status).toBe(200);
    const id = (created.json as { data: { invoice: { id: number } } }).data.invoice.id;
    const tx = await callApi({
      method: "POST",
      path: `/api/v1/nfse/${id}/transmit`,
      token,
      body: {},
    });
    expect(tx.status).toBe(400);
    expect((tx.json as { error: { message: string } }).error.message).toMatch(
      /inscrição municipal/i,
    );
  });

  it("omits recentInvoices on dashboard", async () => {
    const res = await callApi({ path: "/api/v1/dashboard", token });
    expect(res.status).toBe(200);
    const data = res.json.data as Record<string, unknown>;
    expect(data).toHaveProperty("recentItems");
    expect(data).not.toHaveProperty("recentInvoices");
  });
});
