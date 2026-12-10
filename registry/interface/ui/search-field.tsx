import * as React from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SearchFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Query tokens shown before the text, e.g. [{ key: "amount", value: ">1000" }]. */
  tokens?: { key: string; value: string }[];
  /** Keyboard hint on the right, e.g. "⌘K". Hidden on small screens. */
  shortcut?: string;
  size?: "default" | "lg";
}

export const SearchField = React.forwardRef<HTMLInputElement, SearchFieldProps>(
  ({ tokens, shortcut, size = "default", className, ...props }, ref) => (
    <label
      className={cn(
        "flex min-w-0 items-center gap-2 rounded-control bg-card px-3 text-muted-foreground/70 shadow-surface transition-shadow duration-150 focus-within:shadow-[0_0_0_1px_var(--muted-foreground),0_0_0_4px_color-mix(in_srgb,var(--ring)_18%,transparent)]",
        size === "lg" ? "h-10" : "h-[34px]",
        className,
      )}
    >
      <Search className="size-4 shrink-0" />
      {tokens?.map((t) => (
        <span key={t.key} className="inline-flex h-5 shrink-0 items-center gap-1 rounded-md bg-muted px-1.5 font-mono text-[11px] text-muted-foreground">
          {t.key}: <b className="font-medium text-foreground">{t.value}</b>
        </span>
      ))}
      <input ref={ref} type="search" className="h-full min-w-0 flex-1 bg-transparent text-[13.5px] text-foreground outline-none placeholder:text-muted-foreground/70" {...props} />
      {shortcut && (
        <kbd className="hidden h-5 min-w-5 place-items-center rounded-md border border-border bg-card px-1.5 font-mono text-[11px] text-muted-foreground sm:inline-grid">{shortcut}</kbd>
      )}
    </label>
  ),
);
SearchField.displayName = "SearchField";
