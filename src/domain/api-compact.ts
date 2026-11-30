import type { CompanyCertificate } from "./certificates";
import type {
  AuthUser,
  Company,
  Customer,
  DashboardMetrics,
  Invoice,
  Product,
  ServiceInvoice,
} from "./types";

export function compactUser(user: AuthUser) {
  return { id: user.id, email: user.email, name: user.name };
}

export function compactCompany(company: Company) {
  return {
    id: company.id,
    name: company.name,
    tradeName: company.tradeName,
    document: company.document,
    city: company.city,
    state: company.state,
    taxRegime: company.taxRegime,
    sefazEnvironment: company.sefazEnvironment,
    nfeSeries: company.nfeSeries,
    nextNfeNumber: company.nextNfeNumber,
    rpsSeries: company.rpsSeries,
    nextRpsNumber: company.nextRpsNumber,
    municipalRegistration: company.municipalRegistration,
  };
}

export function compactCertificate(cert: CompanyCertificate | null) {
  if (!cert) return null;
  return {
    subject: cert.subject,
    serialNumber: cert.serialNumber,
    notAfter: cert.notAfter,
    hasPfx: cert.hasPfx,
  };
}

export function compactInvoiceList(invoice: Invoice) {
  return {
    id: invoice.id,
    number: invoice.number,
    series: invoice.series,
    status: invoice.status,
    customerId: invoice.customerId,
    customerName: invoice.customerName ?? null,
    totalCents: invoice.totalCents,
    accessKey: invoice.accessKey,
    sefazProtocol: invoice.sefazProtocol,
    rejectionReason: invoice.rejectionReason,
    issuedAt: invoice.issuedAt,
    createdAt: invoice.createdAt,
  };
}

export function compactInvoiceFicha(invoice: Invoice) {
  return {
    ...compactInvoiceList(invoice),
    nature: invoice.nature,
    cfop: invoice.cfop,
    subtotalCents: invoice.subtotalCents,
    taxCents: invoice.taxCents,
    stCents: invoice.stCents,
    cancelProtocol: invoice.cancelProtocol,
    cancelJustification: invoice.cancelJustification,
    canceledAt: invoice.canceledAt,
    items: (invoice.items ?? []).map((item) => ({
      productId: item.productId,
      description: item.description,
      ncm: item.ncm,
      quantity: item.quantity,
      unitPriceCents: item.unitPriceCents,
      totalCents: item.totalCents,
    })),
  };
}

export function compactNfseList(invoice: ServiceInvoice) {
  return {
    id: invoice.id,
    rpsSeries: invoice.rpsSeries,
    rpsNumber: invoice.rpsNumber,
    nfseNumber: invoice.nfseNumber,
    verificationCode: invoice.verificationCode,
    status: invoice.status,
    customerId: invoice.customerId,
    customerName: invoice.customerName ?? null,
    serviceCode: invoice.serviceCode,
    totalCents: invoice.totalCents,
    issCents: invoice.issCents,
    issuedAt: invoice.issuedAt,
    createdAt: invoice.createdAt,
  };
}

export function compactNfseFicha(invoice: ServiceInvoice) {
  return {
    ...compactNfseList(invoice),
    discrimination: invoice.discrimination,
    taxation: invoice.taxation,
    issRate: invoice.issRate,
    issWithheld: invoice.issWithheld,
    subtotalCents: invoice.subtotalCents,
    rejectionReason: invoice.rejectionReason,
  };
}

export function compactCustomer(customer: Customer) {
  return {
    id: customer.id,
    name: customer.name,
    document: customer.document,
    city: customer.city,
    state: customer.state,
  };
}

export function compactProduct(product: Product) {
  return {
    id: product.id,
    name: product.name,
    sku: product.sku,
    ncm: product.ncm,
    unit: product.unit,
    priceCents: product.priceCents,
    active: product.active,
  };
}

export function compactDashboard(metrics: DashboardMetrics) {
  return {
    authorizedCount: metrics.authorizedCount,
    revenueCents: metrics.revenueCents,
    pendingCount: metrics.pendingCount,
    rejectedCount: metrics.rejectedCount,
    chartBucket: metrics.chartBucket,
    chartSeries: metrics.chartSeries,
    recentItems: metrics.recentItems,
    recentTotal: metrics.recentTotal,
    page: metrics.page,
    pageSize: metrics.pageSize,
  };
}

export function compactXml(kind: "nfe" | "nfse", id: number, xml: string) {
  return { kind, id, xml };
}
