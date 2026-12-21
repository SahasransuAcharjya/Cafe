"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MENU_CATEGORIES, type MenuCategoryId } from "@/data/menu";
import { CAFE_INFO } from "@/data/store";
import { MorphingCenterpiece } from "@/components/MorphingCenterpiece";
import { OpenStatusPill } from "@/components/OpenStatusPill";
import { MenuGrid } from "@/components/MenuGrid";

const TAB_LABELS: Record<MenuCategoryId, string> = {
  "hot-beverages": "Hot Coffee",
  "cold-beverages": "Cold Beverages",
  "fast-food": "Fast Food",
  snacks: "Snacks",
};

export function ScrollytellingHome() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>("hot-beverages");
  const tabListRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Partial<Record<MenuCategoryId, HTMLElement | null>>>(
    {}
  );
  const isAnchorJumpingRef = useRef(false);
  const jumpTimerRef = useRef<number | null>(null);

  // Keep the active underline tab comfortably scrolled into view on narrow screens
  useEffect(() => {
    const container = tabListRef.current;
    if (!container) return;
    const activeTab = container.querySelector<HTMLButtonElement>(
      `[data-tab-id="${activeCategory}"]`
    );
    if (!activeTab) return;
    const left =
      activeTab.offsetLeft -
      container.clientWidth / 2 +
      activeTab.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [activeCategory]);

  // Cancel programmatic jump suppression as soon as the user scrolls manually
  useEffect(() => {
    const clearJump = () => {
      isAnchorJumpingRef.current = false;
      if (jumpTimerRef.current) {
        window.clearTimeout(jumpTimerRef.current);
        jumpTimerRef.current = null;
      }
    };
    window.addEventListener("wheel", clearJump, { passive: true });
    window.addEventListener("touchstart", clearJump, { passive: true });
    return () => {
      window.removeEventListener("wheel", clearJump);
      window.removeEventListener("touchstart", clearJump);
    };
  }, []);

  // Calmly update active underline tab & editorial photo as sections enter view
  useEffect(() => {
    const visibleRatios = new Map<MenuCategoryId, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        if (isAnchorJumpingRef.current) return;

        for (const entry of entries) {
          const id = entry.target.getAttribute("data-category") as MenuCategoryId;
          if (!id) continue;
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(id);
          }
        }

        if (visibleRatios.size === 0) return;

        let bestId: MenuCategoryId | null = null;
        let bestRatio = -1;
        for (const [id, ratio] of visibleRatios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) setActiveCategory(bestId);
      },
      {
        rootMargin: "-25% 0px -50% 0px",
        threshold: [0, 0.2, 0.5, 0.8],
      }
    );

    MENU_CATEGORIES.forEach((cat) => {
      const el = sectionRefs.current[cat.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleSelectCategory = useCallback((id: MenuCategoryId) => {
    setActiveCategory(id);
    const target = sectionRefs.current[id];
    if (!target) return;

    isAnchorJumpingRef.current = true;
    if (jumpTimerRef.current) window.clearTimeout(jumpTimerRef.current);
    jumpTimerRef.current = window.setTimeout(() => {
      isAnchorJumpingRef.current = false;
    }, 750);

    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <div className="w-full bg-transparent text-[#2C1E16]">
      {/* Single Sticky Minimal Header: Wordmark + Horizontal Underline Tab Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-[#2C1E16]/12 bg-[#FAF6F0]/75 backdrop-blur-md">
        {/* Wordmark Row */}
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex min-h-[44px] min-w-0 items-center"
          >
            <span className="truncate font-serif text-lg font-medium tracking-tight text-[#2C1E16] sm:text-xl">
              Mera <span className="text-[#C6922B]">Mehfil</span> Cafe
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-4">
            <OpenStatusPill variant="compact" />
            <nav
              aria-label="Secondary links"
              className="hidden items-center gap-5 sm:flex"
            >
              <a
                href="#about"
                className="inline-flex min-h-[44px] items-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5C4B3B] transition-colors hover:text-[#2C1E16]"
              >
                About
              </a>
              <a
                href="#visit"
                className="inline-flex min-h-[44px] items-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5C4B3B] transition-colors hover:text-[#2C1E16]"
              >
                Visit
              </a>
            </nav>
          </div>
        </div>

        {/* Refined Minimal Horizontal Underline Tab Bar */}
        <div className="border-t border-[#2C1E16]/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div
              ref={tabListRef}
              role="tablist"
              aria-label="Menu categories"
              className="-mb-px flex items-center gap-6 overflow-x-auto no-scrollbar sm:gap-8"
            >
              {MENU_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    data-tab-id={category.id}
                    aria-selected={isActive}
                    onClick={() => handleSelectCategory(category.id)}
                    className={`inline-flex min-h-[46px] shrink-0 items-center border-b-2 px-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors sm:text-xs ${
                      isActive
                        ? "border-[#C6922B] text-[#2C1E16]"
                        : "border-transparent text-[#5C4B3B] hover:border-[#2C1E16]/25 hover:text-[#2C1E16]"
                    }`}
                  >
                    {TAB_LABELS[category.id]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Calm Editorial Body — Natural Scrolling */}
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:grid lg:grid-cols-12 lg:gap-14 lg:pb-28 lg:pt-16">
        {/* Left Editorial Column (scrolls naturally on mobile, quietly sticky on desktop) */}
        <div className="mb-14 lg:col-span-5 lg:mb-0 lg:sticky lg:top-32 lg:self-start">
          <div className="mb-6 lg:mb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6922B]">
              Basanti Nagar · Rourkela
            </p>
            <h1 className="mt-2.5 font-serif text-3xl font-normal leading-[1.16] tracking-tight text-[#2C1E16] sm:text-4xl lg:text-[2.7rem]">
              Your quiet evening corner in Basanti Colony.
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5C4B3B] sm:text-[15px]">
              100% pure-vegetarian espresso pours, chilled coolers, and warm
              plates served fresh opposite UCO Bank, CL-1.
            </p>
          </div>

          <MorphingCenterpiece activeCategory={activeCategory} />

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#2C1E16]/12 pt-4 text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C4B3B]">
            <span>{CAFE_INFO.rating.toFixed(1)} Google Rated</span>
            <a
              href={`https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent("Hi Mera Mehfil Cafe! I'd like to inquire about an evening order.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2C1E16] underline decoration-[#C6922B] underline-offset-4 transition-colors hover:text-[#C6922B]"
            >
              WhatsApp Order
            </a>
          </div>
        </div>

        {/* Right Column: Spacious Printed Boutique Menu */}
        <div className="min-w-0 lg:col-span-7">
          <MenuGrid
            categories={MENU_CATEGORIES}
            activeCategory={activeCategory}
            pillLabels={TAB_LABELS}
            sectionClassName="scroll-mt-32"
            registerSectionRef={(id, el) => {
              sectionRefs.current[id] = el;
            }}
          />
        </div>
      </div>
    </div>
  );
}
