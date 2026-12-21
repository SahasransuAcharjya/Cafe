"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { MenuCategoryId } from "@/data/menu";

interface CategoryMeta {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
}

const CATEGORY_META: CategoryMeta[] = [
  {
    id: "hot-beverages",
    label: "HOT BREWS",
    subtitle: "Small-batch espresso & pours",
  },
  {
    id: "cold-beverages",
    label: "COLD BEVERAGES",
    subtitle: "Chilled coffee, shakes & botanical coolers",
  },
  {
    id: "fast-food",
    label: "FAST FOOD",
    subtitle: "Crisp burgers, flaky rolls & oven-baked bites",
  },
  {
    id: "snacks",
    label: "SNACKS",
    subtitle: "Sharing platters & savory evening plates",
  },
];

// Dynamically load WebGL showcase client-side only so SSR never touches WebGL APIs
const Cafe3DShowcase = dynamic(
  () => import("@/components/Cafe3DShowcase").then((mod) => mod.Cafe3DShowcase),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="flex h-full w-full items-center justify-center"
      >
        <span className="h-px w-8 bg-[#C6922B]/40" />
      </div>
    ),
  }
);

export interface MorphingCenterpieceProps {
  activeCategory: MenuCategoryId;
  className?: string;
}

export function MorphingCenterpiece({
  activeCategory,
  className = "",
}: MorphingCenterpieceProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  // Passive scroll listener throttled with rAF for smooth 0 -> 1 rotation tracking
  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className={`glass-panel rounded-sm p-2 sm:p-2.5 ${className}`}>
      <figure className="relative w-full overflow-hidden rounded-[2px] border border-[#C6922B]/25 aspect-[4/3] lg:aspect-[4/5]">
        {/* Very subtle top-right micro-hint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-3 z-20 sm:right-4 sm:top-3.5"
        >
          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A6F1B]/80">
            Scroll to rotate
          </span>
        </div>

        {/* Live transparent 3D showcase */}
        <div className="absolute inset-0 z-10">
          <Cafe3DShowcase
            activeCategory={activeCategory}
            scrollProgress={scrollProgress}
          />
        </div>

        {/* Subtle bottom gradient wash for crisp espresso legibility over the 3D base */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/3 bg-gradient-to-t from-[#FAF6F0]/80 via-[#FAF6F0]/30 to-transparent"
        />

        {/* Cross-fading bottom-left editorial category caption */}
        {CATEGORY_META.map((meta) => {
          const isActive = meta.id === activeCategory;
          return (
            <figcaption
              key={meta.id}
              aria-hidden={!isActive}
              className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 p-4 transition-opacity duration-300 ease-out sm:p-5 ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9A6F1B] sm:text-[11px]">
                {meta.label}
              </p>
              <p className="mt-0.5 font-serif text-lg italic leading-snug text-[#2C1E16] sm:text-xl">
                {meta.subtitle}
              </p>
            </figcaption>
          );
        })}
      </figure>
    </div>
  );
}
