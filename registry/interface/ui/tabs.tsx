"use client";

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/interface/lib/springs";
import { useFluidHover } from "@/registry/interface/hooks/use-fluid-hover";
import { FluidHoverHighlight } from "@/registry/interface/ui/fluid-hover";
import { Count } from "@/registry/interface/ui/badge";

export interface TabItem {
  value: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  count?: number;
}

type Variant = "pill" | "ink" | "line" | "display" | "nav";

const styles: Record<Variant, { list: string; tab: string; on: string; ind: string; fluid: boolean }> = {
  pill: { list: "rounded-control bg-muted p-[3px]", tab: "h-[30px] px-3 text-[13px] text-muted-foreground hover:text-foreground rounded-control", on: "font-medium text-foreground", ind: "inset-y-0 rounded-control bg-card shadow-surface", fluid: true },
  ink: { list: "rounded-control bg-card p-[3px] shadow-surface", tab: "h-[26px] px-2.5 text-[12.5px] text-muted-foreground hover:text-foreground rounded-control", on: "font-medium text-primary-foreground", ind: "inset-y-0 rounded-control bg-primary", fluid: true },
  line: { list: "gap-1 border-b border-border", tab: "h-[34px] mb-1 px-3 text-[13px] text-muted-foreground hover:text-foreground rounded-[var(--radius-item)]", on: "font-medium text-foreground", ind: "-bottom-[5px] h-0.5 rounded-full bg-foreground", fluid: true },
  display: { list: "w-full gap-[26px] shadow-[inset_0_-3px_0_var(--border)]", tab: "pb-[11px] text-[19px] font-semibold tracking-[-0.012em] text-muted-foreground/60 hover:text-muted-foreground", on: "text-foreground", ind: "bottom-0 h-[3px] bg-foreground", fluid: false },
  nav: { list: "gap-[22px]", tab: "pb-[9px] pt-1.5 text-[13.5px] font-semibold text-foreground hover:text-muted-foreground", on: "", ind: "bottom-0 h-[3px] bg-foreground", fluid: false },
};

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: Variant;
  fill?: boolean;
  className?: string;
}

/** Segmented, line, editorial (display) and header-nav tabs. The indicator glides on spring.moderate. */
export function Tabs({ items, value, defaultValue, onValueChange, variant = "pill", fill, className }: TabsProps) {
  const [inner, setInner] = React.useState(defaultValue ?? items[0]?.value);
  const current = value ?? inner;
  const id = React.useId();
  const s = styles[variant];
  const fh = useFluidHover<HTMLDivElement>({ axis: "x", itemSelector: "[role=tab]" });
  const select = (v: string) => {
    setInner(v);
    onValueChange?.(v);
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const i = items.findIndex((t) => t.value === current);
    const n = items[(i + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length];
    select(n.value);
    (e.currentTarget.querySelector(`[data-value="${n.value}"]`) as HTMLElement | null)?.focus();
  };
  return (
    <div
      ref={fh.ref}
      role="tablist"
      onKeyDown={onKey}
      {...(s.fluid ? fh.handlers : {})}
      className={cn("relative flex max-w-full items-center overflow-x-auto [scrollbar-width:none]", fill ? "w-full" : "w-fit", s.list, className)}
    >
      {s.fluid && <FluidHoverHighlight rect={fh.rect} session={fh.session} className={variant === "line" ? "" : "rounded-control"} />}
      {items.map((t) => {
        const on = t.value === current;
        return (
          <button
            key={t.value}
            role="tab"
            type="button"
            data-value={t.value}
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            onClick={() => select(t.value)}
            className={cn("relative z-[1] inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-ring", fill && "flex-1", s.tab, on && s.on)}
          >
            {on && <motion.span layoutId={`${id}-ind`} transition={spring.moderate} className={cn("absolute inset-x-0 -z-[1]", s.ind)} />}
            {t.icon}
            {t.label}
            {t.count != null && !(fill && !on) && <Count active={on}>{t.count}</Count>}
          </button>
        );
      })}
    </div>
  );
}
