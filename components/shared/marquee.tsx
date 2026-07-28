"use client";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  reverse?: boolean;
  className?: string;
}

/**
 * Infinite horizontal marquee of pill items (CSS animation, GPU-friendly).
 */
export function Marquee({ items, reverse = false, className }: MarqueeProps) {
  const doubled = [...items, ...items];
  return (
    <div className={cn("mask-fade-x relative flex overflow-hidden", className)}>
      <div
        className={cn(
          "flex shrink-0 items-center gap-3 pr-3 animate-marquee",
          reverse && "[animation-direction:reverse]"
        )}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="whitespace-nowrap rounded-full border border-border bg-card/60 px-4 py-2 text-sm text-muted-foreground backdrop-blur"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
