import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollytellingHome } from "@/components/ScrollytellingHome";
import { CAFE_INFO, getWhatsAppOrderUrl } from "@/data/store";

const DIRECTIONS_URL = "https://maps.app.goo.gl/UXsVmjePduyGmqFW6";
const INSTAGRAM_URL = "https://www.instagram.com/";

export default function HomePage() {
  return (
    <div className="w-full overflow-x-clip bg-transparent text-[#2C1E16]">
      {/* Editorial Wordmark, Sticky Underline Tabs, Framed Photo & Printed Menu */}
      <ScrollytellingHome />

      {/* 1. Calm About Mera Mehfil Story Strip */}
      <section
        id="about"
        className="w-full scroll-mt-28 border-t border-[#2C1E16]/15 bg-[#F2EAE0]/40 backdrop-blur-[2px]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start md:gap-12">
            <div className="md:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6922B]">
                About Mera Mehfil
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal leading-tight tracking-tight text-[#2C1E16]">
                Warmth, hygiene &amp; honest craft.
              </h2>
            </div>

            <div className="max-w-2xl space-y-5 md:col-span-8">
              <p className="text-base leading-relaxed text-[#2C1E16]/90 sm:text-[17px]">
                Set directly opposite UCO Bank, CL-1 in Basanti Nagar,{" "}
                <strong className="font-semibold text-[#2C1E16]">
                  Mera Mehfil Cafe
                </strong>{" "}
                is a 100% pure-vegetarian evening retreat designed for unhurried
                conversations, freshly brewed cups, and pocket-friendly bites
                that welcome Rourkela’s students, neighbors, and families.
              </p>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#2C1E16]/15 pt-5 text-xs font-medium uppercase tracking-[0.16em] text-[#5C4B3B]">
                <span>100% Pure Veg</span>
                <span>{CAFE_INFO.rating.toFixed(1)} · {CAFE_INFO.reviewCount} Reviews</span>
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center gap-1 text-[#2C1E16] underline decoration-[#C6922B] underline-offset-4 transition-colors hover:text-[#C6922B]"
                >
                  <span>Read Our Story</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Clean 2-Column Print-Style Visit Us Footer */}
      <footer
        id="visit"
        className="w-full scroll-mt-28 border-t border-[#2C1E16]/15 bg-[#FAF6F0]/45 pb-[max(3rem,calc(env(safe-area-inset-bottom)+1.5rem))] pt-16 backdrop-blur-[2px] sm:pt-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 border-b border-[#2C1E16]/15 pb-14 md:grid-cols-2 md:gap-16">
            {/* Column 1: Visit Us & Directions */}
            <div className="space-y-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6922B]">
                  Visit Us
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-[#2C1E16]">
                  Opposite UCO Bank, CL-1
                </h2>
              </div>

              <p className="max-w-md text-sm leading-relaxed text-[#5C4B3B] sm:text-[15px]">
                {CAFE_INFO.address}
              </p>

              <p className="text-xs tracking-wide text-[#5C4B3B]">
                Free parking outside · UPI, NFC &amp; cash accepted
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#C6922B] px-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6F0] transition-colors hover:bg-[#9A6F1B]"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={getWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-[0.16em] text-[#2C1E16] underline decoration-[#2C1E16]/30 underline-offset-4 transition-colors hover:decoration-[#C6922B] hover:text-[#9A6F1B]"
                >
                  WhatsApp
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-[0.16em] text-[#2C1E16] underline decoration-[#2C1E16]/30 underline-offset-4 transition-colors hover:decoration-[#C6922B] hover:text-[#9A6F1B]"
                >
                  Instagram
                </a>
              </div>
            </div>

            {/* Column 2: Print-Style Opening Hours */}
            <div className="space-y-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6922B]">
                  Opening Hours
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-[#2C1E16]">
                  Evenings, daily.
                </h2>
              </div>

              <dl className="divide-y divide-[#2C1E16]/15 border-t border-b border-[#2C1E16]/15 text-sm">
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="font-serif text-base text-[#2C1E16]">
                    Monday – Saturday
                  </dt>
                  <dd className="shrink-0 font-sans text-sm tabular-nums text-[#5C4B3B]">
                    4:30 PM – 10:30 PM
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="font-serif text-base text-[#2C1E16]">Sunday</dt>
                  <dd className="shrink-0 font-sans text-sm tabular-nums text-[#5C4B3B]">
                    4:00 PM – 10:30 PM
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="font-serif text-base text-[#2C1E16]">Phone</dt>
                  <dd className="shrink-0 font-sans text-sm tabular-nums">
                    <a
                      href={CAFE_INFO.phoneHref}
                      className="text-[#2C1E16] underline decoration-[#C6922B]/70 underline-offset-4 transition-colors hover:text-[#9A6F1B]"
                    >
                      {CAFE_INFO.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Minimal Copyright Row */}
          <div className="flex flex-col items-center justify-between gap-3 pt-8 text-center text-xs text-[#5C4B3B] sm:flex-row sm:text-left">
            <p>
              © {new Date().getFullYear()}{" "}
              <span className="font-serif text-sm text-[#2C1E16]">
                Mera Mehfil Cafe
              </span>{" "}
              · Basanti Nagar, Rourkela. All rights reserved.
            </p>
            <div className="flex items-center gap-5 uppercase tracking-[0.14em] text-[11px]">
              <Link
                href="/menu"
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#2C1E16]"
              >
                Menu
              </Link>
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#2C1E16]"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#2C1E16]"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
