/**
 * NASA Graphics Standards Manual-inspired section separator
 * Clean, precise, functional - non-decorative structural lines
 */
import { cn } from "@/lib/utils";

interface SectionSeparatorProps {
  className?: string;
  variant?: "primary" | "secondary" | "accent";
  showLabel?: boolean;
  label?: string;
}

export const SectionSeparator = ({
  className,
  variant = "primary",
  showLabel = false,
  label,
}: SectionSeparatorProps) => {
  const variantStyles = {
    primary: "bg-border",
    secondary: "bg-pool-tiles/30",
    accent: "bg-pool-tiles",
  };

  return (
    <div className={cn("relative w-full", className)}>
      {/* Main horizontal line - 2px for NASA precision */}
      <div className={cn("h-0.5 w-full", variantStyles[variant])} />
      
      {/* Optional label with background mask to prevent text intersection */}
      {showLabel && label && (
        <div className="absolute left-8 top-1/2 -translate-y-1/2 px-4 bg-background">
          <span className="font-body text-xs text-warm-cream/40 tracking-[0.2em] uppercase">
            {label}
          </span>
        </div>
      )}
    </div>
  );
};

/**
 * Vertical section line - for grid column divisions
 */
interface VerticalSeparatorProps {
  className?: string;
  position?: "left" | "center" | "right";
}

export const VerticalSeparator = ({
  className,
  position = "left",
}: VerticalSeparatorProps) => {
  const positionStyles = {
    left: "left-0",
    center: "left-1/2 -translate-x-1/2",
    right: "right-0",
  };

  return (
    <div
      className={cn(
        "absolute top-0 h-full w-0.5 bg-border",
        positionStyles[position],
        className
      )}
    />
  );
};

export default SectionSeparator;
