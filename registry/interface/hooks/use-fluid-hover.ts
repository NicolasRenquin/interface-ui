"use client";

import * as React from "react";

export type FluidAxis = "x" | "y" | "xy";

export interface FluidRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface UseFluidHoverOptions {
  /** Keep the item nearest the pointer lit, so gaps never go dark. */
  nearest?: boolean;
  /** How distance is measured when `nearest` is on. */
  axis?: FluidAxis;
  /** CSS selector for the items inside the container. */
  itemSelector?: string;
}

/**
 * One highlight glides between items instead of each item lighting up on its own.
 * Spread `handlers` on a `position: relative` container and render
 * <FluidHoverHighlight rect={rect} session={session} /> inside it.
 */
export function useFluidHover<T extends HTMLElement = HTMLDivElement>({
  nearest = true,
  axis = "y",
  itemSelector = "[data-fluid-item]",
}: UseFluidHoverOptions = {}) {
  const ref = React.useRef<T>(null);
  const [rect, setRect] = React.useState<FluidRect | null>(null);
  const [activeIndex, setActiveIndex] = React.useState<number>(-1);
  const [session, setSession] = React.useState(0);
  const live = React.useRef(false);

  const items = React.useCallback(() => {
    const root = ref.current;
    if (!root) return [] as HTMLElement[];
    return Array.from(root.querySelectorAll<HTMLElement>(itemSelector)).filter(
      (el) => el.getAttribute("aria-disabled") !== "true" && !el.hasAttribute("disabled"),
    );
  }, [itemSelector]);

  const measure = React.useCallback((el: HTMLElement): FluidRect => {
    const root = ref.current!;
    const b = root.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return {
      x: r.left - b.left + root.scrollLeft,
      y: r.top - b.top + root.scrollTop,
      width: r.width,
      height: r.height,
    };
  }, []);

  const onPointerMove = React.useCallback(
    (e: React.PointerEvent) => {
      if (e.pointerType === "touch") return;
      const list = items();
      let best = -1;
      if (!nearest) {
        best = list.findIndex((el) => el.contains(e.target as Node));
      } else {
        let bd = Infinity;
        list.forEach((el, i) => {
          const r = el.getBoundingClientRect();
          const cx = Math.max(r.left, Math.min(e.clientX, r.right));
          const cy = Math.max(r.top, Math.min(e.clientY, r.bottom));
          const d =
            axis === "y"
              ? Math.abs(e.clientY - cy)
              : axis === "x"
                ? Math.abs(e.clientX - cx)
                : Math.hypot(e.clientX - cx, e.clientY - cy);
          if (d < bd) {
            bd = d;
            best = i;
          }
        });
      }
      if (best < 0) return;
      if (!live.current) {
        live.current = true;
        setSession((s) => s + 1);
      }
      setActiveIndex(best);
      setRect(measure(list[best]));
    },
    [axis, items, measure, nearest],
  );

  const onPointerLeave = React.useCallback(() => {
    live.current = false;
    setActiveIndex(-1);
    setRect(null);
  }, []);

  return {
    ref,
    rect,
    activeIndex,
    session,
    handlers: { onPointerMove, onPointerLeave },
  };
}
