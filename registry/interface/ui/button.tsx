"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex shrink-0 select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-control font-medium transition-[background-color,box-shadow,transform,color] duration-150 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary/88",
        secondary: "bg-card text-foreground shadow-surface hover:bg-accent",
        tertiary: "bg-muted text-foreground hover:bg-muted/80",
        ghost: "text-foreground hover:bg-accent",
        outline: "text-foreground shadow-[inset_0_0_0_1px_var(--input)] hover:shadow-[inset_0_0_0_1px_var(--muted-foreground)]",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
      },
      size: {
        default: "h-[34px] px-3.5 text-[13.5px]",
        compact: "h-7 px-2.5 text-[12.5px]",
        lg: "h-10 px-4.5 text-sm",
        icon: "size-[34px]",
        "icon-compact": "size-7",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  /** Small accent dot in the corner (unread, new). */
  dot?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild, loading, leadingIcon, trailingIcon, dot, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading ? <Loader2 className="animate-spin" /> : leadingIcon}
        {children}
        {trailingIcon}
        {dot && <span className="absolute right-[7px] top-1.5 size-[7px] rounded-full bg-brand ring-2 ring-card" />}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
