"use client";

import React, { useMemo, useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import {
  ALL_MENU_ITEMS,
  MENU_CATEGORIES,
  formatINR,
  type MenuCategoryId,
} from "@/data/menu";
import { CAFE_INFO } from "@/data/store";

const TAB_LABELS: Record<MenuCategoryId, string> = {
  "hot-beverages": "HOT COFFEE",
  "cold-beverages": "COLD BEVERAGES",
  "fast-food": "FAST FOOD",
  snacks: "SNACKS",
};

export function MenuClient() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>("hot-beverages");
  // Lightweight pre-order tray state (ready for tomorrow's full cart wiring)
  const [cart, setCart] = useState<Record<string, number>>({});

  const currentCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeCategory) ??
    MENU_CATEGORIES[0];

  const updateQty = (itemId: string, delta: number) => {
    setCart((prev) => {
      const next = (prev[itemId] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: next };
    });
  };

  const cartSummary = useMemo(() => {
    let count = 0;
    let total = 0;
    const lines: string[] = [];

    for (const [id, qty] of Object.entries(cart)) {
      const item = ALL_MENU_ITEMS.find((m) => m.id === id);
      if (!item) continue;
      count += qty;
      total += item.price * qty;
      lines.push(`${qty}× ${item.name} (${formatINR(item.price * qty)})`);
    }

    const msg =
      lines.length > 0
        ? `Hi Mera Mehfil Cafe! I'd like to pre-order:\n${lines.join("\n")}\nTotal: ${formatINR(total)}`
        : "Hi Mera Mehfil Cafe! I'd like to place a pre-order.";

    return {
      count,
      total,
      whatsappHref: `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`,
    };
  }, [cart]);

  return (
    <div className="w-full">
      {/* Sleek Dark-Mode Category Underline Tabs */}
      <div className="sticky top-[64px] z-10 border-b border-[#FAF6F0]/12 bg-[#110E09]/92 backdrop-blur-md min-[821px]:top-[calc(64*var(--u))]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="-mb-px flex items-center gap-6 overflow-x-auto no-scrollbar sm:gap-9"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`font-jost inline-flex h-[50px] shrink-0 items-center border-b-2 px-0.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-colors cursor-pointer sm:text-xs ${
                    isActive
                      ? "border-[#C6922B] text-[#FAF6F0]"
                      : "border-transparent text-[#FAF6F0]/55 hover:border-[#FAF6F0]/25 hover:text-[#FAF6F0]"
                  }`}
                >
                  {TAB_LABELS[category.id]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Category Intro & Hairline Menu Ledger */}
      <div className="mx-auto max-w-5xl px-4 pb-28 pt-10 sm:px-6 sm:pt-14">
        {/* Category Header */}
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4 border-b border-[#FAF6F0]/18 pb-5">
          <div className="min-w-0">
            <p className="eb text-[11px]">{TAB_LABELS[currentCategory.id]}</p>
            <h2 className="h mt-1.5 text-2xl leading-tight tracking-[0.04em] sm:text-4xl">
              {currentCategory.label}
            </h2>
            <p className="font-castoro mt-1.5 text-base italic text-[#FAF6F0]/72 sm:text-lg">
              {currentCategory.tagline}
            </p>
          </div>
          <span className="font-jost shrink-0 pb-1 text-[11px] font-semibold tabular-nums uppercase tracking-[0.2em] text-[#C6922B]">
            {currentCategory.items.length.toString().padStart(2, "0")} Selections
          </span>
        </div>

        {/* Hairline Ledger Rows (1 col mobile, 2 cols desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-12 lg:gap-x-16">
          {currentCategory.items.map((item) => {
            const qty = cart[item.id] ?? 0;

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between border-b border-[#FAF6F0]/12 py-6"
              >
                <div>
                  {/* Row 1: Veg Dot + Castoro Cream Name | Tabular Burnished Gold Price */}
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        title="100% Pure Vegetarian"
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#43A047]"
                      />
                      <h3 className="font-castoro text-[19px] font-normal leading-snug text-[#FAF6F0] sm:text-[21px]">
                        {item.name}
                      </h3>
                    </div>
                    <span className="font-jost shrink-0 text-[16px] font-semibold tabular-nums tracking-tight text-[#C6922B]">
                      {formatINR(item.price)}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="mt-2 pl-4 text-[13.5px] leading-relaxed text-[#FAF6F0]/[0.68]">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Row: SIGNATURE micro-label + Outlined Gold + ADD pill */}
                <div className="mt-4 flex items-center justify-between gap-3 pl-4">
                  <span className="font-jost text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C6922B]">
                    {item.isBestseller ? "SIGNATURE" : "PURE VEG"}
                  </span>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                      aria-label={`Add ${item.name} to pre-order`}
                      className="btn min-h-[38px] px-4 text-[11px]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>ADD</span>
                    </button>
                  ) : (
                    <div className="inline-flex min-h-[38px] items-center rounded-full border-[1.5px] border-[#C6922B] bg-[#C6922B]/12 text-[#FAF6F0]">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        aria-label={`Remove one ${item.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#C6922B] transition-colors hover:bg-[#C6922B] hover:text-[#17130F] cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-jost min-w-[24px] text-center text-xs font-semibold tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        aria-label={`Add one more ${item.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#C6922B] transition-colors hover:bg-[#C6922B] hover:text-[#17130F] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* All Categories Quick Jump Hint */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF6F0]/12 pt-6 text-xs text-[#FAF6F0]/60">
          <p className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#43A047]" />
            All dishes are 100% pure-vegetarian · Prepared fresh opposite UCO Bank, CL-1
          </p>
          <span className="font-jost uppercase tracking-[0.16em] text-[#C6922B]/85">
            {MENU_CATEGORIES.map((c) => c.items.length).reduce((a, b) => a + b, 0)}{" "}
            Total Plates
          </span>
        </div>
      </div>

      {/* Slim Bottom Pre-Order Tray (appears when items are added) */}
      {cartSummary.count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#C6922B]/35 bg-[#17130F]/95 px-4 pb-[max(0.9rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-jost flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C6922B]">
                <Check className="h-3.5 w-3.5" />
                {cartSummary.count}{" "}
                {cartSummary.count === 1 ? "Item" : "Items"} Selected
              </p>
              <p className="font-castoro text-lg tabular-nums text-[#FAF6F0]">
                {formatINR(cartSummary.total)}
              </p>
            </div>

            <a
              href={cartSummary.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-solid min-h-[44px] shrink-0 px-5 text-[11.5px]"
            >
              Pre-Order →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
