# NFeFácil CLI + MCP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bearer `/api/v1` on NFeFácil plus a thin Node CLI/MCP at `ferramentas/nfe-facil-mcp` so an agent can read the workspace and, on an explicit PT verb, draft/transmit/cancel/export XML.

**Architecture:** App owns fiscal domain (SQLite, SEFAZ, Pref SOAP). Tokens in `api_tokens` (SHA-256 of `nfe_` + 32 random bytes hex). `handleApiV1(request, db)` is a Vitest-callable dispatcher; splat route `src/routes/api/v1/$.ts` forwards GET/POST. MCP/CLI is HTTP Bearer only — never SQLite, PFX, or Pref/SEFAZ. Compact JSON in the app and again in the MCP as defense.

**Tech Stack:** TanStack Start + Vitest + file SQLite (app). Node 22 ESM, `@modelcontextprotocol/sdk`, Zod, `node --test` + `@faker-js/faker` (MCP). Default URL `https://nfe.gestaobem.com`.

**Spec:** `docs/superpowers/specs/2026-11-30-nfe-facil-cli-mcp-design.md`

**Do not** `git init` at `Desktop/Projetos`. Do not echo tokens. Do not live-call Pref/SEFAZ. Skip implementation git commits unless the user asks (spec already committed). New MCP repo may `git init` inside `ferramentas/nfe-facil-mcp`.

---

## File map

### App (`gestaobem/gestao-bem-app/nfe-visual-studio`)

| File | Role |
| --- | --- |
| `src/db/schema.sql` | `api_tokens` table + index |
| `src/domain/api-tokens.ts` | mint / list / revoke / resolve / hash |
| `src/domain/api-tokens.test.ts` | Vitest file SQLite |
| `src/domain/api-compact.ts` | strip XML/PFX/PII; omit `recentInvoices` |
| `src/domain/api-v1.ts` | `handleApiV1(request, db)` |
| `src/domain/api-v1.test.ts` | Bearer envelope + routes |
| `src/lib/public-paths.ts` | `/api/v1` prefix is cookie-public (Bearer still required) |
| `src/lib/public-paths.test.ts` | `/api/v1/me` public; `/api` still protected |
| `src/routes/api/v1/$.ts` | splat GET/POST → `getMigratedDb` + `handleApiV1` |
| `src/fns/nfe-functions.ts` | cookie `listApiTokensFn` / `createApiTokenFn` / `revokeApiTokenFn` |
| `src/components/ConfigApiTokensForm.tsx` | tab UI |
| `src/routes/configuracoes.tsx` | tab `api` |

### MCP (`ferramentas/nfe-facil-mcp`) — new git history

| File | Role |
| --- | --- |
| `src/config.js` | `NFE_TOKEN` / `NFE_URL` over 0600 file |
| `src/client.js` | Bearer fetch, 15s/90s, envelope |
| `src/compact.js` | defense strip |
| `src/tools.js` | one function per tool |
| `src/index.js` | stdio MCP `nfe` |
| `src/cli.js` | bin `nfe` |
| `test/*.test.js` | faker + `fetchImpl` fake |

---

### Task 1: `api_tokens` domain + schema

**Files:**
- Modify: `src/db/schema.sql` (append)
- Create: `src/domain/api-tokens.test.ts`
- Create: `src/domain/api-tokens.ts`

- [ ] **Step 1: Write the failing test**

```typescript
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
    expect(hashed.ok).toBe(false);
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd gestaobem/gestao-bem-app/nfe-visual-studio && npx vitest run src/domain/api-tokens.test.ts`

Expected: FAIL cannot find module `./api-tokens`

- [ ] **Step 3: Append schema + implement**

Append to `src/db/schema.sql`:

```sql
CREATE TABLE IF NOT EXISTS api_tokens (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  company_id INTEGER NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX IF NOT EXISTS idx_api_tokens_user ON api_tokens (user_id);
```

`src/domain/api-tokens.ts` — full implementation in Task 1 code below (hash rejects empty; resolve checks `company_members` for **that** `company_id`; list never returns hash/plaintext).

- [ ] **Step 4: Run tests**

`npx vitest run src/domain/api-tokens.test.ts` — PASS

- [ ] **Step 5: Commit** — skip unless asked.

---

### Task 2: Bearer `handleApiV1` + compact + public path

**Files:**
- Create: `src/domain/api-compact.ts`
- Create: `src/domain/api-v1.ts`
- Create: `src/domain/api-v1.test.ts`
- Create: `src/routes/api/v1/$.ts`
- Modify: `src/lib/public-paths.ts`, `src/lib/public-paths.test.ts`

- [ ] **Step 1: Failing tests**

`public-paths.test.ts` add:

```typescript
it.each(["/api/v1", "/api/v1/me", "/api/v1/invoices/12"])(
  "libera %s sem cookie (Bearer na API)",
  (path) => {
    expect(isPublicPath(path)).toBe(true);
  },
);

it("não libera /api nem /configuracoes", () => {
  expect(isPublicPath("/api")).toBe(false);
  expect(isPublicPath("/configuracoes")).toBe(false);
});
```

`api-v1.test.ts` (file SQLite + `handleApiV1`):

Cover: missing Bearer → 401 `Token inválido ou ausente`; GET `/me` compact (has `sefazEnvironment`, no zip/phone/email/pfx); GET invoices compact (no `xmlContent`); GET missing invoice → 404 `nota {id} não encontrada`; bad id `abc` → 400 `id inválido: abc (esperado inteiro positivo)`; POST draft; POST transmit (simulated SEFAZ, HTTP 200 even if rejected); POST cancel justification 14 chars → 400; GET nfse missing → `NFS-e {id} não encontrada`; POST nfse draft discrimination 7 chars → 400; POST nfse transmit without IM → 400 before SOAP; GET customers without zip/email/phone; GET products; GET dashboard omits `recentInvoices`; GET xml missing → 400.

Helper:

```typescript
async function callApi(
  db: LibsqlClient,
  opts: {
    method?: string;
    path: string;
    token?: string | null;
    body?: unknown;
    query?: Record<string, string>;
  },
) {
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
  const response = await handleApiV1(new Request(url, init), db);
  return { status: response.status, json: await response.json() };
}
```

- [ ] **Step 2: Run — FAIL missing `handleApiV1`**

- [ ] **Step 3: Implement** `isPublicPath` prefix `/api/v1`; `api-compact.ts`; `api-v1.ts` dispatcher; splat route:

```typescript
import { createFileRoute } from "@tanstack/react-router";

import { getMigratedDb } from "../../../db/client";
import { handleApiV1 } from "../../../domain/api-v1";

async function apiV1Handler({ request }: { request: Request }) {
  const db = await getMigratedDb();
  return handleApiV1(request, db);
}

export const Route = createFileRoute("/api/v1/$")({
  server: {
    handlers: {
      GET: apiV1Handler,
      POST: apiV1Handler,
    },
  },
});
```

Status map: UNAUTHENTICATED 401, NOT_FOUND 404, VALIDATION 400. Envelope `{ok:true,data}` / `{ok:false,error:{code,message}}`. Transmit rejected still 200.

NFS-e transmit tests only hit VALIDATION (no IM / no A1) so SOAP never runs.

- [ ] **Step 4:** `npx vitest run src/domain/api-v1.test.ts src/lib/public-paths.test.ts src/domain/api-tokens.test.ts` PASS

---

### Task 3: Configurações tab `api`

**Files:**
- Modify: `src/fns/nfe-functions.ts` (append cookie fns)
- Create: `src/components/ConfigApiTokensForm.tsx`
- Modify: `src/routes/configuracoes.tsx` — `CONFIG_TABS` includes `api`; subtitle mentions API; `TabsTrigger` API; `TabsContent` with the form. Loader does **not** load plaintext.

Cookie fns call `workspace()` then `listApiTokens` / `mintApiToken` / `revokeApiToken`. Create returns `{ token, plaintext }` once. UI shows a one-shot panel with copy; list is `{id,label,createdAt}` + revoke.

No testing-library. No UI unit tests.

---

### Task 4: Scaffold `ferramentas/nfe-facil-mcp`

Copy canal-vivo / olx-mcp CI: `package.json` bins `nfe` + `nfe-facil-mcp`, Node ≥22, prettier olx style (semi false, singleQuote true), eslint, husky, lint-staged, `.github/workflows/ci.yml` with `HUSKY: '0'`. Copy spec into `docs/superpowers/specs/`. `AGENTS.md` + `README.md` PT-BR for humans, English identifiers.

`git init` **inside** this folder. Private `gh repo create puppe1990/nfe-facil-mcp`.

---

### Task 5: MCP client / config / compact / tools (TDD)

`faker.seed(20261130)` in `test/factories.js`.

Config tests: env wins per field; default URL `https://nfe.gestaobem.com`; missing token → `configure NFE_TOKEN ou ~/.config/nfe-facil/config.json`; `NFE_CONFIG_PATH`.

Client tests: Bearer header; 401 → `token NFeFácil inválido ou revogado — gere outro em Configurações → API`; unwrap `{ok:true,data}`; `{ok:false,error.message}` thrown; other HTTP → `HTTP {status} {path}`; timeout 15s default / 90s transmit.

Tools tests with `fetchImpl` fake: `nfe_me` includes `sefazEnvironment`; lists compacted; write tools hit POST paths.

`createServer({ fetchImpl, configPath, env })`. `asToolResult` JSON.stringify null 2.

---

### Task 6: CLI `nfe`

`src/cli.js` argv parser (no extra CLI deps). `--item` repeats. `--help` pt-BR. JSON stdout, errors stderr, exit 1.

Tests: `runCli(['me'], { fetchImpl, env, stdout, stderr })`; `nfe nfse 12` is ficha; `nfe nfse` is list.

---

### Task 7: Skill + inventory

- `~/.agents/skills/nfe/SKILL.md`
- Symlinks: `~/.grok/skills/nfe`, `~/.commandcode/skills/nfe`, `~/.codex/skills/nfe`, `~/.claude/skills/nfe` → `../../.agents/skills/nfe`
- `~/.grok/config.toml` `[mcp_servers.nfe]` command node args `.../ferramentas/nfe-facil-mcp/src/index.js` enabled true — **no NFE_TOKEN**
- `~/.commandcode/mcp.json` `"nfe"` stdio same path
- Workspace `Agents.md` bullet after keyword-planner
- `PROJETOS.md` rows: `gestaobem/gestao-bem-app/nfe-visual-studio` and `ferramentas/nfe-facil-mcp`
- App `AGENTS.md`: `/api/v1` Bearer, cookie token CRUD, MCP never talks SQLite

Verify: app `npx vitest run src/domain/api-tokens.test.ts src/domain/api-v1.test.ts src/lib/public-paths.test.ts` and MCP `npm test` / `npm run ci`.

---

## Production code (Task 1)

`src/domain/api-tokens.ts`:

```typescript
import { createHash, randomBytes } from "node:crypto";

import type { Client } from "@libsql/client";

import { getUserById } from "./auth";
import { getCompany } from "./companies";
import type { AuthUser, Company, ServiceResult } from "./types";

export type ApiToken = {
  id: number;
  userId: number;
  companyId: number;
  label: string;
  createdAt: number;
};

function mapToken(row: Record<string, unknown>): ApiToken {
  return {
    id: Number(row.id),
    userId: Number(row.user_id),
    companyId: Number(row.company_id),
    label: String(row.label ?? ""),
    createdAt: Number(row.created_at) * 1000,
  };
}

export function hashApiToken(plain: string): ServiceResult<string> {
  if (typeof plain !== "string" || plain.length === 0) {
    return { ok: false, error: { code: "VALIDATION", message: "Token vazio" } };
  }
  return {
    ok: true,
    data: createHash("sha256").update(plain, "utf8").digest("hex"),
  };
}

export function generateApiTokenPlaintext(): string {
  return `nfe_${randomBytes(32).toString("hex")}`;
}

async function requireMembership(
  client: Client,
  userId: number,
  companyId: number,
): Promise<ServiceResult<true>> {
  const membership = await client.execute({
    sql: `SELECT id FROM company_members
          WHERE user_id = ? AND company_id = ?
          LIMIT 1`,
    args: [userId, companyId],
  });
  if (membership.rows.length === 0) {
    return {
      ok: false,
      error: { code: "NOT_FOUND", message: "Usuário sem vínculo com esta empresa" },
    };
  }
  return { ok: true, data: true };
}

export async function mintApiToken(
  client: Client,
  input: { userId: number; companyId: number; label?: string },
): Promise<ServiceResult<{ token: ApiToken; plaintext: string }>> {
  const member = await requireMembership(client, input.userId, input.companyId);
  if (!member.ok) return member;
  const plaintext = generateApiTokenPlaintext();
  const hashed = hashApiToken(plaintext);
  if (!hashed.ok) return hashed;
  const inserted = await client.execute({
    sql: `INSERT INTO api_tokens (user_id, company_id, token_hash, label)
          VALUES (?, ?, ?, ?)
          RETURNING id, user_id, company_id, label, created_at`,
    args: [input.userId, input.companyId, hashed.data, (input.label ?? "").trim()],
  });
  return {
    ok: true,
    data: {
      token: mapToken(inserted.rows[0] as unknown as Record<string, unknown>),
      plaintext,
    },
  };
}

export async function listApiTokens(
  client: Client,
  userId: number,
  companyId: number,
): Promise<ServiceResult<{ tokens: ApiToken[] }>> {
  const result = await client.execute({
    sql: `SELECT id, user_id, company_id, label, created_at
          FROM api_tokens
          WHERE user_id = ? AND company_id = ?
          ORDER BY id DESC`,
    args: [userId, companyId],
  });
  return {
    ok: true,
    data: {
      tokens: result.rows.map((row) =>
        mapToken(row as unknown as Record<string, unknown>),
      ),
    },
  };
}

export async function revokeApiToken(
  client: Client,
  userId: number,
  tokenId: number,
): Promise<ServiceResult<{ id: number }>> {
  const result = await client.execute({
    sql: `DELETE FROM api_tokens WHERE id = ? AND user_id = ?
          RETURNING id`,
    args: [tokenId, userId],
  });
  if (result.rows.length === 0) {
    return { ok: false, error: { code: "NOT_FOUND", message: "Token não encontrado" } };
  }
  return { ok: true, data: { id: tokenId } };
}

export async function resolveApiToken(
  client: Client,
  plain: string | null | undefined,
): Promise<ServiceResult<{ user: AuthUser; company: Company; token: ApiToken }>> {
  const hashed = hashApiToken(plain ?? "");
  if (!hashed.ok) {
    return {
      ok: false,
      error: { code: "UNAUTHENTICATED", message: "Token inválido ou ausente" },
    };
  }
  const result = await client.execute({
    sql: `SELECT id, user_id, company_id, label, created_at
          FROM api_tokens WHERE token_hash = ? LIMIT 1`,
    args: [hashed.data],
  });
  if (result.rows.length === 0) {
    return {
      ok: false,
      error: { code: "UNAUTHENTICATED", message: "Token inválido ou ausente" },
    };
  }
  const token = mapToken(result.rows[0] as unknown as Record<string, unknown>);
  const member = await requireMembership(client, token.userId, token.companyId);
  if (!member.ok) {
    return {
      ok: false,
      error: { code: "UNAUTHENTICATED", message: "Token inválido ou ausente" },
    };
  }
  const user = await getUserById(client, token.userId);
  if (!user.ok) {
    return {
      ok: false,
      error: { code: "UNAUTHENTICATED", message: "Token inválido ou ausente" },
    };
  }
  const company = await getCompany(client, token.companyId);
  if (!company.ok) {
    return {
      ok: false,
      error: { code: "UNAUTHENTICATED", message: "Token inválido ou ausente" },
    };
  }
  return { ok: true, data: { user: user.data.user, company: company.data.company, token } };
}
```

---

## Self-review

| Spec | Task |
| --- | --- |
| `api_tokens` SHA-256, empty rejected, two-company resolve | 1 |
| Envelope, status map, splat, compact, 404 rewrite, id parse | 2 |
| Cookie token CRUD + tab `api` | 3 |
| MCP repo + CI | 4 |
| Tools + fetchImpl + 401 map | 5 |
| CLI bins | 6 |
| Skill `/nfe`, grok without token, AGENTS, PROJETOS | 7 |
| No live Pref/SEFAZ | 2 NFS-e transmit VALIDATION-only; MCP fake fetch |
| No token in grok toml | 7 |
