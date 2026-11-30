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
  return {
    ok: true,
    data: { user: user.data.user, company: company.data.company, token },
  };
}
