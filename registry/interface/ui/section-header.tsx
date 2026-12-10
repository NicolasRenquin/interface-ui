import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Eyebrow in caps, 24px title, optional grey info pill on the right. */
export function SectionHeader({ eyebrow, title, action, className }: { eyebrow?: string; title: React.ReactNode; action?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex w-full items-end justify-between gap-3", className)}>
      <div>
        {eyebrow && <div className="text-[11.5px] font-medium uppercase tracking-[0.05em] text-muted-foreground">{eyebrow}</div>}
        <h3 className="mt-0.5 text-2xl font-semibold leading-7 tracking-[-0.022em]">{title}</h3>
      </div>
      {action}
    </div>
  );
}

export const InfoPill = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(({ className, children, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    className={cn("inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-control bg-muted pl-1 pr-3 text-[12.5px] font-semibold transition-colors hover:bg-muted/80", className)}
    {...props}
  >
    <i className="grid size-5 place-items-center rounded-full bg-foreground/12 text-[11px] font-bold not-italic">i</i>
    {children}
  </button>
));
InfoPill.displayName = "InfoPill";

/** "1 sur 3 trimestres" with ghost arrows. */
export function CarouselNav({ index, total, noun, onPrev, onNext, className }: { index: number; total: number; noun: string; onPrev: () => void; onNext: () => void; className?: string }) {
  const btn = "grid size-7 place-items-center rounded-control transition-colors hover:bg-accent disabled:opacity-35";
  return (
    <div className={cn("flex w-full items-center justify-between gap-3 text-xs font-medium uppercase tracking-[0.05em] text-muted-foreground", className)}>
      <span>
        {index + 1} sur {total} {noun}
      </span>
      <span className="flex gap-0.5 text-foreground">
        <button type="button" className={btn} aria-label="Précédent" disabled={index === 0} onClick={onPrev}>
          <ChevronLeft className="size-4" />
        </button>
        <button type="button" className={btn} aria-label="Suivant" disabled={index === total - 1} onClick={onNext}>
          <ChevronRight className="size-4" />
        </button>
      </span>
    </div>
  );
}

/** Display title in two weights: "Opérations" + muted "aperçu". */
export function DisplayTitle({ children, muted, className }: { children: React.ReactNode; muted?: React.ReactNode; className?: string }) {
  return (
    <h1 className={cn("text-[clamp(40px,7vw,68px)] font-medium leading-[0.95] tracking-[-0.045em]", className)}>
      {children} {muted && <span className="font-normal text-muted-foreground/60">{muted}</span>}
    </h1>
  );
}
