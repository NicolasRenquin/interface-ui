// Local copy of shadcn's `cn` helper so the registry typechecks in this repo.
// Consumers get their own via the `utils` registry dependency.
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
