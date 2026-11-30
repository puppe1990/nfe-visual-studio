import { createHash } from "node:crypto";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { migrate } from "../db/client";
import { createFileDbClient as createDbClient } from "../db/file-client";
import type { LibsqlClient } from "../db/client";
import { registerTenant } from "./auth";
import { createCompany } from "./companies";
import {
  hashApiToken,
  listApiTokens,
  mintApiToken,
  resolveApiToken,
  revokeApiToken,
} from "./api-tokens";

const VALID_CNPJ = "04252011000110";
const OTHER_CNPJ = "11444777000161";

describe("api tokens", () => {
  let client: LibsqlClient;
  let dbDir: string;

  beforeEach(async () => {
    dbDir = mkdtempSync(join(tmpdir(), "api-tokens-"));
    client = createDbClient({ url: `file:${join(dbDir, "test.db")}` });
    await migrate(client);
  });

  afterEach(() => {
    client.close();
    rmSync(dbDir, { recursive: true, force: true });
  });

  async function seedTenant() {
    const created = await registerTenant(client, {
      email: "ana@example.com",
      name: "Ana",
      password: "senha-ana-123",
      companyName: "Ana Serviços",
      document: VALID_CNPJ,
      whatsapp: "11988887777",
    });
    expect(created.ok).toBe(true);
    if (!created.ok) throw new Error("seed tenant");
    return created.data;
  }

  it("rejects empty token before hashing", () => {
    const hashed = hashApiToken("");
    expect(hashed.ok).toBe(false);
    if (hashed.ok) return;
    expect(hashed.error.code).toBe("VALIDATION");
    const emptySha = createHash("sha256").update("", "utf8").digest("hex");
    expect(emptySha).toHaveLength(64);
  });

  it("mints nfe_ plaintext once and lists without token or hash", async () => {
    const { user, company } = await seedTenant();
    const minted = await mintApiToken(client, {
      userId: user.id,
      companyId: company.id,
      label: "mcp",
    });
    expect(minted.ok).toBe(true);
    if (!minted.ok) return;
    expect(minted.data.plaintext.startsWith("nfe_")).toBe(true);
    expect(minted.data.plaintext.length).toBe("nfe_".length + 64);
    expect(minted.data.token.label).toBe("mcp");
    expect(JSON.stringify(minted.data.token)).not.toMatch(/token_hash|plaintext|nfe_/);

    const listed = await listApiTokens(client, user.id, company.id);
    expect(listed.ok).toBe(true);
    if (!listed.ok) return;
    expect(listed.data.tokens).toHaveLength(1);
    expect(listed.data.tokens[0]?.id).toBe(minted.data.token.id);
    expect(JSON.stringify(listed.data.tokens)).not.toMatch(/nfe_|token_hash|plaintext/);
  });

  it("resolves the token to that company, not first membership", async () => {
    const { user, company: first } = await seedTenant();
    const second = await createCompany(client, {
      name: "Outra Ltda",
      document: OTHER_CNPJ,
    });
    expect(second.ok).toBe(true);
    if (!second.ok) return;
    await client.execute({
      sql: `INSERT INTO company_members (company_id, user_id, role)
            VALUES (?, ?, 'owner')`,
      args: [second.data.company.id, user.id],
    });

    const minted = await mintApiToken(client, {
      userId: user.id,
      companyId: second.data.company.id,
      label: "segunda",
    });
    expect(minted.ok).toBe(true);
    if (!minted.ok) return;

    const resolved = await resolveApiToken(client, minted.data.plaintext);
    expect(resolved.ok).toBe(true);
    if (!resolved.ok) return;
    expect(resolved.data.company.id).toBe(second.data.company.id);
    expect(resolved.data.company.id).not.toBe(first.id);
    expect(resolved.data.company.document).toBe(OTHER_CNPJ);
    expect(resolved.data.user.email).toBe("ana@example.com");
  });

  it("revokes so resolve returns UNAUTHENTICATED", async () => {
    const { user, company } = await seedTenant();
    const minted = await mintApiToken(client, {
      userId: user.id,
      companyId: company.id,
      label: "tmp",
    });
    expect(minted.ok).toBe(true);
    if (!minted.ok) return;
    const revoked = await revokeApiToken(client, user.id, minted.data.token.id);
    expect(revoked.ok).toBe(true);
    const resolved = await resolveApiToken(client, minted.data.plaintext);
    expect(resolved.ok).toBe(false);
    if (resolved.ok) return;
    expect(resolved.error.code).toBe("UNAUTHENTICATED");
    expect(resolved.error.message).toBe("Token inválido ou ausente");
  });
});
