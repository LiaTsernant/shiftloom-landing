import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// cn() is the standard helper for building Tailwind class strings conditionally.
// clsx handles conditionals like cn("base", isActive && "active", { hidden: !show })
// twMerge resolves conflicting Tailwind classes (e.g. "p-2 p-4" → "p-4").
// Usage: className={cn("base-class", condition && "extra-class")}
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
