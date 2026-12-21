"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  MapPin,
  MessageCircle,
  Sparkles,
  Star,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  formatINR,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/menu";
import { CAFE_INFO } from "@/data/store";
import { MorphingCenterpiece } from "@/components/MorphingCenterpiece";
import { OpenStatusPill } from "@/components/OpenStatusPill";
import { VegIcon } from "@/components/VegIcon";

const PILL_LABELS: Record<MenuCategoryId, string> = {
  "hot-beverages": "Hot Coffee",
  "cold-beverages": "Cold Beverages",
  "fast-food": "Fast Food",
  snacks: "Snacks",
};

function getItemWhatsAppHref(item: MenuItem): string {
  const text = `Hi Mera Mehfil Cafe! I'd like to order *${item.name}* (${formatINR(item.price)}). Is it available right now?`;
  return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

interface PillBarProps {
  activeCategory: MenuCategoryId;
  onSelect: (id: MenuCategoryId) => void;
  layoutGroupId: string;
}

function CategoryPillBar({
  activeCategory,
  onSelect,
  layoutGroupId,
}: PillBarProps) {
  const listRef = useRef<HTMLDivElement>(null);

  // Keep the active pill centered comfortably for one-thumb mobile scrolling
  useEffect(() => {
    const container = listRef.current;
    if (!container) return;
    const activeBtn = container.querySelector<HTMLButtonElement>(
      `[data-pill-id="${activeCategory}"]`
    );
    if (!activeBtn) return;
    const left =
      activeBtn.offsetLeft -
      container.clientWidth / 2 +
      activeBtn.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [activeCategory]);

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label="Menu categories"
      className="flex items-center gap-2 overflow-x-auto px-4 py-2.5 no-scrollbar sm:px-6 lg:px-0"
    >
      {MENU_CATEGORIES.map((category) => {
        const isActive = activeCategory === category.id;
        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            data-pill-id={category.id}
            aria-selected={isActive}
            onClick={() => onSelect(category.id)}
            className={`relative inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full px-4 text-sm font-semibold whitespace-nowrap transition-colors ${
              isActive
                ? "text-[#FAF6F0]"
                : "border border-[#E5D9C8] bg-[#F2EAE0]/75 text-[#2C1E16] hover:border-[#C6922B]/60 hover:bg-[#F2EAE0]"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutGroupId}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 32,
                }}
                className="absolute inset-0 rounded-full bg-[#2C1E16] shadow-sm shadow-[#2C1E16]/15"
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {isActive && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#C6922B]" />
              )}
              <span>{PILL_LABELS[category.id]}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function ScrollytellingHome() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>("hot-beverages");
  const scrollyRef = useRef<HTMLDivElement>(null);
  const mobileStickyRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Partial<Record<MenuCategoryId, HTMLElement | null>>>(
    {}
  );
  const isProgrammaticScrollRef = useRef(false);
  const scrollUnlockTimerRef = useRef<number | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  // Scroll-linked progress driving subtle GPU parallax & tilt on centerpiece
  const { scrollYProgress } = useScroll({
    target: scrollyRef,
    offset: ["start start", "end end"],
  });

  const gentleTilt = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    prefersReducedMotion ? [0, 0, 0, 0, 0] : [-3, 3, -2.5, 2.5, 0]
  );

  // Release programmatic scroll lock on manual touch/wheel input
  useEffect(() => {
    const cancelLock = () => {
      isProgrammaticScrollRef.current = false;
      if (scrollUnlockTimerRef.current) {
        window.clearTimeout(scrollUnlockTimerRef.current);
        scrollUnlockTimerRef.current = null;
      }
    };
    window.addEventListener("wheel", cancelLock, { passive: true });
    window.addEventListener("touchstart", cancelLock, { passive: true });
    return () => {
      window.removeEventListener("wheel", cancelLock);
      window.removeEventListener("touchstart", cancelLock);
    };
  }, []);

  // Automatically sync activeCategory as sections scroll into the reading band
  useEffect(() => {
    const visibleRatios = new Map<MenuCategoryId, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScrollRef.current) return;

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

        // Pick the category with highest visibility in the reading band
        let bestId: MenuCategoryId | null = null;
        let bestRatio = -1;
        for (const [id, ratio] of visibleRatios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) {
          setActiveCategory(bestId);
        }
      },
      {
        rootMargin: "-42% 0px -38% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.9],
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

    // Lock observer briefly while smoothly scrolling past intermediate sections
    isProgrammaticScrollRef.current = true;
    if (scrollUnlockTimerRef.current) {
      window.clearTimeout(scrollUnlockTimerRef.current);
    }
    scrollUnlockTimerRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 850);

    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const headerHeight = 56;
    const stickyOffset = isDesktop
      ? headerHeight + 72
      : headerHeight + (mobileStickyRef.current?.offsetHeight ?? 300) + 12;

    const top =
      target.getBoundingClientRect().top + window.scrollY - stickyOffset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [prefersReducedMotion]);

  const activeCategoryMeta =
    MENU_CATEGORIES.find((cat) => cat.id === activeCategory) ??
    MENU_CATEGORIES[0];

  return (
    <div className="w-full bg-[#FAF6F0] text-[#2C1E16]">
      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-50 h-14 w-full border-b border-[#E5D9C8] bg-[#FAF6F0]/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex min-h-[44px] min-w-0 items-center gap-2 rounded-xl pr-1"
          >
            <span className="truncate font-serif text-lg font-bold tracking-tight text-[#2C1E16] sm:text-xl">
              Mera <span className="text-[#C6922B]">Mehfil</span> Cafe
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <OpenStatusPill variant="compact" />
            <Link
              href="/contact"
              className="hidden min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-[#2C1E16] transition-colors hover:bg-[#F2EAE0] sm:inline-flex"
            >
              Visit
            </Link>
            <Link
              href="/about"
              className="hidden min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-[#6E5D4B] transition-colors hover:bg-[#F2EAE0] hover:text-[#2C1E16] md:inline-flex"
            >
              Story
            </Link>
          </div>
        </div>
      </header>

      {/* Main Scrollytelling Container */}
      <div
        ref={scrollyRef}
        className="mx-auto max-w-6xl lg:grid lg:grid-cols-12 lg:gap-10 lg:px-6"
      >
        {/* Left / Top Sticky Hero Stage holding MorphingCenterpiece */}
        <div
          ref={mobileStickyRef}
          className="sticky top-14 z-30 border-b border-[#E5D9C8] bg-[#FAF6F0]/95 backdrop-blur-md lg:top-20 lg:col-span-5 lg:self-start lg:border-b-0 lg:bg-transparent lg:py-8 lg:backdrop-blur-none"
        >
          {/* Desktop Editorial Hero Heading */}
          <div className="hidden lg:block">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C6922B]/35 bg-[#F2EAE0] px-3 py-1 text-xs font-semibold tracking-wide text-[#9E7B1C] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#C6922B]" />
              <span>100% Pure Veg · Basanti Nagar</span>
            </div>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#2C1E16] xl:text-[2.85rem]">
              Your Evening Corner in Basanti Colony.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#6E5D4B] xl:text-base">
              Scroll to explore every handcrafted cup, chilled cooler, crisp
              roll, and sharing platter opposite UCO Bank, CL-1.
            </p>
          </div>

          {/* MorphingCenterpiece with subtle scroll-linked parallax tilt */}
          <motion.div
            style={{ rotate: gentleTilt }}
            className="relative px-4 pt-1 will-change-transform sm:px-6 lg:mt-2 lg:px-0 lg:pt-0"
          >
            <MorphingCenterpiece
              activeCategory={activeCategory}
              scrollProgress={scrollYProgress}
              showLabel
              className="max-h-[265px] sm:max-h-none"
            />
          </motion.div>

          {/* Subtle mobile tagline strip */}
          <p className="truncate px-4 pt-1 text-center text-xs font-medium text-[#6E5D4B] lg:hidden">
            {activeCategoryMeta.tagline}
          </p>

          {/* Mobile One-Thumb Scrollable Category Pill Bar */}
          <div className="mt-1 lg:hidden">
            <CategoryPillBar
              activeCategory={activeCategory}
              onSelect={handleSelectCategory}
              layoutGroupId="mobile-category-pill"
            />
          </div>

          {/* Desktop Quick Meta & Actions beneath centerpiece */}
          <div className="mt-5 hidden space-y-3 lg:block">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#C6922B]/30 bg-[#F2EAE0] px-3 py-1 text-[#2C1E16]">
                <Star className="h-3.5 w-3.5 fill-[#C6922B] text-[#C6922B]" />
                {CAFE_INFO.rating.toFixed(1)} ({CAFE_INFO.reviewCount} Reviews)
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#E5D9C8] bg-[#FAF6F0] px-3 py-1 text-[#6E5D4B]">
                <MapPin className="h-3.5 w-3.5 text-[#C6922B]" />
                Opp. UCO Bank, CL-1
              </span>
            </div>

            <div className="flex gap-2.5 pt-1">
              <a
                href={`https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent("Hi Mera Mehfil Cafe! I'd like to place an evening order.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[#C6922B] px-4 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#A3751D]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Order on WhatsApp</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-[46px] items-center justify-center rounded-2xl border border-[#E5D9C8] bg-[#F2EAE0] px-4 text-sm font-semibold text-[#2C1E16] transition-colors hover:border-[#C6922B]"
              >
                Directions
              </Link>
            </div>
          </div>
        </div>

        {/* Right / Below Scrolling Menu Chapters */}
        <div className="min-w-0 px-4 pb-16 pt-6 sm:px-6 lg:col-span-7 lg:px-0 lg:pb-24 lg:pt-6">
          {/* Mobile Intro Banner right above first menu chapter */}
          <div className="mb-6 rounded-2xl border border-[#E5D9C8] bg-[#F2EAE0]/70 p-4 lg:hidden">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#9E7B1C]">
                <Sparkles className="h-3.5 w-3.5 text-[#C6922B]" />
                100% Pure Veg Cafe
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF6F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#2C1E16]">
                <Star className="h-3 w-3 fill-[#C6922B] text-[#C6922B]" />
                {CAFE_INFO.rating.toFixed(1)}
              </span>
            </div>
            <h1 className="mt-2 font-serif text-2xl font-bold leading-snug text-[#2C1E16]">
              Basanti Colony’s Cozy Evening Hangout.
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-[#6E5D4B]">
              Scroll through our menu below — tap any pill above to jump &amp;
              morph the centerpiece.
            </p>
          </div>

          {/* Desktop Sticky Category Filter Pill Bar */}
          <div className="sticky top-14 z-30 -mx-2 mb-6 hidden border-b border-[#E5D9C8] bg-[#FAF6F0]/95 px-2 py-1 backdrop-blur-md lg:block">
            <CategoryPillBar
              activeCategory={activeCategory}
              onSelect={handleSelectCategory}
              layoutGroupId="desktop-category-pill"
            />
          </div>

          {/* Category Sections */}
          <div className="space-y-12 lg:space-y-16">
            {MENU_CATEGORIES.map((category) => {
              const isCurrent = activeCategory === category.id;
              return (
                <section
                  key={category.id}
                  id={category.id}
                  data-category={category.id}
                  ref={(el) => {
                    sectionRefs.current[category.id] = el;
                  }}
                  className="scroll-mt-[360px] lg:scroll-mt-32"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-4 flex items-end justify-between gap-3 border-b border-[#E5D9C8] pb-3"
                  >
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#C6922B]">
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            isCurrent ? "bg-[#C6922B]" : "bg-[#E5D9C8]"
                          }`}
                        />
                        {PILL_LABELS[category.id]}
                      </p>
                      <h2 className="mt-0.5 font-serif text-2xl font-bold text-[#2C1E16] sm:text-3xl">
                        {category.label}
                      </h2>
                      <p className="mt-1 text-xs text-[#6E5D4B] sm:text-sm">
                        {category.tagline}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#E5D9C8] bg-[#F2EAE0] px-2.5 py-1 text-[11px] font-semibold text-[#6E5D4B]">
                      {category.items.length} items
                    </span>
                  </motion.div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-3.5">
                    {category.items.map((item, idx) => (
                      <motion.article
                        key={item.id}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          duration: 0.36,
                          delay: Math.min(idx * 0.04, 0.2),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="group flex h-full flex-col justify-between rounded-2xl border border-[#E5D9C8] bg-[#F2EAE0] p-4 transition-colors hover:border-[#C6922B]/65"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex min-w-0 items-start gap-2">
                              <VegIcon size="sm" className="mt-1" />
                              <h3 className="font-serif text-base font-bold leading-snug text-[#2C1E16] sm:text-lg">
                                {item.name}
                              </h3>
                            </div>
                            {item.isBestseller && (
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#C6922B] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#FAF6F0]">
                                <Sparkles className="h-2.5 w-2.5" />
                                Best
                              </span>
                            )}
                          </div>

                          <p className="mt-2 text-xs leading-relaxed text-[#6E5D4B] sm:text-sm">
                            {item.description}
                          </p>
                        </div>

                        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#E5D9C8]/90 pt-3">
                          <span className="text-base font-bold text-[#2C1E16]">
                            {formatINR(item.price)}
                          </span>
                          <a
                            href={getItemWhatsAppHref(item)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#C6922B]/45 bg-[#FAF6F0] px-3.5 text-xs font-semibold text-[#2C1E16] transition-colors hover:border-[#C6922B] hover:bg-[#C6922B] hover:text-[#FAF6F0]"
                          >
                            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>Order</span>
                          </a>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
