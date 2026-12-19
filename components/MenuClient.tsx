"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";
import {
  CATEGORIES,
  MENU_ITEMS,
  getWhatsAppOrderUrl,
  type Category,
} from "@/data/store";
import { VegIcon } from "./VegIcon";

type FilterOption = "All" | Category;

const FILTER_TABS: FilterOption[] = ["All", ...CATEGORIES];

export function MenuClient() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("All");

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const countFor = (tab: FilterOption) =>
    tab === "All"
      ? MENU_ITEMS.length
      : MENU_ITEMS.filter((item) => item.category === tab).length;

  return (
    <div className="w-full">
      {/* Sticky Horizontal-Scroll Category Tabs */}
      <div className="sticky top-16 z-30 border-b border-[#EAE0CE] bg-[#FDF8F0]/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-2.5 sm:px-6">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex gap-2 overflow-x-auto pb-0.5 no-scrollbar"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab)}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? "border-[#C59B27] bg-[#C59B27] text-[#FFFDF9] shadow-sm shadow-[#9E7B1C]/20"
                      : "border-[#EAE0CE] bg-[#FFFDF9] text-[#6E5D4B] hover:border-[#C59B27]/60 hover:text-[#2A2118]"
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none font-semibold ${
                      isActive
                        ? "bg-[#FFFDF9]/25 text-[#FFFDF9]"
                        : "bg-[#F5E9C6] text-[#9E7B1C]"
                    }`}
                  >
                    {countFor(tab)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E5D4B]">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <VegIcon size="sm" />
            Showing {filteredItems.length} pure-veg{" "}
            {filteredItems.length === 1 ? "item" : "items"}
            {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
          </span>
          <span className="hidden sm:inline">
            Tap “Order on WhatsApp” to send a pre-filled message
          </span>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3 lg:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#EAE0CE] bg-[#FFFDF9] p-4 transition-colors hover:border-[#C59B27]/60 sm:p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <VegIcon size="sm" className="mt-1.5" />
                      <div className="min-w-0">
                        <h2 className="font-serif text-lg font-bold leading-snug text-[#2A2118]">
                          {item.name}
                        </h2>
                        <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-[#6E5D4B]/85">
                          {item.category}
                        </p>
                      </div>
                    </div>

                    {item.badge && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F5E9C6] px-2.5 py-1 text-[11px] font-semibold text-[#9E7B1C]">
                        <Sparkles className="h-3 w-3 text-[#C59B27]" />
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#6E5D4B]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#EAE0CE]/85 pt-3.5">
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-wide text-[#6E5D4B]">
                      Price
                    </span>
                    <p className="text-lg font-bold leading-tight text-[#2A2118]">
                      ₹{item.price}
                    </p>
                  </div>

                  <a
                    href={getWhatsAppOrderUrl(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border border-[#C59B27]/45 bg-[#FDF8F0] px-3.5 text-xs font-semibold text-[#2A2118] transition-all hover:border-[#C59B27] hover:bg-[#C59B27] hover:text-[#FFFDF9] sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#2E7D32] transition-colors group-hover:text-[#FFFDF9]" />
                    <span>Order on WhatsApp</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Helpful Note */}
        <div className="mt-8 rounded-2xl border border-[#EAE0CE] bg-[#F5E9C6]/45 p-4 text-center sm:p-5">
          <p className="text-sm font-medium text-[#2A2118]">
            Planning a group order or birthday treat in Basanti Nagar?
          </p>
          <p className="mt-1 text-xs text-[#6E5D4B] sm:text-sm">
            Ping us on WhatsApp before 4:30 PM so we can keep everything warm
            and ready for your evening pickup.
          </p>
          <a
            href={getWhatsAppOrderUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3.5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-[#C59B27] px-5 text-sm font-semibold text-[#FFFDF9] transition-colors hover:bg-[#9E7B1C]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Message for Bulk / Custom Order</span>
          </a>
        </div>
      </div>
    </div>
  );
}
