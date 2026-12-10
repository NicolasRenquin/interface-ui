"use client";

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/interface/lib/springs";

export interface PillBarChartProps {
  data: { label: string; value: number }[];
  /** Index of the bar drawn in black. Uncontrolled if omitted. */
  activeIndex?: number;
  onActiveChange?: (index: number) => void;
  formatValue?: (v: number) => string;
  height?: number;
  className?: string;
}

/** White pill bars that grow in on spring.slow; the chosen value is black. No grid, no axis. */
export function PillBarChart({ data, activeIndex, onActiveChange, formatValue = String, height = 190, className }: PillBarChartProps) {
  const [inner, setInner] = React.useState(data.length - 2);
  const active = activeIndex ?? inner;
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className={cn("flex items-end gap-2", className)} style={{ height }}>
      {data.map((d, i) => {
        const on = i === active;
        return (
          <button
            key={d.label}
            type="button"
            title={formatValue(d.value)}
            aria-label={`${d.label} : ${formatValue(d.value)}`}
            aria-pressed={on}
            onClick={() => {
              setInner(i);
              onActiveChange?.(i);
            }}
            className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5"
          >
            <motion.span
              className={cn("block w-full max-w-[34px] rounded-full shadow-surface transition-colors duration-200", on ? "bg-primary" : "bg-card group-hover:bg-accent")}
              initial={{ height: 0 }}
              animate={{ height: `${(d.value / max) * 88}%` }}
              transition={{ ...spring.slow, delay: i * 0.045 }}
            />
            <span className={cn("text-[10px] tabular-nums text-muted-foreground", on && "font-semibold text-foreground")}>{d.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export interface StackedBarProps {
  data: { label: string; value: number; color: string }[];
  className?: string;
}

/** Three segments at most, legend with dots and right-aligned percentages. */
export function StackedBar({ data, className }: StackedBarProps) {
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <div className={className}>
      <div className="my-3 flex h-1.5 gap-[3px]">
        {data.map((d) => (
          <motion.i key={d.label} className="rounded-sm" style={{ background: d.color }} initial={{ flexGrow: 0 }} animate={{ flexGrow: d.value }} transition={spring.slow} />
        ))}
      </div>
      <ul className="text-xs">
        {data.map((d) => (
          <li key={d.label} className="flex items-center gap-2 border-b border-input py-1.5 last:border-0">
            <i className="size-[7px] rounded-full" style={{ background: d.color }} />
            {d.label}
            <span className="ml-auto tabular-nums text-muted-foreground">{Math.round((d.value / total) * 100)} %</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
