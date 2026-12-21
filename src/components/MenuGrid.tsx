"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  MessageCircle,
  Sparkles,
  UtensilsCrossed,
  X,
} from "lucide-react";
import {
  ALL_MENU_ITEMS,
  MENU_CATEGORIES,
  formatINR,
  type MenuCategory,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/menu";
import { CAFE_INFO } from "@/data/store";
import { VegIcon } from "@/components/VegIcon";

type FlatMenuItem = MenuItem & {
  categoryId: MenuCategoryId;
  categoryLabel: string;
};

/**
 * Curated cross-category pairings so every suggestion comes from a
 * complementary category (e.g., Burgers → Classic Mojito, Momos → Masala Chai).
 */
const PAIRING_MAP: Record<string, string> = {
  // Hot Beverages → Fast Food / Snacks
  "kulhad-masala-chai": "veg-steamed-momos",
  "adarak-elaichi-tea": "pull-apart-garlic-bread",
  "mehfil-cappuccino": "cheese-corn-sandwich",
  "hazelnut-latte": "pull-apart-garlic-bread",
  "classic-hot-chocolate": "peri-peri-fries",
  "kesar-badam-milk": "mehfil-evening-platter",

  // Cold Beverages → Fast Food / Snacks
  "thick-cold-coffee": "mehfil-crispy-burger",
  "virgin-mint-mojito": "paneer-tikka-roll",
  "blue-lagoon-cooler": "loaded-cheese-nachos",
  "peach-iced-tea": "tandoori-paneer-pizza",
  "belgian-kitkat-shake": "peri-peri-fries",
  "oreo-brownie-shake": "smoky-paneer-burger",

  // Fast Food → Beverages
  "mehfil-crispy-burger": "virgin-mint-mojito",
  "smoky-paneer-burger": "virgin-mint-mojito",
  "paneer-tikka-roll": "peach-iced-tea",
  "tandoori-paneer-pizza": "thick-cold-coffee",
  "cheese-corn-sandwich": "mehfil-cappuccino",
  "white-sauce-pasta": "blue-lagoon-cooler",

  // Snacks → Beverages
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
    ? `Hi Mera Mehfil Cafe! I'd like to order *${item.name}* (${formatINR(item.price)}) paired with *${pairing.name}* (${formatINR(pairing.price)}). Total: ${formatINR(item.price + pairing.price)}.`
    : `Hi Mera Mehfil Cafe! I'd like to order *${item.name}* (${formatINR(item.price)}). Is it available right now?`;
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
  const prefersReducedMotion = Boolean(useReducedMotion());

  const suggestedPairing = useMemo(
    () => (selectedItem ? getSuggestedPairing(selectedItem) : null),
    [selectedItem]
  );

  // Lock page scroll & support Escape key when bottom sheet is open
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
      <div className="space-y-12 lg:space-y-16">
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
              {/* Category Header */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="mb-4 flex items-end justify-between gap-3 border-b border-[#E5D9C8] pb-3"
              >
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#C6922B]">
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isCurrent ? "bg-[#C6922B]" : "bg-[#E5D9C8]"
                      }`}
                    />
                    {eyebrow}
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

              {/* 1 col on mobile, 2 cols on tablet/desktop */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:gap-4">
                {category.items.map((item, idx) => {
                  const flatItem: FlatMenuItem = {
                    ...item,
                    categoryId: category.id,
                    categoryLabel: category.label,
                  };

                  return (
                    <motion.div
                      key={item.id}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 16 }
                      }
                      whileInView={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 1, y: 0 }
                      }
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.36,
                        delay: Math.min(idx * 0.05, 0.25),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedItem(flatItem)}
                        aria-label={`View details and pairing for ${item.name}, ${formatINR(item.price)}`}
                        className="group flex h-full w-full flex-col justify-between rounded-2xl border border-[#C6922B]/20 bg-[#F2EAE0] p-4 text-left transition-all duration-200 hover:border-[#C6922B]/80 hover:bg-[#EFE5D8] active:scale-[0.99] focus-visible:outline-[#C6922B]"
                      >
                        <div className="w-full">
                          {/* Top row: Veg dot + bestseller badge */}
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex min-w-0 items-start gap-2.5">
                              {item.isVeg ? (
                                <VegIcon size="sm" className="mt-1" />
                              ) : (
                                <span
                                  className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border-[1.5px] border-[#A63A2B] bg-[#FAF6F0]"
                                  aria-label="Non-vegetarian"
                                >
                                  <span className="h-2 w-2 rounded-full bg-[#A63A2B]" />
                                </span>
                              )}
                              <h3 className="font-serif text-lg font-bold leading-snug text-[#2C1E16] transition-colors group-hover:text-[#A3751D]">
                                {item.name}
                              </h3>
                            </div>

                            {item.isBestseller && (
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#C6922B] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#FAF6F0]">
                                <Sparkles className="h-2.5 w-2.5" />
                                Bestseller
                              </span>
                            )}
                          </div>

                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#6E5D4B]">
                            {item.description}
                          </p>
                        </div>

                        <div className="mt-4 flex w-full items-center justify-between gap-2 border-t border-[#C6922B]/18 pt-3">
                          <span className="text-base font-bold tracking-tight text-[#2C1E16]">
                            {formatINR(item.price)}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9E7B1C] transition-colors group-hover:text-[#2C1E16]">
                            <span>Details &amp; pairing</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Interactive Bottom-Sheet Modal (mobile sheet / desktop centered dialog) */}
      <AnimatePresence>
        {selectedItem && (
          <div
            className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-item-sheet-title"
          >
            {/* Backdrop */}
            <motion.button
              type="button"
              aria-label="Close item details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-[#2C1E16]/45 backdrop-blur-[2px]"
            />

            {/* Bottom Sheet Panel */}
            <motion.div
              key={selectedItem.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 64, scale: 0.98 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 48, scale: 0.98 }
              }
              transition={{
                type: "spring",
                stiffness: 340,
                damping: 32,
                mass: 0.85,
              }}
              className="relative z-10 max-h-[88dvh] w-full overflow-y-auto rounded-t-3xl border border-[#E5D9C8] bg-[#FAF6F0] px-5 pb-7 pt-3 shadow-2xl shadow-[#2C1E16]/25 sm:max-w-lg sm:rounded-3xl sm:p-6"
            >
              {/* Mobile drag handle */}
              <div
                aria-hidden="true"
                className="mx-auto mb-3 h-1.5 w-11 rounded-full bg-[#C6922B]/35 sm:hidden"
              />

              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    {selectedItem.isVeg && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2E7D32]/25 bg-[#2E7D32]/8 px-2.5 py-0.5 text-[11px] font-semibold text-[#2E7D32]">
                        <VegIcon size="sm" className="h-3.5 w-3.5" />
                        Pure Veg
                      </span>
                    )}
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9E7B1C]">
                      {selectedItem.categoryLabel}
                    </span>
                    {selectedItem.isBestseller && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#C6922B] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#FAF6F0]">
                        <Sparkles className="h-2.5 w-2.5" />
                        Bestseller
                      </span>
                    )}
                  </div>

                  <h3
                    id="menu-item-sheet-title"
                    className="mt-2.5 font-serif text-2xl font-bold leading-tight text-[#2C1E16]"
                  >
                    {selectedItem.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E5D9C8] bg-[#F2EAE0] text-[#2C1E16] transition-colors hover:border-[#C6922B]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Price & Full Description */}
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-serif text-2xl font-bold text-[#2C1E16]">
                  {formatINR(selectedItem.price)}
                </span>
                <span className="text-xs font-medium text-[#6E5D4B]">
                  Freshly prepared · Taxes inclusive
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#6E5D4B] sm:text-[15px]">
                {selectedItem.description}
              </p>

              {/* Suggested Pairing Card */}
              {suggestedPairing && (
                <div className="mt-5 rounded-2xl border border-[#C6922B]/35 bg-[#F2EAE0] p-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#9E7B1C]">
                    <UtensilsCrossed className="h-3.5 w-3.5 text-[#C6922B]" />
                    <span>Best Paired With · {suggestedPairing.categoryLabel}</span>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        {suggestedPairing.isVeg && <VegIcon size="sm" />}
                        <p className="truncate font-serif text-base font-bold text-[#2C1E16]">
                          {suggestedPairing.name}
                        </p>
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[#6E5D4B]">
                        {suggestedPairing.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedItem(suggestedPairing)}
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-xl border border-[#C6922B]/40 bg-[#FAF6F0] px-3 text-xs font-semibold text-[#2C1E16] transition-colors hover:border-[#C6922B] hover:bg-[#C6922B] hover:text-[#FAF6F0]"
                    >
                      <span>{formatINR(suggestedPairing.price)}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(selectedItem)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[#C6922B] px-4 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#A3751D]"
                >
                  <MessageCircle className="h-4.5 w-4.5" />
                  <span>Order · {formatINR(selectedItem.price)}</span>
                </a>

                {suggestedPairing && (
                  <a
                    href={buildWhatsAppUrl(selectedItem, suggestedPairing)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl border border-[#2C1E16]/20 bg-[#2C1E16] px-4 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#3F2C21]"
                  >
                    <span>
                      Order Combo ·{" "}
                      {formatINR(selectedItem.price + suggestedPairing.price)}
                    </span>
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
