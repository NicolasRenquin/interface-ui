"use client";

import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { spring, exit } from "@/registry/interface/lib/springs";
import type { FluidRect } from "@/registry/interface/hooks/use-fluid-hover";

export interface FluidHoverHighlightProps {
  rect: FluidRect | null;
  /** Changes each time the pointer enters; the first frame of a session snaps into place. */
  session: number;
  className?: string;
}

export function FluidHoverHighlight({ rect, session, className }: FluidHoverHighlightProps) {
  return (
    <AnimatePresence>
      {rect && (
        <motion.div
          key={session}
          aria-hidden
          className={cn("pointer-events-none absolute left-0 top-0 z-0 rounded-[var(--radius-item)] bg-accent", className)}
          initial={{ opacity: 0, x: rect.x, y: rect.y, width: rect.width, height: rect.height }}
          animate={{ opacity: 1, x: rect.x, y: rect.y, width: rect.width, height: rect.height }}
          exit={{ opacity: 0, transition: exit.fast }}
          transition={spring.fast}
        />
      )}
    </AnimatePresence>
  );
}
