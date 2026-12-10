"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring, exit } from "@/registry/interface/lib/springs";

export interface Filter {
  id: string;
  field: string;
  operator: string;
  value: string;
}

export interface FilterChipsProps {
  filters: Filter[];
  onRemove: (id: string) => void;
  onClear?: () => void;
  /** Rendered as the dashed "Ajouter un filtre" chip; wrap it in your own menu. */
  addSlot?: React.ReactNode;
  className?: string;
}

/** Active filters read like sentences: field and operator muted, value strong. */
export function FilterChips({ filters, onRemove, onClear, addSlot, className }: FilterChipsProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <AnimatePresence initial={false} mode="popLayout">
        {filters.map((f) => (
          <motion.span
            key={f.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1, transition: spring.moderate }}
            exit={{ opacity: 0, scale: 0.9, transition: exit.fast }}
            className="inline-flex h-7 items-center gap-1 whitespace-nowrap rounded-control bg-card pl-2.5 pr-1 text-[12.5px] text-muted-foreground shadow-surface"
          >
            {f.field} <span>{f.operator}</span> <b className="font-medium text-foreground">{f.value}</b>
            <button
              type="button"
              aria-label={`Retirer le filtre ${f.field}`}
              onClick={() => onRemove(f.id)}
              className="grid size-5 place-items-center rounded-full transition-colors hover:bg-accent hover:text-foreground"
            >
              <X className="size-3" />
            </button>
          </motion.span>
        ))}
      </AnimatePresence>
      {addSlot}
      {onClear && filters.length > 0 && (
        <button type="button" onClick={onClear} className="text-[12.5px] font-medium text-foreground underline decoration-input underline-offset-[3px] hover:decoration-foreground">
          Tout effacer
        </button>
      )}
    </div>
  );
}

export const AddFilterChip = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, children = "Ajouter un filtre", ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      className={cn("inline-flex h-7 items-center gap-1.5 rounded-control border border-dashed border-input px-2.5 text-[12.5px] text-muted-foreground transition-colors hover:bg-card hover:text-foreground", className)}
      {...props}
    >
      <Plus className="size-3" />
      {children}
    </button>
  ),
);
AddFilterChip.displayName = "AddFilterChip";
