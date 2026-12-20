import { cn } from "@/lib/utils";
import React from "react";

export function PageHeader({ title, subtitle, children }: { title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <div className="border-b border-[#e6e1d9] bg-[#efeae2]">
      <div className="container-shell py-10 sm:py-14">
        <p className="text-sm font-semibold tracking-[0.16em] uppercase text-brand-700">Bechedaw.com</p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-ink">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-[#5f6f7a] leading-7">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, align = "left" }: { eyebrow?: string; title: string; subtitle?: string; align?: "left" | "center" }) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && <p className="text-sm font-semibold tracking-[0.16em] uppercase text-brand-700">{eyebrow}</p>}
      <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-ink">{title}</h2>
      {subtitle && <p className="mt-3 text-[#5f6f7a] leading-7">{subtitle}</p>}
    </div>
  );
}

export function Spinner({ className }: { className?: string }) {
  return <div className={cn("h-5 w-5 animate-spin rounded-full border-2 border-brand-200 border-t-brand-700", className)} />;
}

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-[#d8d3ca] bg-white px-6 py-12 text-center">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-700">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      </div>
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      {description && <p className="mt-2 text-sm text-[#6a7a84]">{description}</p>}
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
}

export function StatCard({ label, value, icon }: { label: string; value: string | number; icon?: React.ReactNode }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-[#6a7a84]">{label}</p>
          <p className="mt-2 font-display text-2xl font-bold text-ink">{value}</p>
        </div>
        {icon && <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">{icon}</div>}
      </div>
    </div>
  );
}
