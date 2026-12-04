import {
  FileCheck,
  FileText,
  LayoutDashboard,
  Plus,
  Settings,
} from "lucide-react";

import { LANDING_RPS } from "../../lib/landing-copy";
import { DashboardStatCard } from "../DashboardWidgets";
import { InvoiceStatusBadge } from "../InvoiceStatusBadge";

const PREVIEW_NAV = [
  { label: "Painel", icon: LayoutDashboard, active: true },
  { label: "Emitir NFS-e", icon: Plus, active: false },
  { label: "NFS-e emitidas", icon: FileCheck, active: false },
  { label: "Configurações", icon: Settings, active: false },
] as const;

export function LandingAppPreview() {
  const nfseNumber = Number(LANDING_RPS.number);

  return (
    <div
      aria-hidden
      className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-lift)]"
    >
      <div className="flex min-h-[22rem]">
        <aside className="hidden w-40 shrink-0 flex-col border-r border-border bg-card sm:flex">
          <div className="border-b border-border px-3 py-4">
            <div className="flex items-center gap-2">
              <div className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
                <FileCheck className="size-4" />
              </div>
              <div>
                <div className="text-sm leading-tight font-semibold">NFeFácil</div>
                <div className="text-[10px] text-muted-foreground">Emissão de NF-e</div>
              </div>
            </div>
          </div>
          <nav className="space-y-1 p-2">
            {PREVIEW_NAV.map((item) => (
              <div
                key={item.label}
                className={
                  "flex items-center gap-2 rounded-md px-2 py-1.5 text-xs " +
                  (item.active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground")
                }
              >
                <item.icon className="size-3.5" />
                {item.label}
              </div>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 flex-1 bg-background">
          <div className="flex h-12 items-center justify-between border-b border-border bg-card/60 px-4">
            <p className="truncate text-sm font-medium">{LANDING_RPS.customer}</p>
            <span className="grid size-7 place-items-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
              NF
            </span>
          </div>
          <div className="space-y-4 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold tracking-tight">Painel de emissão</h2>
                <p className="text-xs text-muted-foreground">Visão geral das NFS-e e NF-e emitidas</p>
              </div>
              <span className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground">
                <Plus className="size-3.5" /> Emitir NFS-e
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <DashboardStatCard
                label="Notas emitidas"
                value="1"
                tone="primary"
                icon={<FileCheck className="size-4" />}
              />
              <DashboardStatCard
                label="Autorizadas"
                value="1"
                tone="success"
                icon={<FileText className="size-4" />}
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-muted-foreground">
                    <th className="px-3 py-2 font-medium">Nº</th>
                    <th className="px-3 py-2 font-medium">Valor</th>
                    <th className="px-3 py-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-border">
                    <td className="whitespace-nowrap px-3 py-2 font-mono">NFS-e {nfseNumber}</td>
                    <td className="whitespace-nowrap px-3 py-2 font-medium tabular-nums">
                      {LANDING_RPS.amount}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2">
                      <InvoiceStatusBadge status="authorized" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
