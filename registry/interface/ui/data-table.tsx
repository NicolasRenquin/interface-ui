"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ChevronDown, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring, exit } from "@/registry/interface/lib/springs";
import { useFluidHover } from "@/registry/interface/hooks/use-fluid-hover";
import { FluidHoverHighlight } from "@/registry/interface/ui/fluid-hover";

export interface Column<R> {
  key: string;
  header: React.ReactNode;
  cell: (row: R) => React.ReactNode;
  /** Value used for sorting; enables sorting when present. */
  sortValue?: (row: R) => string | number;
  align?: "left" | "right";
  /** Draw a vertical rule before this column (groups numeric columns). */
  divider?: boolean;
  /** Hide below this container width (tablet). */
  hideBelow?: "sm" | "md" | "lg";
}

export interface DataTableProps<R extends { id: string | number }> {
  columns: Column<R>[];
  rows: R[];
  selectable?: boolean;
  /** Content shown when a row is opened; one row open at a time. */
  renderDetail?: (row: R) => React.ReactNode;
  /** Shown above the table while rows are selected. */
  bulkActions?: (selected: R[]) => React.ReactNode;
  rowActions?: (row: R) => React.ReactNode;
  footer?: React.ReactNode;
  initialSort?: { key: string; desc?: boolean };
  className?: string;
}

const hide = { sm: "max-sm:hidden", md: "max-md:hidden", lg: "max-lg:hidden" } as const;

/**
 * Leaderboard-style table: caps headers on a 2px ink rule, thin row rules,
 * fluid row hover, selection, animated sorting and expandable rows.
 */
export function DataTable<R extends { id: string | number }>({ columns, rows, selectable, renderDetail, bulkActions, rowActions, footer, initialSort, className }: DataTableProps<R>) {
  const [sort, setSort] = React.useState(initialSort);
  const [selected, setSelected] = React.useState<Set<R["id"]>>(new Set());
  const [open, setOpen] = React.useState<R["id"] | null>(null);
  const fh = useFluidHover<HTMLDivElement>({ itemSelector: "tbody tr[data-row]" });

  const sorted = React.useMemo(() => {
    const col = columns.find((c) => c.key === sort?.key);
    if (!col?.sortValue) return rows;
    const v = col.sortValue;
    return [...rows].sort((a, b) => {
      const x = v(a), y = v(b);
      const c = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), "fr");
      return sort?.desc ? -c : c;
    });
  }, [rows, columns, sort]);

  const all = rows.length > 0 && selected.size === rows.length;
  const some = selected.size > 0 && !all;
  const toggle = (id: R["id"]) => setSelected((s) => {
    const n = new Set(s);
    n.has(id) ? n.delete(id) : n.add(id);
    return n;
  });
  const colCount = columns.length + (selectable ? 1 : 0) + (renderDetail ? 1 : 0) + (rowActions ? 1 : 0);
  const th = "h-[38px] whitespace-nowrap border-b-2 border-foreground px-3 text-left text-[11px] font-medium uppercase tracking-[0.04em] text-muted-foreground";
  const td = "relative z-[1] h-[46px] whitespace-nowrap border-b border-border px-3";

  return (
    <div className={cn("w-full overflow-hidden rounded-2xl bg-card shadow-surface", className)}>
      <AnimatePresence>
        {bulkActions && selected.size > 0 && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1, transition: spring.moderate }} exit={{ height: 0, opacity: 0, transition: exit.moderate }} className="overflow-hidden border-b border-border">
            <div className="flex items-center gap-2 py-2 pl-3.5 pr-2 text-[13px]">
              <b className="mr-auto font-medium">{selected.size} sélectionné{selected.size > 1 ? "s" : ""}</b>
              {bulkActions(rows.filter((r) => selected.has(r.id)))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div ref={fh.ref} {...fh.handlers} className="relative overflow-x-auto">
        <FluidHoverHighlight rect={fh.rect} session={fh.session} className="rounded-none bg-accent" />
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr>
              {selectable && (
                <th className={cn(th, "w-px")}>
                  <input type="checkbox" aria-label="Tout sélectionner" className="size-4 accent-[var(--primary)]" checked={all} ref={(el) => { if (el) el.indeterminate = some; }} onChange={() => setSelected(all ? new Set() : new Set(rows.map((r) => r.id)))} />
                </th>
              )}
              {columns.map((c) => {
                const active = sort?.key === c.key;
                return (
                  <th
                    key={c.key}
                    aria-sort={active ? (sort?.desc ? "descending" : "ascending") : undefined}
                    onClick={c.sortValue ? () => setSort({ key: c.key, desc: active ? !sort?.desc : false }) : undefined}
                    className={cn(th, c.align === "right" && "text-right", c.sortValue && "cursor-pointer select-none hover:text-foreground", active && "text-foreground", c.divider && "shadow-[inset_1px_0_0_var(--border)]", c.hideBelow && hide[c.hideBelow])}
                  >
                    {c.header}
                    {c.sortValue && (active ? <ArrowDown className={cn("ml-1 inline size-3 transition-transform duration-200", !sort?.desc && "rotate-180")} /> : <ChevronsUpDown className="ml-1 inline size-3" />)}
                  </th>
                );
              })}
              {renderDetail && <th className={cn(th, "w-px")} />}
              {rowActions && <th className={cn(th, "w-px")} />}
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => {
              const isOpen = open === r.id;
              const isSel = selected.has(r.id);
              return (
                <React.Fragment key={r.id}>
                  <motion.tr
                    layout="position"
                    transition={spring.moderate}
                    data-row
                    aria-expanded={renderDetail ? isOpen : undefined}
                    onClick={renderDetail ? (e) => { if (!(e.target as HTMLElement).closest("input,button,a,label")) setOpen(isOpen ? null : r.id); } : undefined}
                    className={cn(renderDetail && "cursor-pointer", isSel && "[&>td]:bg-foreground/[0.035]")}
                  >
                    {selectable && (
                      <td className={cn(td, "w-px", isOpen && "border-transparent")}>
                        <input type="checkbox" aria-label="Sélectionner" className="size-4 accent-[var(--primary)]" checked={isSel} onChange={() => toggle(r.id)} />
                      </td>
                    )}
                    {columns.map((c) => (
                      <td key={c.key} className={cn(td, c.align === "right" && "text-right tabular-nums", c.divider && "shadow-[inset_1px_0_0_var(--border)]", c.hideBelow && hide[c.hideBelow], isOpen && "border-transparent")}>
                        {c.cell(r)}
                      </td>
                    ))}
                    {renderDetail && (
                      <td className={cn(td, "w-px", isOpen && "border-transparent")}>
                        <ChevronDown className={cn("size-4 text-muted-foreground transition-transform duration-200", isOpen && "rotate-180 text-foreground")} />
                      </td>
                    )}
                    {rowActions && <td className={cn(td, "w-px", isOpen && "border-transparent")}>{rowActions(r)}</td>}
                  </motion.tr>
                  {renderDetail && (
                    <tr>
                      <td colSpan={colCount} className={cn("p-0", isOpen && "border-b border-border")}>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1, transition: spring.moderate }} exit={{ height: 0, opacity: 0, transition: exit.moderate }} className="sticky left-0 overflow-hidden">
                              <div className="mx-2 mb-2.5 rounded-xl bg-background px-[18px] pb-4 pt-3.5">{renderDetail(r)}</div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
      {footer && <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-3 py-2.5 text-[12.5px] text-muted-foreground">{footer}</div>}
    </div>
  );
}

export interface PeriodGridProps {
  periods: string[];
  rows: { label: string; values: (number | null)[]; strong?: boolean; signed?: boolean }[];
  /** Index of the current period (black) — the previous one is dark grey. */
  current?: number;
  /** Insert subtotal columns after these indices, e.g. [5, 11] with labels. */
  subtotals?: { after: number; label: string }[];
  format?: (v: number) => string;
}

/** Scorecard-style period grid: current period in black, previous in dark grey, subtotals on grey. */
export function PeriodGrid({ periods, rows, current, subtotals = [], format = (v) => v.toLocaleString("fr-BE") }: PeriodGridProps) {
  const cells = (vals: (number | null)[], render: (v: number | null, i: number) => React.ReactNode, sub: (from: number, to: number) => React.ReactNode) => {
    const out: React.ReactNode[] = [];
    let from = 0;
    vals.forEach((v, i) => {
      out.push(render(v, i));
      const s = subtotals.find((x) => x.after === i);
      if (s) { out.push(sub(from, i + 1)); from = i + 1; }
    });
    return out;
  };
  const tone = (i: number) => (i === current ? "bg-primary text-primary-foreground font-semibold" : current != null && i === current - 1 ? "bg-primary/70 text-primary-foreground font-semibold" : "");
  const cell = "h-[30px] whitespace-nowrap border-b border-border px-[7px] text-center";
  const first = "pl-0 text-left text-[11px] font-medium uppercase tracking-[0.04em] text-muted-foreground min-w-[74px]";
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-xs tabular-nums">
        <thead>
          <tr>
            <th className={cn(cell, first)} />
            {cells(periods.map(() => null), (_, i) => <th key={i} className={cn(cell, "font-normal text-muted-foreground", tone(i))}>{periods[i]}</th>, (f) => <th key={`s${f}`} className={cn(cell, "bg-foreground/5 font-semibold")}>{subtotals.find((s) => s.after >= f)?.label}</th>)}
            {subtotals.length > 0 && <th className={cn(cell, "bg-foreground/5 font-semibold")}>Total</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const fmt = (v: number | null) => v == null ? "–" : r.signed ? <span className={v < 0 ? "font-semibold text-destructive" : "font-semibold text-success"}>{v < 0 ? "−" : "+"}{format(Math.abs(v))}</span> : format(v);
            const sum = (a: number, b: number) => r.values.slice(a, b).reduce<number>((s, v) => s + (v ?? 0), 0);
            return (
              <tr key={r.label}>
                <td className={cn(cell, first, r.strong && "font-semibold text-foreground")}>{r.label}</td>
                {cells(r.values, (v, i) => <td key={i} className={cn(cell, tone(i), "[&_span]:text-inherit")}>{fmt(v)}</td>, (f, t) => <td key={`s${f}`} className={cn(cell, "bg-foreground/5 font-semibold")}>{fmt(sum(f, t))}</td>)}
                {subtotals.length > 0 && <td className={cn(cell, "bg-foreground/5 font-semibold")}>{fmt(sum(0, r.values.length))}</td>}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
