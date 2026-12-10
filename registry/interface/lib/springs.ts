import type { Transition } from "motion/react";

/**
 * Interface UI springs (from Fluid Functionalism).
 * fast: hover, focus, checkbox, tooltip, table rows
 * moderate: tabs indicator, dropdown, switch, accordion, drawer
 * slow: dialog, KPI cards, reveals
 * Exits are one tier faster than entrances.
 */
export const spring = {
  fast: { type: "spring", duration: 0.08, bounce: 0 },
  moderate: { type: "spring", duration: 0.16, bounce: 0 },
  slow: { type: "spring", duration: 0.24, bounce: 0.12 },
} satisfies Record<string, Transition>;

export const exit = {
  fast: { type: "spring", duration: 0.06, bounce: 0 },
  moderate: { type: "spring", duration: 0.12, bounce: 0 },
  slow: { type: "spring", duration: 0.16, bounce: 0 },
} satisfies Record<string, Transition>;
