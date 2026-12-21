import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { FloatingChatButton } from "@/components/FloatingChatButton";
import { MenuClient } from "@/components/MenuClient";
import { CAFE_INFO } from "@/data/store";

export const metadata: Metadata = {
  title: `The House Menu | ${CAFE_INFO.name}`,
  description:
    "Explore Mera Mehfil Cafe's 100% pure-vegetarian evening menu: Hot Coffee, Cold Beverages, Fast Food, and Sharing Snacks opposite UCO Bank, CL-1, Basanti Nagar, Rourkela.",
};

export default function MenuPage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#110E09] text-[#FAF6F0]">
      <Navbar solid />
      <FloatingChatButton />

      {/* Editorial Stage-Black Menu Header */}
      <section className="w-full border-b border-[#FAF6F0]/12 pt-[calc(64*var(--u)+44px)] pb-10 max-[820px]:pt-24 max-[820px]:pb-8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="eb text-[11px] sm:text-xs">
            MENU — PURE VEGETARIAN
          </p>
          <h1 className="h mt-3 text-[clamp(34px,7vw,58px)] leading-[1.04] tracking-[0.04em]">
            THE HOUSE{" "}
            <span
              className="italic text-[#C6922B]"
              style={{ WebkitTextStroke: "0.35px #C6922B" }}
            >
              MENU.
            </span>
          </h1>
          <p className="font-castoro mt-3 max-w-xl text-lg italic leading-relaxed text-[#FAF6F0]/78 sm:text-xl">
            100% pure-vegetarian plates, slow-brewed pours, and evening bites
            crafted to order opposite UCO Bank, CL-1.
          </p>

          <div className="font-jost mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0]/60">
            <span>Mon–Sat · 4:30 PM – 10:30 PM</span>
            <span>Sun · 4:00 PM – 10:30 PM</span>
          </div>
        </div>
      </section>

      {/* Interactive Dark-Mode Underline Tabs & Ledger */}
      <MenuClient />

      {/* Minimal Stage-Black Copyright Footer */}
      <footer className="w-full border-t border-[#FAF6F0]/12 bg-[#110E09] pb-[max(2.5rem,calc(env(safe-area-inset-bottom)+1.5rem))] pt-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <div>
            <p className="font-castoro text-base text-[#FAF6F0]">
              MERA <span className="text-[#C6922B]">MEHFIL</span> CAFE
            </p>
            <p className="mt-0.5 text-xs text-[#FAF6F0]/55">
              © {new Date().getFullYear()} {CAFE_INFO.name} · Basanti Nagar,
              Rourkela. All rights reserved.
            </p>
          </div>
          <div className="font-jost flex items-center gap-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF6F0]/65">
            <Link href="/" className="transition-colors hover:text-[#C6922B]">
              Story
            </Link>
            <Link
              href="/events"
              className="transition-colors hover:text-[#C6922B]"
            >
              Events
            </Link>
            <a
              href={CAFE_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#C6922B]"
            >
              Visit
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
