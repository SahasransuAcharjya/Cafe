"use client";

import React, { useState } from "react";
import { type MenuCategoryId } from "@/data/menu";

/**
 * Editorial photography slots for Mera Mehfil Cafe.
 * Place real café photos at these exact paths under `public/images/`
 * and they will automatically appear without any code changes.
 */
export const CENTERPIECE_IMAGE_PATHS: Record<MenuCategoryId, string> = {
  "hot-beverages": "/images/coffee.jpg",
  "cold-beverages": "/images/cold-brew.jpg",
  "fast-food": "/images/fast-food.jpg",
  snacks: "/images/snacks.jpg",
};

interface EditorialSlide {
  id: MenuCategoryId;
  numeral: string;
  label: string;
  subtitle: string;
  src: string;
  alt: string;
  /** Warm minimalist matte backdrop used until real photography is added */
  fallbackGradient: string;
}

const EDITORIAL_SLIDES: EditorialSlide[] = [
  {
    id: "hot-beverages",
    numeral: "01",
    label: "HOT BREWS",
    subtitle: "Small-batch espresso & pours",
    src: CENTERPIECE_IMAGE_PATHS["hot-beverages"],
    alt: "Hot espresso and steaming ceramic cups at Mera Mehfil Cafe",
    fallbackGradient:
      "linear-gradient(155deg, #2C1E16 0%, #3E2A1D 52%, #593C27 100%)",
  },
  {
    id: "cold-beverages",
    numeral: "02",
    label: "COLD BEVERAGES",
    subtitle: "Chilled coffee, shakes & botanical coolers",
    src: CENTERPIECE_IMAGE_PATHS["cold-beverages"],
    alt: "Chilled cold coffee and mint coolers at Mera Mehfil Cafe",
    fallbackGradient:
      "linear-gradient(155deg, #24211D 0%, #372F24 52%, #4E3E2B 100%)",
  },
  {
    id: "fast-food",
    numeral: "03",
    label: "FAST FOOD",
    subtitle: "Crisp burgers, flaky rolls & oven-baked bites",
    src: CENTERPIECE_IMAGE_PATHS["fast-food"],
    alt: "Toasted vegetarian burgers and kathi rolls at Mera Mehfil Cafe",
    fallbackGradient:
      "linear-gradient(155deg, #332117 0%, #4A301F 52%, #6B4527 100%)",
  },
  {
    id: "snacks",
    numeral: "04",
    label: "SNACKS",
    subtitle: "Sharing platters & savory evening plates",
    src: CENTERPIECE_IMAGE_PATHS["snacks"],
    alt: "Crispy evening cafe sharing platter at Mera Mehfil Cafe",
    fallbackGradient:
      "linear-gradient(155deg, #2A2018 0%, #3F2F21 52%, #5B432C 100%)",
  },
];

export interface MorphingCenterpieceProps {
  activeCategory: MenuCategoryId;
  /** Optional override map for custom image URLs */
  imageMap?: Partial<Record<MenuCategoryId, string>>;
  className?: string;
}

export function MorphingCenterpiece({
  activeCategory,
  imageMap,
  className = "",
}: MorphingCenterpieceProps) {
  const [loadedMap, setLoadedMap] = useState<Partial<Record<MenuCategoryId, boolean>>>(
    {}
  );
  const [failedMap, setFailedMap] = useState<Partial<Record<MenuCategoryId, boolean>>>(
    {}
  );

  return (
    <div className={`glass-panel w-full rounded-sm p-2 sm:p-2.5 ${className}`}>
      <figure className="relative w-full overflow-hidden rounded-[2px] border border-[#C6922B]/25 bg-[#2C1E16] aspect-[4/3] lg:aspect-[4/5]">
      {/* Stacked editorial plates with crisp 0.3s CSS opacity cross-fade */}
      {EDITORIAL_SLIDES.map((slide) => {
        const isActive = slide.id === activeCategory;
        const src = imageMap?.[slide.id] ?? slide.src;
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
            {/* Warm minimalist matte fallback backdrop */}
            <div
              className="absolute inset-0"
              style={{ background: slide.fallbackGradient }}
            >
              {/* Restrained architectural inset hairline */}
              <div className="pointer-events-none absolute inset-3 rounded-[2px] border border-[#FAF6F0]/14 sm:inset-4" />

              {/* Subtle centered monograph numeral until real photo loads */}
              {!isLoaded && (
                <div className="flex h-full w-full flex-col items-center justify-center px-6 pb-10 text-center">
                  <span className="font-serif text-5xl italic font-normal tracking-tight text-[#C6922B]/35 sm:text-6xl lg:text-7xl">
                    {slide.numeral}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-3 h-px w-10 bg-[#C6922B]/40"
                  />
                  <span className="mt-2.5 text-[10px] font-medium uppercase tracking-[0.26em] text-[#FAF6F0]/45">
                    Mera Mehfil · Rourkela
                  </span>
                </div>
              )}
            </div>

            {/* Real cafe photograph (fades in automatically once placed in /public/images/) */}
            {!isFailed && (
              <img
                src={src}
                alt={slide.alt}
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
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                  isLoaded ? "opacity-100" : "opacity-0"
                }`}
                draggable={false}
              />
            )}

            {/* Subtle bottom gradient scrim for legible editorial caption */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#1A110C]/85 via-[#1A110C]/35 to-transparent"
            />

            {/* Bottom-left editorial caption overlay */}
            <figcaption className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E3BE70] sm:text-[11px]">
                {slide.label}
              </p>
              <p className="mt-1 font-serif text-lg italic leading-snug text-[#FAF6F0] sm:text-xl">
                {slide.subtitle}
              </p>
            </figcaption>
          </div>
        );
      })}
      </figure>
    </div>
  );
}
