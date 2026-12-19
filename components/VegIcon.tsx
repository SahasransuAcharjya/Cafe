import React from "react";

interface VegIconProps {
  className?: string;
  size?: "sm" | "md";
}

export function VegIcon({ className = "", size = "sm" }: VegIconProps) {
  const outer = size === "md" ? "h-5 w-5 rounded-[4px]" : "h-4 w-4 rounded-[3px]";
  const inner = size === "md" ? "h-2.5 w-2.5" : "h-2 w-2";

  return (
    <span
      role="img"
      aria-label="100% Pure Vegetarian"
      title="100% Pure Vegetarian"
      className={`inline-flex shrink-0 items-center justify-center border-[1.5px] border-[#2E7D32] bg-[#FFFDF9] ${outer} ${className}`}
    >
      <span className={`rounded-full bg-[#2E7D32] ${inner}`} />
    </span>
  );
}
