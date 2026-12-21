"use client";

import React, { useEffect, useState } from "react";
import type { MenuCategoryId } from "@/data/menu";
import {
  Cafe3DShowcase,
  SHOWCASE_SLIDES,
} from "@/components/Cafe3DShowcase";

export interface MorphingCenterpieceProps {
  activeCategory: MenuCategoryId;
  className?: string;
}

export function MorphingCenterpiece({
  activeCategory,
  className = "",
}: MorphingCenterpieceProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  // Passive scroll listener throttled with rAF for smooth 0 -> 1 perspective tilt & sheen
  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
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
    <div className={`glass-panel w-full rounded-sm p-1.5 sm:p-2 lg:p-2.5 ${className}`}>
      <figure className="relative h-[200px] w-full sm:h-[230px] lg:h-[460px]">
        {/* Real photography showcase with subtle 3D perspective tilt, zoom & sheen */}
        <Cafe3DShowcase
          activeCategory={activeCategory}
          scrollProgress={scrollProgress}
        />

        {/* Very subtle top-right micro-hint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-3 z-30 sm:right-4 sm:top-3.5"
        >
          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FAF6F0]/80 drop-shadow-[0_1px_2px_rgba(44,30,22,0.55)]">
            Scroll to tilt
          </span>
        </div>

        {/* Cross-fading bottom-left editorial caption over bottom scrim */}
        {SHOWCASE_SLIDES.map((slide) => {
          const isActive = slide.id === activeCategory;
          return (
            <figcaption
              key={slide.id}
              aria-hidden={!isActive}
              className={`pointer-events-none absolute inset-x-0 bottom-0 z-30 p-4 transition-opacity duration-300 ease-out sm:p-5 ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E6C98C] sm:text-[11px]">
                {slide.label}
              </p>
              <p className="mt-0.5 font-serif text-lg italic leading-snug text-[#FAF6F0] sm:text-xl">
                {slide.subtitle}
              </p>
            </figcaption>
          );
        })}
      </figure>
    </div>
  );
}
