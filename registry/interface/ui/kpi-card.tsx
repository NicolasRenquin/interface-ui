"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring, exit } from "@/registry/interface/lib/springs";

const gradients = {
  ember: "radial-gradient(55% 60% at 18% 92%,#ffb04a 0%,transparent 62%),radial-gradient(60% 70% at 85% 8%,#ff3d1f 0%,transparent 66%),radial-gradient(90% 90% at 50% 50%,#d8241a 0%,#4a0c08 100%)",
  lime: "radial-gradient(55% 55% at 82% 12%,#d8ff6a 0%,transparent 60%),radial-gradient(60% 70% at 15% 85%,#0d5c33 0%,transparent 70%),radial-gradient(90% 90% at 50% 45%,#2fbf62 0%,#082a18 100%)",
  ink: "radial-gradient(55% 60% at 80% 10%,#8a8a92 0%,transparent 62%),radial-gradient(60% 70% at 15% 90%,#3a3a40 0%,transparent 66%),radial-gradient(90% 90% at 50% 50%,#2a2a2e 0%,#0a0a0b 100%)",
  ocean: "radial-gradient(55% 60% at 85% 10%,#7cc4ff 0%,transparent 62%),radial-gradient(60% 70% at 15% 90%,#0b2a6b 0%,transparent 66%),radial-gradient(90% 90% at 50% 50%,#2563eb 0%,#06122e 100%)",
} as const;

export interface Kpi {
  label: string;
  value: string | number;
  /** "/ 12" style total; draws dashed progress segments. */
  total?: number;
  unit?: string;
  /** 0–100, draws a thin bar when there is no total. */
  percent?: number;
  tag?: string;
  meta?: string;
}

export interface KpiCardProps {
  /** One KPI, or several to cycle through with the round arrow. */
  data: Kpi | Kpi[];
  gradient?: keyof typeof gradients;
  className?: string;
}

/**
 * Hero KPI card. The only place colour is allowed in the monochrome system:
 * two per screen at most; use gradient="ink" for strictly monochrome projects.
 */
export function KpiCard({ data, gradient = "ember", className }: KpiCardProps) {
  const list = Array.isArray(data) ? data : [data];
  const [i, setI] = React.useState(0);
  const d = list[i];
  const filled = typeof d.value === "number" ? d.value : 0;
  return (
    <div className="relative">
      <div className={cn("group relative isolate flex min-h-[210px] flex-col overflow-hidden rounded-[22px] bg-[#151515] px-[18px] py-4 text-white", className)}>
        <div
          aria-hidden
          className="absolute -inset-1/4 -z-10 blur-[26px] saturate-[1.15] transition-transform duration-500 ease-out group-hover:-rotate-2 group-hover:scale-105"
          style={{ background: gradients[gradient] }}
        />
        <div className="flex items-center justify-between gap-2 text-[13px] font-medium">
          <span>{d.label}</span>
          {d.tag && <span className="inline-flex h-5 items-center rounded-full px-2 text-[9.5px] font-semibold uppercase tracking-[0.08em] shadow-[inset_0_0_0_1px_rgba(255,255,255,.55)]">{d.tag}</span>}
        </div>
        <div className="mt-auto whitespace-nowrap text-[76px] font-medium leading-[0.9] tracking-[-0.05em] tabular-nums">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0, transition: spring.slow }}
              exit={{ opacity: 0, y: 10, transition: exit.fast }}
            >
              {d.value}
            </motion.span>
          </AnimatePresence>
          <small className="ml-1.5 text-lg tracking-normal opacity-75">{d.total ? `/ ${d.total}` : d.unit}</small>
        </div>
        {d.total ? (
          <div className="mt-3.5 flex gap-1">
            {Array.from({ length: d.total }, (_, j) => (
              <motion.i key={`${i}-${j}`} className="h-[3px] flex-1 rounded-sm" initial={{ backgroundColor: "rgba(255,255,255,.3)" }} animate={{ backgroundColor: j < filled ? "#fff" : "rgba(255,255,255,.3)" }} transition={{ ...spring.moderate, delay: j * 0.025 }} />
            ))}
          </div>
        ) : d.percent != null ? (
          <div className="mt-3.5 h-[3px] overflow-hidden rounded-sm bg-white/30">
            <motion.div className="h-full bg-white" initial={{ width: 0 }} animate={{ width: `${d.percent}%` }} transition={spring.slow} />
          </div>
        ) : null}
        {d.meta && <p className="mt-2 truncate text-[11px] opacity-85">{d.meta}</p>}
      </div>
      {list.length > 1 && (
        <button
          type="button"
          aria-label="Indicateur suivant"
          onClick={() => setI((i + 1) % list.length)}
          className="absolute -right-3.5 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-card/90 text-foreground shadow-pop backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
        >
          <ChevronRight className="size-4" />
        </button>
      )}
    </div>
  );
}

export function StatPill({ icon, label, value, unit, className }: { icon: React.ReactNode; label: string; value: React.ReactNode; unit?: string; className?: string }) {
  return (
    <div className={cn("inline-flex h-[46px] shrink-0 items-center gap-2.5 rounded-control bg-card pl-1.5 pr-4.5 shadow-surface", className)}>
      <span className="grid size-[34px] place-items-center rounded-full bg-muted [&_svg]:size-4">{icon}</span>
      <span>
        <small className="block text-[9.5px] font-medium uppercase leading-none tracking-[0.07em] text-muted-foreground">{label}</small>
        <b className="block text-[17px] font-semibold leading-tight tracking-[-0.02em] tabular-nums">
          {value}
          {unit && <em className="ml-0.5 text-[11px] font-medium not-italic text-muted-foreground">{unit}</em>}
        </b>
      </span>
    </div>
  );
}
