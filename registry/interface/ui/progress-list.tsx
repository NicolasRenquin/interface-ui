"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/interface/lib/springs";
import { useFluidHover } from "@/registry/interface/hooks/use-fluid-hover";

export interface ProgressItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  meta: string;
  /** 0–100; omit or set running=false for idle items. */
  progress?: number;
  running?: boolean;
  onSelect?: () => void;
}

/** White pill rows on a grey panel: black icon, thin progress, arrow that lights up on hover. */
export function ProgressList({ items, className }: { items: ProgressItem[]; className?: string }) {
  const fh = useFluidHover<HTMLDivElement>({ itemSelector: "[data-fluid-item]" });
  return (
    <div ref={fh.ref} {...fh.handlers} className={cn("relative flex flex-col gap-1.5", className)}>
      {items.map((it, i) => {
        const lit = fh.activeIndex === i;
        return (
          <button
            key={it.id}
            type="button"
            data-fluid-item
            onClick={it.onSelect}
            className={cn(
              "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3.5 rounded-control bg-card py-[7px] pl-[7px] pr-2 text-left shadow-surface transition-shadow duration-150 sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.3fr)_auto]",
              lit && "shadow-pop",
            )}
          >
            <span className="row-span-2 grid size-[34px] place-items-center rounded-full bg-primary text-primary-foreground sm:row-span-1 [&_svg]:size-4">{it.icon}</span>
            <span className="min-w-0">
              <b className="block truncate text-[13px] font-semibold leading-4">{it.title}</b>
              <small className="whitespace-nowrap text-[11px] text-muted-foreground">{it.meta}</small>
            </span>
            <span className="col-start-2 sm:col-start-auto">
              <small className="flex items-center gap-1.5 text-[10.5px] text-muted-foreground">
                <i className={cn("size-[5px] rounded-full", it.running ? "animate-pulse bg-destructive" : "bg-muted-foreground/50")} />
                {it.running ? `En cours · ${it.progress ?? 0} %` : "En attente"}
              </small>
              <span className="mt-1.5 block h-1 overflow-hidden rounded-sm bg-border">
                <motion.span className="block h-full rounded-sm bg-foreground" initial={{ width: 0 }} animate={{ width: `${it.progress ?? 0}%` }} transition={{ ...spring.slow, delay: 0.1 + i * 0.06 }} />
              </span>
            </span>
            <span className={cn("row-span-2 grid size-[30px] place-items-center rounded-full bg-muted text-muted-foreground transition-all duration-150 sm:row-span-1", lit && "translate-x-0.5 bg-primary text-primary-foreground")}>
              <ChevronRight className="size-4" />
            </span>
          </button>
        );
      })}
    </div>
  );
}
