import type { CSSProperties } from "react";

export function ProgressMeter({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3 text-xs font-black uppercase tracking-[0.12em] text-[color:var(--muted)]">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full border border-[color:var(--line)] bg-[#efe5cf]">
        <div className="meter-fill h-full rounded-full bg-gradient-to-r from-[color:var(--green)] via-[color:var(--gold)] to-[color:var(--blue)]" style={{ "--progress": `${value}%` } as CSSProperties} />
      </div>
    </div>
  );
}
