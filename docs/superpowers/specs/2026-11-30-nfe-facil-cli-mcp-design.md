# NFeFácil CLI + MCP — spec

Date: 2026-11-30
Status: approved (approach A: `/api/v1` Bearer on the app + HTTP client CLI/MCP)

## Goal

An agent (and a human in the terminal) can read the NFeFácil workspace and, on an explicit request, create drafts, transmit NF-e 55 / NFS-e Paulistana, cancel an authorized NF-e, and export XML.

The app keeps the fiscal domain (SEFAZ / Pref SP). The CLI and the MCP are a thin HTTP client of `/api/v1`. They never open SQLite, never load a PFX, and never call SEFAZ or the Pref SOAP themselves.

## Non-goals

- Upload or replace A1 (`pfx_base64` / `password_cipher`).
- Number inutilization.
- Historic NFS-e import and `ConsultaCNPJ`.
- Invoice e-mail (`sendInvoiceEmail`).
- Create or update customers and products (list existing rows; drafts use `customerId` / `productId`).
- Cancel NFS-e (the app has no cancel for service invoices).
- Cookie login against TanStack `createServerFn` RPC.
- Official SEFAZ partner API or a commercial gateway (Focus, TecnoSpeed).
- Live Pref / SEFAZ inside `npm test`.
- Echo token, session cookie, PFX, certificate password, or full XML in agent-facing chat.

## Approach

Chosen: **A** — JSON `/api/v1` with Bearer tokens (Vitalis pattern) plus a Node ESM client at `ferramentas/nfe-facil-mcp`.

Rejected: cookie scrape of TanStack server functions (RPC is not a public contract). Rejected: MCP importing `src/domain` inside the app process (stdio would load forge, XML, Turso).

## 1. Repos

| Piece | Path | GitHub |
| --- | --- | --- |
| API + token UI | `gestaobem/gestao-bem-app/nfe-visual-studio` | `puppe1990/nfe-visual-studio` (existing) |
| CLI + MCP | `ferramentas/nfe-facil-mcp` | private `puppe1990/nfe-facil-mcp` |

This spec lives in the app repo because the MCP tree does not exist yet. Copy it into `ferramentas/nfe-facil-mcp/docs/superpowers/specs/` when that repo is created.

Skill `/nfe` at `~/.agents/skills/nfe/` (symlinks like `/olx`). Grok stdio server name `nfe`.

## 2. App `/api/v1`

TanStack Start file routes under `src/routes/api/v1/` with `server.handlers`. Handlers call existing domain functions (`listInvoices`, `transmitInvoice`, `createServiceInvoiceDraft`, …). No second copy of tax or SOAP logic.

Auth: `Authorization: Bearer nfe_…`. CSRF does not apply (no cookie session on these routes). Cookie session stays on HTML pages.

Envelope:

- Success: HTTP 200 `{ "ok": true, "data": … }`
- Domain `ServiceResult` failure: HTTP status from `error.code`, body `{ "ok": false, "error": { "code", "message" } }`
  - `UNAUTHENTICATED` → 401
  - `NOT_FOUND` → 404
  - `VALIDATION` → 400
- Missing/invalid Bearer → 401 `{ "ok": false, "error": { "code": "UNAUTHENTICATED", "message": "Token inválido ou ausente" } }`

Transmit that stores `status: rejected` is still HTTP 200 `{ ok: true, data: { invoice } }` — the RPC succeeded; the invoice carries `rejectionReason`.

Timeouts already in domain (Pref/SEFAZ 60s) stay. The HTTP handler waits for the domain call.

### Routes

| Method | Path | Domain | Body / query |
| --- | --- | --- | --- |
| GET | `/api/v1/me` | workspace + active cert metadata | — |
| GET | `/api/v1/dashboard` | `getDashboardMetrics` | `kind`, `status`, `customerId`, `dateFrom`, `dateTo`, `page`, `pageSize` |
| GET | `/api/v1/invoices` | `listInvoices` | `status` (`all` or `InvoiceStatus`, default `all`) |
| GET | `/api/v1/invoices/:id` | `getInvoice` | — |
| POST | `/api/v1/invoices` | `createInvoiceDraft` | `{ customerId, nature?, cfop?, items: DraftItemInput[] }` |
| POST | `/api/v1/invoices/:id/transmit` | `transmitInvoice` | empty object |
| POST | `/api/v1/invoices/:id/cancel` | `cancelInvoice` | `{ justification }` (trim, min 15 chars; domain already enforces) |
| GET | `/api/v1/invoices/:id/xml` | `exportInvoiceXml` | — |
| GET | `/api/v1/nfse` | `listServiceInvoices` | `NfseListFilter` (`status`, `customerId`, `dateFrom`, `dateTo`, `page`, `pageSize`, `sort`, `dir`) |
| GET | `/api/v1/nfse/:id` | `getServiceInvoice` | — |
| POST | `/api/v1/nfse` | `createServiceInvoiceDraft` | `{ customerId, discrimination, serviceCents, serviceCode?, issRate?, issWithheld? }` |
| POST | `/api/v1/nfse/:id/transmit` | `transmitServiceInvoice` | empty object |
| GET | `/api/v1/nfse/:id/xml` | stored `xml_content` | 400 if missing |
| GET | `/api/v1/customers` | `listCustomers` | — |
| GET | `/api/v1/products` | `listProducts` | — |

`:id` is a positive integer. Other values → 400 `id inválido: {value} (esperado inteiro positivo)`.

Every `/api/v1/*` route is Bearer-only. Token CRUD is cookie session via new server functions (`listApiTokensFn`, `createApiTokenFn`, `revokeApiTokenFn`) consumed by Configurações — same pattern as `getWorkspaceFn`. The MCP never mints or revokes tokens.

UI: new Configurações tab `api` (`/configuracoes?tab=api`). Label + create, list, revoke. Show the `nfe_…` string in a one-shot panel (copy); never persist plaintext in the page loader.

## 3. Tokens

Table `api_tokens` in `schema.sql` (migrate already runs `CREATE TABLE IF NOT EXISTS`):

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

Mint: 32 random bytes, plaintext `nfe_` + hex. Persist SHA-256 hex of the plaintext (UTF-8), same as Vitalis `vit_`. Empty token is rejected before hashing.

Resolve: hash Bearer → row → verify `company_members` still contains `(company_id, user_id)` → load that company (not “first membership”). One token is one workspace. A user with two companies mints two tokens.

`SELECT` of `company_certificates` for `/me` uses the existing mapper that already exposes `hasPfx` without returning `pfx_base64` or `password_cipher`. API responses never include those columns.

## 4. Compact JSON (MCP / CLI)

Strip `xmlContent`, `returnXml`, `pfx`, passwords. Dashboard uses `recentItems` + counts; omit `recentInvoices` (full `Invoice` rows).

**me**

```
{
  user: { id, email, name },
  company: {
    id, name, tradeName, document, city, state, taxRegime,
    sefazEnvironment, nfeSeries, nextNfeNumber,
    rpsSeries, nextRpsNumber, municipalRegistration
  },
  certificate: null | { subject, serialNumber, notAfter, hasPfx }
}
```

`sefazEnvironment` is `homologation` or `production`. Agents must show it before transmit.

**dashboard:** `authorizedCount`, `revenueCents`, `pendingCount`, `rejectedCount`, `chartBucket`, `chartSeries`, `recentItems`, `recentTotal`, `page`, `pageSize`.

**invoice (list):** `id`, `number`, `series`, `status`, `customerId`, `customerName`, `totalCents`, `accessKey`, `sefazProtocol`, `rejectionReason`, `issuedAt`, `createdAt`.

**invoice (ficha):** list fields + `nature`, `cfop`, `subtotalCents`, `taxCents`, `stCents`, `cancelProtocol`, `cancelJustification`, `canceledAt`, `items: [{ productId, description, ncm, quantity, unitPriceCents, totalCents }]`.

**nfse (list):** `id`, `rpsSeries`, `rpsNumber`, `nfseNumber`, `verificationCode`, `status`, `customerId`, `customerName`, `serviceCode`, `totalCents`, `issCents`, `issuedAt`, `createdAt`.

**nfse (ficha):** list fields + `discrimination`, `taxation`, `issRate`, `issWithheld`, `subtotalCents`, `rejectionReason`.

**customer:** `id`, `name`, `document`, `city`, `state`. Drop zip, street, number, email, phone, notes.

**product:** `id`, `name`, `sku`, `ncm`, `unit`, `priceCents`, `active`.

**xml:** `{ kind: "nfe" | "nfse", id, xml }`.

**draft/transmit/cancel:** `{ invoice }` using the matching compact ficha (still no XML).

## 5. MCP tools

Stdio `@modelcontextprotocol/sdk` + Zod. Prefix `nfe_`. Each result is pretty-printed JSON text. `fetchImpl` injectable.

Read tools (smoke allowed):

| Tool | Args |
| --- | --- |
| `nfe_me` | — |
| `nfe_dashboard` | `kind?`, `status?`, `customerId?`, `dateFrom?`, `dateTo?`, `page?`, `pageSize?` |
| `nfe_notas` | `status?` default `all` |
| `nfe_nota` | `id` number |
| `nfe_nfse` | same query as list filter |
| `nfe_nfse_ficha` | `id` number |
| `nfe_clientes` | — |
| `nfe_produtos` | — |

Write tools (**explicit request only** — skill lists the verbs):

| Tool | Args |
| --- | --- |
| `nfe_nota_rascunho` | `customerId`, `items` (min 1: `description`, `quantity`, `unitPriceCents`; optional `productId`, `ncm`); optional `nature`, `cfop` |
| `nfe_nota_transmitir` | `id` |
| `nfe_nota_cancelar` | `id`, `justification` (min 15) |
| `nfe_nfse_rascunho` | `customerId`, `discrimination` (min 8), `serviceCents`; optional `serviceCode`, `issRate`, `issWithheld` |
| `nfe_nfse_transmitir` | `id` |
| `nfe_xml` | `kind` `nfe` \| `nfse`, `id` |

Explicit verbs (Portuguese, any of): `emite`, `emitir`, `autoriza`, `autorizar`, `transmite`, `transmitir`, `cancela`, `cancelar`, `rascunho`, `cria o rascunho`, `gera o xml`, `exporta o xml`. Same gate as `olx_ad_publish`. Smoke and “olha as notas” stay on read tools.

Client timeouts: 15s default; 90s on transmit/cancel/xml.

## 6. CLI

Package bins:

- `nfe` → `src/cli.js`
- `nfe-facil-mcp` → `src/index.js` (stdio)

JSON on stdout (same compact objects as the tools). Errors on stderr, exit 1. `--help` in pt-BR.

```
nfe me
nfe painel [--kind --status --from --to --page --page-size]
nfe notas [--status]
nfe nota <id>
nfe nfse [--status --page --from --to]
nfe nfse <id>
nfe clientes
nfe produtos
nfe rascunho nota --customer <id> --item '{"description":"...","quantity":1,"unitPriceCents":1000}' [--nature] [--cfop]
nfe transmitir nota <id>
nfe cancelar nota <id> --justificativa '...'
nfe rascunho nfse --customer <id> --discriminacao '...' --centavos <n> [--codigo] [--iss] [--retido]
nfe transmitir nfse <id>
nfe xml nota <id>
nfe xml nfse <id>
```

`--item` repeats; each value is a JSON object with `description`, `quantity`, `unitPriceCents` (optional `productId`, `ncm`). `nfe nfse 12` is ficha; `nfe nfse` without a numeric id is the list.

Transmit/cancel/rascunho/xml in the CLI are available (the human typed them). The **skill** still forbids the agent from calling those MCP tools without the user's explicit verb.

## 7. Config

Load order, per field: non-empty env wins, then `~/.config/nfe-facil/config.json` (mode 0600).

| Field | Env | File key | Default |
| --- | --- | --- | --- |
| token | `NFE_TOKEN` | `token` | (required) |
| url | `NFE_URL` | `url` | `https://nfe.gestaobem.com` |

`NFE_CONFIG_PATH` overrides the file path.

Missing token: `configure NFE_TOKEN ou ~/.config/nfe-facil/config.json`. HTTP 401: `token NFeFácil inválido ou revogado — gere outro em Configurações → API`.

Do not put the token in `~/.grok/config.toml` when the 0600 file exists. Do not log the token.

## 8. MCP / CLI layout

```
ferramentas/nfe-facil-mcp/
├── src/
│   ├── index.js     # McpServer stdio
│   ├── cli.js       # argv → tools
│   ├── client.js    # NfeHttpError, Bearer fetch
│   ├── config.js
│   ├── compact.js
│   └── tools.js
├── test/
│   └── factories.js
└── docs/superpowers/specs/
```

Node ≥ 22, `"type": "module"`. `npm test` → `node --test`. `npm run ci` → format:check + lint + test (canal-vivo / olx-mcp). Husky + lint-staged. TDD with `@faker-js/faker` (`faker.seed` in factories). `fetchImpl` fake; never hit nfe.gestaobem.com, Pref, or SEFAZ in tests.

Code, comments, tests, git messages in English. Tool descriptions, CLI help, API `error.message`, skill copy in pt-BR.

## 9. App files

| File | Role |
| --- | --- |
| `src/db/schema.sql` | `api_tokens` |
| `src/domain/api-tokens.ts` | mint / list / revoke / resolve |
| `src/lib/api-auth.server.ts` | Bearer → `{ db, user, company }` |
| `src/fns/nfe-functions.ts` | `listApiTokensFn` / `createApiTokenFn` / `revokeApiTokenFn` (cookie) |
| `src/routes/api/v1/*.ts` | Bearer HTTP handlers |
| `src/routes/configuracoes.tsx` | tab `api` |
| `src/components/ConfigApiTokensForm.tsx` | create / list / revoke |
| `src/domain/api-tokens.test.ts` + route tests | Vitest + `createFileDbClient` |

App tests use temp `file:` SQLite + `migrate()`, faker, never mock SQL. Do not import the Turso web client in tests.

## 10. Errors (agent-facing)

| Message | When |
| --- | --- |
| `configure NFE_TOKEN ou ~/.config/nfe-facil/config.json` | no token |
| `token NFeFácil inválido ou revogado — gere outro em Configurações → API` | HTTP 401 |
| `nota {id} não encontrada` | NF-e 404 |
| `NFS-e {id} não encontrada` | NFS-e 404 |
| `id inválido: {value} (esperado inteiro positivo)` | bad id |
| `Justificativa deve ter ao menos 15 caracteres` | cancel |
| `Discriminação do serviço é obrigatória (mín. 8 caracteres)` | NFS-e draft |
| `HTTP {status} {path}` | other failures; no response body dump of XML/token |

## 11. Skill `/nfe`

Trigger: nota fiscal, NFeFácil, NFS-e, NF-e 55, `/nfe`, nfe.gestaobem.com.

- Read tools first (`nfe_me` then lists).
- Always relay `sefazEnvironment` before a transmit.
- Write tools only with an explicit verb from §5.
- Never echo `NFE_TOKEN`, PFX, certificate password, or customer zip/email/phone.
- `nfe_xml` returns `xml` in the tool JSON for the model; do not paste that XML into the user-visible chat. Point the user at `nfe xml nota <id>` / `nfe xml nfse <id>` for a file.
- Do not edit `negocios/pix-eletro/erp-commerce`.
- Restart the Grok MCP `nfe` after code changes.

## 12. Implementation order

1. `api_tokens` domain + schema + Vitest (red/green).
2. Bearer `requireApiWorkspace` + `/api/v1` routes + Vitest against file SQLite.
3. Configurações tab `api`.
4. Scaffold `ferramentas/nfe-facil-mcp` (private GitHub), copy this spec.
5. MCP client/config/compact/tools with `node --test` + faker (HTTP fake).
6. CLI tests + `nfe` bin.
7. Skill + Grok stdio entry. Update `AGENTS.md` and `PROJETOS.md`.

Do not `git init` at `Desktop/Projetos`. App PR and MCP repo are separate git histories.
