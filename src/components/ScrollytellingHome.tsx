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
        rootMargin: "-38% 0px -38% 0px",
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
      <header className="glass-panel sticky top-0 z-50 w-full border-x-0 border-t-0">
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
                    className={`inline-flex h-[46px] shrink-0 items-center border-b-2 px-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors sm:text-xs ${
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

      {/* Calm Editorial Body — Sticky mobile centerpiece directly over scrolling menu */}
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6 sm:pb-24 sm:pt-8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-14 lg:pb-28 lg:pt-14">
        {/* Mobile-only intro scrolls naturally above the sticky centerpiece */}
        <div className="mb-5 lg:hidden">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6922B]">
            Basanti Nagar · Rourkela
          </p>
          <h1 className="mt-2 font-serif text-3xl font-normal leading-[1.16] tracking-tight text-[#2C1E16] sm:text-4xl">
            Your quiet evening corner in Basanti Colony.
          </h1>
          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#5C4B3B]">
            100% pure-vegetarian espresso pours, chilled coolers, and warm
            plates served fresh opposite UCO Bank, CL-1.
          </p>
        </div>

        {/* Sticky Centerpiece Column:
            - Mobile (< lg): direct child of the tall wrapper containing MenuGrid, pinned at top-[104px]
            - Desktop (lg+): untouched tall two-column sticky left sidebar (lg:col-span-5 lg:sticky lg:top-28) */}
        <div className="sticky top-[104px] z-20 -mx-4 border-b border-[#2C1E16]/10 bg-[#FAF6F0]/75 px-4 pb-3 pt-2.5 backdrop-blur-md sm:-mx-6 sm:px-6 lg:col-span-5 lg:top-28 lg:mx-0 lg:self-start lg:border-b-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
          <div className="mb-7 hidden lg:block">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6922B]">
              Basanti Nagar · Rourkela
            </p>
            <h1 className="mt-2.5 font-serif text-[2.7rem] font-normal leading-[1.16] tracking-tight text-[#2C1E16]">
              Your quiet evening corner in Basanti Colony.
            </h1>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#5C4B3B]">
              100% pure-vegetarian espresso pours, chilled coolers, and warm
              plates served fresh opposite UCO Bank, CL-1.
            </p>
          </div>

          <MorphingCenterpiece activeCategory={activeCategory} />

          <div className="mt-5 hidden flex-wrap items-center justify-between gap-3 border-t border-[#2C1E16]/12 pt-4 text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C4B3B] lg:flex">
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
        <div className="min-w-0 pt-5 lg:col-span-7 lg:pt-0">
          <MenuGrid
            categories={MENU_CATEGORIES}
            activeCategory={activeCategory}
            pillLabels={TAB_LABELS}
            sectionClassName="scroll-mt-[346px] sm:scroll-mt-[380px] lg:scroll-mt-28"
            registerSectionRef={(id, el) => {
              sectionRefs.current[id] = el;
            }}
          />

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#2C1E16]/12 pt-4 text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C4B3B] lg:hidden">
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
      </div>
    </div>
  );
}
