import { brandIcons, type BrandIconName } from "@/data/brand-icons";
import { cn } from "@/lib/utils";

export function BrandIcon({ name, className }: { name: BrandIconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("size-6", className)}>
      <path d={brandIcons[name]} />
    </svg>
  );
}
