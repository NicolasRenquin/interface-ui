import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex h-[22px] items-center gap-1.5 whitespace-nowrap rounded-control px-2.5 text-xs font-medium",
  {
    variants: {
      variant: {
        neutral: "bg-muted text-foreground",
        solid: "bg-primary text-primary-foreground",
        outline: "shadow-[inset_0_0_0_1px_var(--input)]",
        brand: "bg-brand/12 text-brand",
        success: "bg-success/13 text-success",
        destructive: "bg-destructive/12 text-destructive",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

export function Badge({ className, variant, ...props }: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

const dot = { success: "bg-success", warning: "bg-warning", danger: "bg-destructive", neutral: "bg-muted-foreground/60" } as const;

/** A status is always a dot AND a word, never colour alone. */
export function Status({ tone = "neutral", className, children }: { tone?: keyof typeof dot; className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex h-[22px] items-center gap-1.5 whitespace-nowrap rounded-control bg-card px-2.5 text-xs font-medium shadow-[inset_0_0_0_1px_var(--input)]", className)}>
      <i className={cn("size-1.5 rounded-full", dot[tone])} />
      {children}
    </span>
  );
}

/** Counter pill: `active` for the selected tab, `brand` for a number that needs action. */
export function Count({ active, brand, className, children }: { active?: boolean; brand?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-grid h-[18px] min-w-[18px] place-items-center rounded-full px-1.5 text-[11px] font-semibold leading-none tabular-nums transition-colors duration-200",
        active ? "bg-primary text-primary-foreground" : brand ? "bg-brand text-brand-foreground" : "bg-muted text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Tag({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("inline-flex h-[22px] items-center whitespace-nowrap rounded-[calc(var(--radius-item)-2px)] bg-muted px-2 text-xs", className)} {...props} />;
}

export { badgeVariants };
