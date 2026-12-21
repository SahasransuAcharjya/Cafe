import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FloatingChatButton } from "@/components/FloatingChatButton";
import { CAFE_INFO, CUSTOMER_REVIEWS } from "@/data/store";

export const metadata: Metadata = {
  title: `About & Reviews | ${CAFE_INFO.name}`,
  description:
    "Discover the story behind Mera Mehfil Cafe in Basanti Nagar, Rourkela—a 100% pure-vegetarian evening corner with a 5.0★ Google rating.",
};

const HIGHLIGHTS = [
  {
    numeral: "01",
    title: "100% Pure Veg Kitchen",
    body: "Dedicated vegetarian preparation, crisp seasonal produce, and spotless counter hygiene on every evening service.",
  },
  {
    numeral: "02",
    title: "Crafted for Slow Evenings",
    body: "Warm amber lighting, comfortable seating, and familiar comfort plates made to order without rushing your table.",
  },
  {
    numeral: "03",
    title: "Honest Neighborhood Pricing",
    body: "Thoughtful cafe pours, burgers, and sharing platters priced fairly for Rourkela’s students, friends, and families.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#110E09] text-[#FAF6F0]">
      <Navbar solid />
      <FloatingChatButton />

      {/* Hero / Story Header */}
      <section className="w-full border-b border-[#FAF6F0]/12 pt-28 pb-14 md:pt-32 md:pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="eb text-[11px] sm:text-xs">ABOUT — OUR STORY</p>
          <h1 className="h mt-3.5 max-w-4xl text-[clamp(30px,6vw,54px)] leading-[1.06] tracking-[0.03em]">
            A QUIET CORNER, CRAFTED FOR EVERY{" "}
            <span
              className="italic text-[#C6922B]"
              style={{ WebkitTextStroke: "0.35px #C6922B" }}
            >
              MEHFIL.
            </span>
          </h1>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
            <p className="font-castoro text-xl italic leading-relaxed text-[#FAF6F0]/88 md:col-span-6 sm:text-2xl">
              “Good evenings need only three things: warm company, honest food,
              and a table that never hurries you.”
            </p>
            <div className="space-y-4 text-[15px] leading-relaxed text-[#FAF6F0]/[0.72] md:col-span-6">
              <p>
                Nestled directly opposite UCO Bank, CL-1 in Basanti Nagar,{" "}
                <strong className="font-medium text-[#FAF6F0]">
                  Mera Mehfil Cafe
                </strong>{" "}
                is a 100% pure-vegetarian neighborhood cafe built for slow
                Rourkela evenings—whether you are dropping in after college
                classes, catching up over thick cold coffee, or picking up
                comfort plates for the family.
              </p>
              <p>
                Every cup is poured fresh, every plate is layered to order, and
                our kitchen stays transparently clean from the first evening
                order at 4:30 PM until last call.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Highlights / Values Strip (3-column hairline grid) */}
      <section className="w-full border-b border-[#FAF6F0]/12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid grid-cols-1 divide-y divide-[#FAF6F0]/12 md:grid-cols-3 md:divide-x md:divide-y-0">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.numeral}
                className="py-9 md:px-8 md:py-12 first:md:pl-0 last:md:pr-0"
              >
                <span className="font-jost text-[11px] font-semibold tracking-[0.22em] text-[#C6922B]">
                  {item.numeral}
                </span>
                <h2 className="font-castoro mt-3 text-xl font-normal uppercase tracking-[0.04em] text-[#FAF6F0]">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#FAF6F0]/[0.72]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section id="reviews" className="w-full scroll-mt-24 py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 border-b border-[#FAF6F0]/12 pb-8 md:flex-row md:items-end">
            <div>
              <p className="eb text-[11px] sm:text-xs">GUEST VOICES</p>
              <h2 className="h mt-2.5 text-[clamp(26px,5vw,42px)] leading-[1.08] tracking-[0.04em]">
                WORDS FROM{" "}
                <span
                  className="italic text-[#C6922B]"
                  style={{ WebkitTextStroke: "0.25px #C6922B" }}
                >
                  OUR TABLE.
                </span>
              </h2>
            </div>

            {/* Burnished Gold Overall Rating */}
            <div className="flex items-center gap-4">
              <span className="font-castoro text-4xl leading-none tabular-nums text-[#C6922B] sm:text-5xl">
                {CAFE_INFO.rating.toFixed(1)}
              </span>
              <div>
                <div
                  className="flex items-center gap-1"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-[#C6922B] text-[#C6922B]"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <p className="font-jost mt-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0]/[0.72]">
                  {CAFE_INFO.reviewCount} Google Reviews
                </p>
              </div>
            </div>
          </div>

          {/* Review Cards Grid */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {CUSTOMER_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex h-full flex-col justify-between border border-[#C6922B]/20 bg-[#FAF6F0]/[0.03] p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3 w-3 fill-[#C6922B] text-[#C6922B]"
                          strokeWidth={1.5}
                        />
                      ))}
                    </div>
                    <span className="font-jost text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6922B]">
                      {review.highlight}
                    </span>
                  </div>

                  <p className="font-castoro mt-5 text-[18px] italic leading-relaxed text-[#FAF6F0]/92">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-[#FAF6F0]/10 pt-4">
                  <div>
                    <p className="font-jost text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]">
                      {review.author}
                    </p>
                    <p className="mt-0.5 text-xs text-[#FAF6F0]/55">
                      {review.role}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] text-[#FAF6F0]/50">
                    {review.date}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Leave a Review CTA */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-[#FAF6F0]/12 pt-8">
            <p className="text-sm text-[#FAF6F0]/[0.72]">
              Visited us recently in Basanti Nagar? Share your evening with us.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CAFE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn min-h-[44px] px-6 text-[11.5px]"
              >
                LEAVE A REVIEW →
              </a>
              <Link
                href="/menu"
                className="btn-solid min-h-[44px] px-6 text-[11.5px]"
              >
                EXPLORE MENU →
              </Link>
            </div>
          </div>
        </div>
      </section>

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
              href="/menu"
              className="transition-colors hover:text-[#C6922B]"
            >
              Menu
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-[#C6922B]"
            >
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
