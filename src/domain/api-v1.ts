import type { Client } from "@libsql/client";

import {
  compactCertificate,
  compactCompany,
  compactCustomer,
  compactDashboard,
  compactInvoiceFicha,
  compactInvoiceList,
  compactNfseFicha,
  compactNfseList,
  compactProduct,
  compactUser,
  compactXml,
} from "./api-compact";
import { resolveApiToken } from "./api-tokens";
import { getActiveCertificate } from "./certificates";
import { listCustomers } from "./customers";
import type { DraftItemInput } from "./invoices";
import {
  cancelInvoice,
  createInvoiceDraft,
  exportInvoiceXml,
  getDashboardMetrics,
  getInvoice,
  listInvoices,
  transmitInvoice,
} from "./invoices";
import { listProducts } from "./products";
import {
  createServiceInvoiceDraft,
  getServiceInvoice,
  listServiceInvoices,
  transmitServiceInvoice,
} from "./service-invoices";
import type {
  AuthUser,
  Company,
  DashboardFilter,
  InvoiceStatus,
  NfseListFilter,
  ServiceError,
  ServiceResult,
} from "./types";

type ApiWorkspace = { db: Client; user: AuthUser; company: Company };

const INVOICE_STATUSES = new Set<InvoiceStatus>([
  "draft",
  "pending",
  "authorized",
  "rejected",
  "canceled",
]);

function jsonOk(data: unknown): Response {
  return Response.json({ ok: true, data }, { status: 200 });
}

function jsonFail(error: ServiceError, status: number): Response {
  return Response.json({ ok: false, error }, { status });
}

function statusFor(code: string): number {
  if (code === "UNAUTHENTICATED") return 401;
  if (code === "NOT_FOUND") return 404;
  return 400;
}

function fromResult<T>(result: ServiceResult<T>, map: (data: T) => unknown): Response {
  if (!result.ok) return jsonFail(result.error, statusFor(result.error.code));
  return jsonOk(map(result.data));
}

function readBearer(request: Request): string | null {
  const header = request.headers.get("authorization");
  if (!header) return null;
  const match = /^Bearer\s+(\S+)/i.exec(header);
  return match?.[1] ?? null;
}

function apiSegments(pathname: string): string[] {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const parts = normalized.split("/").filter(Boolean);
  if (parts[0] !== "api" || parts[1] !== "v1") return [];
  return parts.slice(2);
}

function parsePositiveId(raw: string): ServiceResult<number> {
  if (!/^[1-9]\d*$/.test(raw)) {
    return {
      ok: false,
      error: {
        code: "VALIDATION",
        message: `id inválido: ${raw} (esperado inteiro positivo)`,
      },
    };
  }
  return { ok: true, data: Number(raw) };
}

function withMissingNote<T>(
  kind: "nfe" | "nfse",
  id: number,
  result: ServiceResult<T>,
): ServiceResult<T> {
  if (result.ok || result.error.code !== "NOT_FOUND") return result;
  const message =
    kind === "nfe" ? `nota ${id} não encontrada` : `NFS-e ${id} não encontrada`;
  return { ok: false, error: { code: "NOT_FOUND", message } };
}

async function readJsonBody(request: Request): Promise<ServiceResult<Record<string, unknown>>> {
  const text = await request.text();
  if (!text.trim()) return { ok: true, data: {} };
  try {
    const parsed = JSON.parse(text) as unknown;
    if (parsed == null || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, error: { code: "VALIDATION", message: "JSON inválido" } };
    }
    return { ok: true, data: parsed as Record<string, unknown> };
  } catch {
    return { ok: false, error: { code: "VALIDATION", message: "JSON inválido" } };
  }
}

function queryString(url: URL, key: string): string | undefined {
  const value = url.searchParams.get(key);
  return value == null || value === "" ? undefined : value;
}

function queryNumber(url: URL, key: string): number | undefined {
  const raw = queryString(url, key);
  if (raw == null) return undefined;
  const value = Number(raw);
  return Number.isFinite(value) ? value : undefined;
}

function invoiceStatusQuery(url: URL): InvoiceStatus | "all" {
  const raw = queryString(url, "status") ?? "all";
  if (raw === "all" || INVOICE_STATUSES.has(raw as InvoiceStatus)) {
    return raw as InvoiceStatus | "all";
  }
  return "all";
}

function dashboardFilter(url: URL): DashboardFilter {
  const kindRaw = queryString(url, "kind");
  const kind =
    kindRaw === "nfe" || kindRaw === "nfse" || kindRaw === "all" ? kindRaw : undefined;
  const status = invoiceStatusQuery(url);
  return {
    kind,
    status: status === "all" ? "all" : status,
    customerId: queryNumber(url, "customerId") ?? null,
    dateFrom: queryString(url, "dateFrom") ?? null,
    dateTo: queryString(url, "dateTo") ?? null,
    page: queryNumber(url, "page"),
    pageSize: queryNumber(url, "pageSize"),
  };
}

function nfseFilter(url: URL): NfseListFilter {
  return {
    status: invoiceStatusQuery(url),
    customerId: queryNumber(url, "customerId") ?? null,
    dateFrom: queryString(url, "dateFrom") ?? null,
    dateTo: queryString(url, "dateTo") ?? null,
    page: queryNumber(url, "page"),
    pageSize: queryNumber(url, "pageSize"),
    sort: queryString(url, "sort") as NfseListFilter["sort"],
    dir: queryString(url, "dir") as NfseListFilter["dir"],
  };
}

async function handleMe(ws: ApiWorkspace): Promise<Response> {
  const cert = await getActiveCertificate(ws.db, ws.company.id);
  if (!cert.ok) return jsonFail(cert.error, statusFor(cert.error.code));
  return jsonOk({
    user: compactUser(ws.user),
    company: compactCompany(ws.company),
    certificate: compactCertificate(cert.data.certificate),
  });
}

async function handleDashboard(ws: ApiWorkspace, url: URL): Promise<Response> {
  const result = await getDashboardMetrics(ws.db, ws.company.id, dashboardFilter(url));
  return fromResult(result, compactDashboard);
}

async function handleListInvoices(ws: ApiWorkspace, url: URL): Promise<Response> {
  const result = await listInvoices(ws.db, ws.company.id, {
    status: invoiceStatusQuery(url),
  });
  return fromResult(result, (data) => ({
    invoices: data.invoices.map(compactInvoiceList),
  }));
}

async function handleGetInvoice(ws: ApiWorkspace, rawId: string): Promise<Response> {
  const id = parsePositiveId(rawId);
  if (!id.ok) return jsonFail(id.error, 400);
  const result = withMissingNote(
    "nfe",
    id.data,
    await getInvoice(ws.db, ws.company.id, id.data),
  );
  return fromResult(result, (data) => ({ invoice: compactInvoiceFicha(data.invoice) }));
}

async function handleCreateInvoice(
  ws: ApiWorkspace,
  body: Record<string, unknown>,
): Promise<Response> {
  const result = await createInvoiceDraft(ws.db, ws.company.id, {
    customerId: Number(body.customerId),
    nature: typeof body.nature === "string" ? body.nature : undefined,
    cfop: typeof body.cfop === "string" ? body.cfop : undefined,
    items: Array.isArray(body.items) ? (body.items as DraftItemInput[]) : [],
  });
  return fromResult(result, (data) => ({ invoice: compactInvoiceFicha(data.invoice) }));
}

async function handleTransmitInvoice(ws: ApiWorkspace, rawId: string): Promise<Response> {
  const id = parsePositiveId(rawId);
  if (!id.ok) return jsonFail(id.error, 400);
  const result = withMissingNote(
    "nfe",
    id.data,
    await transmitInvoice(ws.db, ws.company.id, id.data),
  );
  return fromResult(result, (data) => ({ invoice: compactInvoiceFicha(data.invoice) }));
}

async function handleCancelInvoice(
  ws: ApiWorkspace,
  rawId: string,
  body: Record<string, unknown>,
): Promise<Response> {
  const id = parsePositiveId(rawId);
  if (!id.ok) return jsonFail(id.error, 400);
  const justification = typeof body.justification === "string" ? body.justification : "";
  const result = withMissingNote(
    "nfe",
    id.data,
    await cancelInvoice(ws.db, ws.company.id, id.data, justification),
  );
  return fromResult(result, (data) => ({ invoice: compactInvoiceFicha(data.invoice) }));
}

async function handleInvoiceXml(ws: ApiWorkspace, rawId: string): Promise<Response> {
  const id = parsePositiveId(rawId);
  if (!id.ok) return jsonFail(id.error, 400);
  const result = withMissingNote(
    "nfe",
    id.data,
    await exportInvoiceXml(ws.db, ws.company.id, id.data),
  );
  return fromResult(result, (data) => compactXml("nfe", id.data, data.xml));
}

async function handleListNfse(ws: ApiWorkspace, url: URL): Promise<Response> {
  const result = await listServiceInvoices(ws.db, ws.company.id, nfseFilter(url));
  return fromResult(result, (data) => ({
    invoices: data.invoices.map(compactNfseList),
    total: data.total,
    page: data.page,
    pageSize: data.pageSize,
    sort: data.sort,
    dir: data.dir,
  }));
}

async function handleGetNfse(ws: ApiWorkspace, rawId: string): Promise<Response> {
  const id = parsePositiveId(rawId);
  if (!id.ok) return jsonFail(id.error, 400);
  const result = withMissingNote(
    "nfse",
    id.data,
    await getServiceInvoice(ws.db, ws.company.id, id.data),
  );
  return fromResult(result, (data) => ({ invoice: compactNfseFicha(data.invoice) }));
}

async function handleCreateNfse(
  ws: ApiWorkspace,
  body: Record<string, unknown>,
): Promise<Response> {
  const result = await createServiceInvoiceDraft(ws.db, ws.company.id, {
    customerId: Number(body.customerId),
    discrimination: typeof body.discrimination === "string" ? body.discrimination : "",
    serviceCents: Number(body.serviceCents),
    serviceCode: typeof body.serviceCode === "string" ? body.serviceCode : undefined,
    issRate: typeof body.issRate === "number" ? body.issRate : undefined,
    issWithheld: Boolean(body.issWithheld),
  });
  return fromResult(result, (data) => ({ invoice: compactNfseFicha(data.invoice) }));
}

async function handleTransmitNfse(ws: ApiWorkspace, rawId: string): Promise<Response> {
  const id = parsePositiveId(rawId);
  if (!id.ok) return jsonFail(id.error, 400);
  const result = withMissingNote(
    "nfse",
    id.data,
    await transmitServiceInvoice(ws.db, ws.company.id, id.data),
  );
  return fromResult(result, (data) => ({ invoice: compactNfseFicha(data.invoice) }));
}

async function handleNfseXml(ws: ApiWorkspace, rawId: string): Promise<Response> {
  const id = parsePositiveId(rawId);
  if (!id.ok) return jsonFail(id.error, 400);
  const found = withMissingNote(
    "nfse",
    id.data,
    await getServiceInvoice(ws.db, ws.company.id, id.data),
  );
  if (!found.ok) return jsonFail(found.error, statusFor(found.error.code));
  const xml = found.data.invoice.xmlContent;
  if (!xml) {
    return jsonFail(
      { code: "VALIDATION", message: "XML não disponível" },
      400,
    );
  }
  return jsonOk(compactXml("nfse", id.data, xml));
}

async function handleCustomers(ws: ApiWorkspace): Promise<Response> {
  const result = await listCustomers(ws.db, ws.company.id);
  return fromResult(result, (data) => ({
    customers: data.customers.map(compactCustomer),
  }));
}

async function handleProducts(ws: ApiWorkspace): Promise<Response> {
  const result = await listProducts(ws.db, ws.company.id);
  return fromResult(result, (data) => ({
    products: data.products.map(compactProduct),
  }));
}

async function dispatch(
  method: string,
  segments: string[],
  url: URL,
  body: Record<string, unknown>,
  ws: ApiWorkspace,
): Promise<Response | null> {
  const [head, id, action] = segments;
  if (method === "GET" && head === "me" && !id) return handleMe(ws);
  if (method === "GET" && head === "dashboard" && !id) return handleDashboard(ws, url);
  if (method === "GET" && head === "customers" && !id) return handleCustomers(ws);
  if (method === "GET" && head === "products" && !id) return handleProducts(ws);
  if (head === "invoices" && !id) {
    if (method === "GET") return handleListInvoices(ws, url);
    if (method === "POST") return handleCreateInvoice(ws, body);
  }
  if (head === "invoices" && id && !action) {
    if (method === "GET") return handleGetInvoice(ws, id);
  }
  if (head === "invoices" && id && action === "transmit" && method === "POST") {
    return handleTransmitInvoice(ws, id);
  }
  if (head === "invoices" && id && action === "cancel" && method === "POST") {
    return handleCancelInvoice(ws, id, body);
  }
  if (head === "invoices" && id && action === "xml" && method === "GET") {
    return handleInvoiceXml(ws, id);
  }
  if (head === "nfse" && !id) {
    if (method === "GET") return handleListNfse(ws, url);
    if (method === "POST") return handleCreateNfse(ws, body);
  }
  if (head === "nfse" && id && !action) {
    if (method === "GET") return handleGetNfse(ws, id);
  }
  if (head === "nfse" && id && action === "transmit" && method === "POST") {
    return handleTransmitNfse(ws, id);
  }
  if (head === "nfse" && id && action === "xml" && method === "GET") {
    return handleNfseXml(ws, id);
  }
  return null;
}

export async function handleApiV1(request: Request, db: Client): Promise<Response> {
  const resolved = await resolveApiToken(db, readBearer(request));
  if (!resolved.ok) {
    return jsonFail(
      { code: "UNAUTHENTICATED", message: "Token inválido ou ausente" },
      401,
    );
  }

  const url = new URL(request.url);
  const method = request.method.toUpperCase();
  const segments = apiSegments(url.pathname);
  let body: Record<string, unknown> = {};
  if (method === "POST") {
    const parsed = await readJsonBody(request);
    if (!parsed.ok) return jsonFail(parsed.error, 400);
    body = parsed.data;
  }

  const ws: ApiWorkspace = {
    db,
    user: resolved.data.user,
    company: resolved.data.company,
  };
  const matched = await dispatch(method, segments, url, body, ws);
  if (matched) return matched;
  if (segments.length === 0) {
    return jsonFail({ code: "NOT_FOUND", message: "rota não encontrada" }, 404);
  }
  return jsonFail(
    {
      code: "VALIDATION",
      message: `método ${method} não suportado em ${url.pathname}`,
    },
    400,
  );
}
