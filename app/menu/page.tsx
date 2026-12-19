import React from "react";
import type { Metadata } from "next";
import { CAFE_INFO } from "@/data/store";
import { VegIcon } from "@/components/VegIcon";
import { MenuClient } from "@/components/MenuClient";
import { FadeUp } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: `Menu | ${CAFE_INFO.name}`,
  description:
    "Explore our 100% pure-vegetarian menu: Tandoori Paneer Pizza, Crispy Veg Burgers, Thick Cold Coffee, Shakes, and Warm Desserts in Basanti Nagar, Rourkela.",
};

export default function MenuPage() {
  return (
    <div className="w-full">
      <section className="bg-cream-radial border-b border-[#EAE0CE]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <FadeUp immediate>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#2E7D32]/25 bg-[#FFFDF9] px-3 py-1 text-xs font-semibold text-[#2E7D32]">
              <VegIcon size="sm" />
              <span>100% Pure-Veg Evening Menu</span>
            </div>
            <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#2A2118] sm:text-4xl">
              Fresh Bites &amp; Chilled Sips
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6E5D4B] sm:text-base">
              Made fresh every evening opposite UCO Bank, CL-1. All items are
              vegetarian, pocket-friendly, and available for dine-in, takeout,
              or curbside pickup.
            </p>
          </FadeUp>
        </div>
      </section>

      <MenuClient />
    </div>
  );
}
