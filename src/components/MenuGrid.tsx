"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import {
  ALL_MENU_ITEMS,
  MENU_CATEGORIES,
  formatINR,
  type MenuCategory,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/menu";
import { CAFE_INFO } from "@/data/store";

type FlatMenuItem = MenuItem & {
  categoryId: MenuCategoryId;
  categoryLabel: string;
};

/**
 * Curated cross-category pairings so every suggestion complements the dish.
 */
const PAIRING_MAP: Record<string, string> = {
  "kulhad-masala-chai": "veg-steamed-momos",
  "adarak-elaichi-tea": "pull-apart-garlic-bread",
  "mehfil-cappuccino": "cheese-corn-sandwich",
  "hazelnut-latte": "pull-apart-garlic-bread",
  "classic-hot-chocolate": "peri-peri-fries",
  "kesar-badam-milk": "mehfil-evening-platter",

  "thick-cold-coffee": "mehfil-crispy-burger",
  "virgin-mint-mojito": "paneer-tikka-roll",
  "blue-lagoon-cooler": "loaded-cheese-nachos",
  "peach-iced-tea": "tandoori-paneer-pizza",
  "belgian-kitkat-shake": "peri-peri-fries",
  "oreo-brownie-shake": "smoky-paneer-burger",

  "mehfil-crispy-burger": "virgin-mint-mojito",
  "smoky-paneer-burger": "virgin-mint-mojito",
  "paneer-tikka-roll": "peach-iced-tea",
  "tandoori-paneer-pizza": "thick-cold-coffee",
  "cheese-corn-sandwich": "mehfil-cappuccino",
  "white-sauce-pasta": "blue-lagoon-cooler",

  "peri-peri-fries": "thick-cold-coffee",
  "loaded-cheese-nachos": "virgin-mint-mojito",
  "pull-apart-garlic-bread": "hazelnut-latte",
  "crispy-corn-pepper": "adarak-elaichi-tea",
  "veg-steamed-momos": "kulhad-masala-chai",
  "mehfil-evening-platter": "virgin-mint-mojito",
};

function getSuggestedPairing(item: FlatMenuItem): FlatMenuItem | null {
  const mappedId = PAIRING_MAP[item.id];
  if (mappedId) {
    const found = ALL_MENU_ITEMS.find(
      (candidate) =>
        candidate.id === mappedId && candidate.categoryId !== item.categoryId
    );
    if (found) return found;
  }
  return (
    ALL_MENU_ITEMS.find(
      (candidate) =>
        candidate.categoryId !== item.categoryId && candidate.isBestseller
    ) ??
    ALL_MENU_ITEMS.find(
      (candidate) => candidate.categoryId !== item.categoryId
    ) ??
    null
  );
}

function buildWhatsAppUrl(item: FlatMenuItem, pairing?: FlatMenuItem | null) {
  const message = pairing
    ? `Hi Mera Mehfil Cafe! I'd like to order ${item.name} (${formatINR(item.price)}) paired with ${pairing.name} (${formatINR(pairing.price)}). Total: ${formatINR(item.price + pairing.price)}.`
    : `Hi Mera Mehfil Cafe! I'd like to order ${item.name} (${formatINR(item.price)}). Is it available right now?`;
  return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface MenuGridProps {
  categories?: MenuCategory[];
  activeCategory?: MenuCategoryId;
  pillLabels?: Partial<Record<MenuCategoryId, string>>;
  registerSectionRef?: (id: MenuCategoryId, el: HTMLElement | null) => void;
  sectionClassName?: string;
}

export function MenuGrid({
  categories = MENU_CATEGORIES,
  activeCategory,
  pillLabels,
  registerSectionRef,
  sectionClassName = "scroll-mt-[360px] lg:scroll-mt-32",
}: MenuGridProps) {
  const [selectedItem, setSelectedItem] = useState<FlatMenuItem | null>(null);

  const suggestedPairing = useMemo(
    () => (selectedItem ? getSuggestedPairing(selectedItem) : null),
    [selectedItem]
  );

  // Lock page scroll & close on Escape while drawer is open
  useEffect(() => {
    if (!selectedItem) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem]);

  return (
    <>
      <div className="glass-panel space-y-14 rounded-sm p-5 sm:p-7 lg:space-y-16 lg:p-9">
        {categories.map((category) => {
          const isCurrent = activeCategory === category.id;
          const eyebrow = pillLabels?.[category.id] ?? category.label;

          return (
            <section
              key={category.id}
              id={category.id}
              data-category={category.id}
              ref={(el) => registerSectionRef?.(category.id, el)}
              className={sectionClassName}
            >
              {/* Printed Menu Section Heading */}
              <div className="mb-2 flex items-end justify-between gap-4 border-b border-[#2C1E16]/25 pb-3">
                <div className="min-w-0">
                  <p
                    className={`font-sans text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors ${
                      isCurrent ? "text-[#C6922B]" : "text-[#6E5D4B]"
                    }`}
                  >
                    {eyebrow}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-normal tracking-tight text-[#2C1E16] sm:text-3xl">
                    {category.label}
                  </h2>
                  <p className="mt-1 font-serif text-sm italic text-[#6E5D4B]">
                    {category.tagline}
                  </p>
                </div>

                <span className="shrink-0 pb-0.5 font-sans text-[11px] font-medium tabular-nums tracking-[0.16em] text-[#6E5D4B]">
                  {category.items.length.toString().padStart(2, "0")}
                </span>
              </div>

              {/* Clean breathable rows: 1 col mobile, 2 cols desktop with generous column gap */}
              <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10 lg:gap-x-12">
                {category.items.map((item) => {
                  const flatItem: FlatMenuItem = {
                    ...item,
                    categoryId: category.id,
                    categoryLabel: category.label,
                  };

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedItem(flatItem)}
                      aria-label={`${item.name}, ${formatINR(item.price)}. View details`}
                      className="group flex w-full flex-col border-b border-[#2C1E16]/15 py-4 text-left transition-colors hover:border-[#C6922B]/55 focus-visible:outline-[#C6922B] sm:py-5"
                    >
                      {/* Top line: Veg dot + Serif item name (left) | Tabular ₹ price (right) */}
                      <div className="flex w-full items-baseline justify-between gap-4">
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            title={item.isVeg ? "Vegetarian" : "Non-vegetarian"}
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              item.isVeg ? "bg-[#2E7D32]/85" : "bg-[#A63A2B]/85"
                            }`}
                          />
                          <h3 className="truncate font-serif text-[17px] font-medium leading-snug text-[#2C1E16] transition-colors group-hover:text-[#A3751D] sm:text-lg">
                            {item.name}
                          </h3>
                        </div>

                        <span className="shrink-0 font-sans text-sm font-medium tabular-nums tracking-tight text-[#2C1E16] sm:text-[15px]">
                          {formatINR(item.price)}
                        </span>
                      </div>

                      {/* Description directly underneath */}
                      <p className="mt-1.5 pl-3.5 text-[13px] leading-relaxed text-[#6E5D4B] line-clamp-2">
                        {item.description}
                      </p>

                      {/* Understated micro-indicator for signature bestsellers */}
                      {item.isBestseller && (
                        <span className="mt-2 pl-3.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6922B]">
                          SIGNATURE
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Simple flat cream bottom drawer (instant fade-in, crisp top hairline) */}
      <AnimatePresence>
        {selectedItem && (
          <div
            className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-item-drawer-title"
          >
            {/* Dimmed backdrop */}
            <motion.button
              type="button"
              aria-label="Close item details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-[#2C1E16]/25 backdrop-blur-[2px]"
            />

            {/* Warm liquid glass drawer */}
            <motion.div
              key={selectedItem.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="glass-panel relative z-10 max-h-[86dvh] w-full overflow-y-auto border-x-0 border-b-0 px-5 pb-[max(2rem,calc(env(safe-area-inset-bottom)+1.25rem))] pt-5 sm:max-w-md sm:rounded-sm sm:border sm:p-7"
            >
            {/* Header row */}
            <div className="flex items-start justify-between gap-4 border-b border-[#2C1E16]/15 pb-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6E5D4B]">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        selectedItem.isVeg ? "bg-[#2E7D32]" : "bg-[#A63A2B]"
                      }`}
                    />
                    {selectedItem.categoryLabel}
                  </span>
                  {selectedItem.isBestseller && (
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6922B]">
                      SIGNATURE
                    </span>
                  )}
                </div>

                <h3
                  id="menu-item-drawer-title"
                  className="mt-2 font-serif text-2xl font-medium leading-tight text-[#2C1E16]"
                >
                  {selectedItem.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm text-[#6E5D4B] transition-colors hover:bg-[#F2EAE0] hover:text-[#2C1E16]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Price & Full Description */}
            <div className="mt-4 flex items-baseline justify-between gap-3">
              <span className="font-sans text-lg font-medium tabular-nums text-[#2C1E16]">
                {formatINR(selectedItem.price)}
              </span>
              <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#6E5D4B]">
                {selectedItem.isVeg ? "Vegetarian" : "Non-Veg"}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#6E5D4B]">
              {selectedItem.description}
            </p>

            {/* Understated cross-category pairing */}
            {suggestedPairing && (
              <div className="mt-6 border-t border-[#2C1E16]/15 pt-4">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C6922B]">
                  Pairs Well With
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedItem(suggestedPairing)}
                  className="group mt-2 flex w-full items-baseline justify-between gap-4 border-b border-[#2C1E16]/15 pb-3 text-left transition-colors hover:border-[#C6922B]/60"
                >
                  <div className="min-w-0">
                    <span className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2E7D32]/85"
                      />
                      <span className="truncate font-serif text-base font-medium text-[#2C1E16] group-hover:text-[#A3751D]">
                        {suggestedPairing.name}
                      </span>
                    </span>
                    <span className="mt-0.5 block pl-3.5 text-xs text-[#6E5D4B]">
                      {suggestedPairing.categoryLabel}
                    </span>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 font-sans text-sm font-medium tabular-nums text-[#2C1E16]">
                    <span>{formatINR(suggestedPairing.price)}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#C6922B]" />
                  </span>
                </button>
              </div>
            )}

            {/* Clean flat WhatsApp actions */}
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={buildWhatsAppUrl(selectedItem)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-sm bg-[#2C1E16] px-4 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6F0] transition-colors hover:bg-[#3F2C21]"
              >
                Order · {formatINR(selectedItem.price)}
              </a>

              {suggestedPairing && (
                <a
                  href={buildWhatsAppUrl(selectedItem, suggestedPairing)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-sm border border-[#C6922B] bg-transparent px-4 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#2C1E16] transition-colors hover:bg-[#C6922B] hover:text-[#FAF6F0]"
                >
                  Order Pair ·{" "}
                  {formatINR(selectedItem.price + suggestedPairing.price)}
                </a>
              )}
            </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
