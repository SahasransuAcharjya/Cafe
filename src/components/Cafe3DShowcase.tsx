"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { MenuCategoryId } from "@/data/menu";

export const SHOWCASE_IMAGES: Record<MenuCategoryId, string> = {
  "hot-beverages": "/images/coffee.jpg",
  "cold-beverages": "/images/cold-brew.jpg",
  "fast-food": "/images/fast-food.jpg",
  snacks: "/images/snacks.jpg",
};

interface ShowcaseSlide {
  id: MenuCategoryId;
  src: string;
  alt: string;
  label: string;
  subtitle: string;
  fallbackFileHint: string;
  fallbackGradient: string;
}

export const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: "hot-beverages",
    src: SHOWCASE_IMAGES["hot-beverages"],
    alt: "Hot espresso and steaming ceramic cups at Mera Mehfil Cafe",
    label: "HOT BREWS",
    subtitle: "Small-batch espresso & pours",
    fallbackFileHint: "public/images/coffee.jpg",
    fallbackGradient:
      "linear-gradient(155deg, #2C1E16 0%, #432C1D 55%, #5C3D26 100%)",
  },
  {
    id: "cold-beverages",
    src: SHOWCASE_IMAGES["cold-beverages"],
    alt: "Chilled cold brew and mint coolers at Mera Mehfil Cafe",
    label: "COLD BEVERAGES",
    subtitle: "Chilled coffee, shakes & botanical coolers",
    fallbackFileHint: "public/images/cold-brew.jpg",
    fallbackGradient:
      "linear-gradient(155deg, #24201C 0%, #3A3024 55%, #52402B 100%)",
  },
  {
    id: "fast-food",
    src: SHOWCASE_IMAGES["fast-food"],
    alt: "Gourmet vegetarian burgers and rolls at Mera Mehfil Cafe",
    label: "FAST FOOD",
    subtitle: "Crisp burgers, flaky rolls & oven-baked bites",
    fallbackFileHint: "public/images/fast-food.jpg",
    fallbackGradient:
      "linear-gradient(155deg, #342116 0%, #4E311E 55%, #6F4728 100%)",
  },
  {
    id: "snacks",
    src: SHOWCASE_IMAGES["snacks"],
    alt: "Crispy cafe sharing platter at Mera Mehfil Cafe",
    label: "SNACKS",
    subtitle: "Sharing platters & savory evening plates",
    fallbackFileHint: "public/images/snacks.jpg",
    fallbackGradient:
      "linear-gradient(155deg, #2A2018 0%, #413021 55%, #5E452C 100%)",
  },
];

export interface Cafe3DShowcaseProps {
  activeCategory: MenuCategoryId;
  /** Normalized scroll progress from 0 to 1 */
  scrollProgress?: number;
  className?: string;
}

export function Cafe3DShowcase({
  activeCategory,
  scrollProgress = 0,
  className = "",
}: Cafe3DShowcaseProps) {
  const [loadedMap, setLoadedMap] = useState<
    Partial<Record<MenuCategoryId, boolean>>
  >({});
  const [failedMap, setFailedMap] = useState<
    Partial<Record<MenuCategoryId, boolean>>
  >({});

  const clamped = Math.max(0, Math.min(1, scrollProgress));
  // Subtle scroll-linked 3D perspective tilt (-6deg -> +6deg) & zoom (1.0 -> 1.06)
  const rotateY = -6 + clamped * 12;
  const rotateX = 1.5 - clamped * 3;
  const imageScale = 1 + clamped * 0.06;
  // Soft diagonal glass light sheen gliding across the photo on scroll
  const sheenTranslateX = -75 + clamped * 150;

  return (
    <div
      className={`relative h-full w-full ${className}`}
      style={{ perspective: "1200px" }}
    >
      <div
        className="relative h-full w-full overflow-hidden rounded-[2px] border border-[#C6922B]/30 bg-[#2C1E16] will-change-transform"
        style={{
          transform: `rotateY(${rotateY.toFixed(2)}deg) rotateX(${rotateX.toFixed(2)}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 120ms ease-out",
        }}
      >
        {/* Cross-fading photography slides */}
        {SHOWCASE_SLIDES.map((slide) => {
          const isActive = slide.id === activeCategory;
          const isLoaded = Boolean(loadedMap[slide.id]);
          const isFailed = Boolean(failedMap[slide.id]);

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-300 ease-out ${
                isActive
                  ? "z-10 opacity-100"
                  : "pointer-events-none z-0 opacity-0"
              }`}
            >
              {/* Warm minimalist editorial backdrop shown until real photo loads */}
              <div
                className="absolute inset-0"
                style={{ background: slide.fallbackGradient }}
              >
                {!isLoaded && (
                  <div className="flex h-full w-full flex-col items-center justify-center px-6 pb-12 text-center">
                    <span className="h-px w-10 bg-[#E6C98C]/45" aria-hidden="true" />
                    <p className="mt-3 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#FAF6F0]/60">
                      Add photo
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#E6C98C]/75">
                      {slide.fallbackFileHint}
                    </p>
                  </div>
                )}
              </div>

              {/* Real cafe food photography with subtle scroll zoom */}
              {!isFailed && (
                <div
                  className="absolute inset-0 will-change-transform"
                  style={{
                    transform: `scale(${imageScale.toFixed(4)})`,
                    transition: "transform 120ms ease-out",
                  }}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 1023px) 92vw, 42vw"
                    priority={slide.id === "hot-beverages"}
                    onLoad={() =>
                      setLoadedMap((prev) =>
                        prev[slide.id] ? prev : { ...prev, [slide.id]: true }
                      )
                    }
                    onError={() =>
                      setFailedMap((prev) =>
                        prev[slide.id] ? prev : { ...prev, [slide.id]: true }
                      )
                    }
                    className={`object-cover transition-opacity duration-300 ${
                      isLoaded ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}

        {/* Soft diagonal glass light sheen gliding over the photo as you scroll */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-1/4 -inset-x-1/2 z-20 will-change-transform"
          style={{
            background:
              "linear-gradient(125deg, transparent 30%, rgba(255, 250, 240, 0.28) 47%, rgba(230, 201, 140, 0.16) 53%, transparent 70%)",
            transform: `translate3d(${sheenTranslateX.toFixed(2)}%, 0, 0)`,
            transition: "transform 120ms ease-out",
          }}
        />

        {/* Clean bottom gradient scrim for legible caption over real food photography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1/2 bg-gradient-to-t from-[#2C1E16]/75 via-transparent to-transparent"
        />
      </div>
    </div>
  );
}
