import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Camera,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Wallet,
  ArrowRight,
} from "lucide-react";
import {
  CAFE_INFO,
  CUSTOMER_REVIEWS,
  GALLERY_PLACEHOLDERS,
} from "@/data/store";
import { VegIcon } from "@/components/VegIcon";
import { FadeUp } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: `About & Reviews | ${CAFE_INFO.name}`,
  description:
    "Discover the story behind Mera Mehfil Cafe—Basanti Nagar's cozy, hygienic, pocket-friendly 100% pure-veg evening cafe with a 5.0★ Google rating.",
};

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-cream-radial border-b border-[#EAE0CE]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
          <FadeUp immediate>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F5E9C6] px-3 py-1 text-xs font-semibold text-[#9E7B1C]">
              <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
              <span>Our Story</span>
            </div>
            <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#2A2118] sm:text-4xl">
              A Warm Corner Made for Evening Conversations
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#6E5D4B] sm:text-base">
              Tucked right in front of UCO Bank, CL-1 in Basanti Nagar,{" "}
              {CAFE_INFO.name} was built with one simple promise: great pure-veg
              comfort food, spotless hygiene, and prices that welcome students
              and families every single evening.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Story Card */}
      <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
        <FadeUp>
          <div className="rounded-2xl border border-[#EAE0CE] bg-[#FFFDF9] p-5 sm:p-8">
            <div className="grid gap-6 md:grid-cols-12 md:items-center">
              <div className="space-y-4 md:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9E7B1C]">
                  <MapPin className="h-3.5 w-3.5 text-[#C59B27]" />
                  <span>Opposite UCO Bank, CL-1 · Basanti Colony</span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-[#2A2118] sm:text-3xl">
                  Cozy. Hygienic. Pocket-Friendly.
                </h2>
                <p className="text-sm leading-relaxed text-[#6E5D4B] sm:text-base">
                  Whether you are unwinding after college classes, picking up a
                  cheesy pizza for the family, or catching up with friends over
                  thick cold coffee, Mera Mehfil is meant to feel unhurried and
                  welcoming. Every order is freshly prepared inside our 100%
                  vegetarian kitchen—never rushed, always clean, and priced
                  fairly for our Rourkela neighborhood.
                </p>

                <div className="pt-1">
                  <Link
                    href="/menu"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#C59B27] px-5 text-sm font-semibold text-[#FFFDF9] transition-colors hover:bg-[#9E7B1C]"
                  >
                    <span>Browse the Menu</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:col-span-5 md:grid-cols-1">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Spotless Hygiene",
                    text: "Fresh ingredients, sanitized seating, and dedicated pure-veg prep.",
                  },
                  {
                    icon: Wallet,
                    title: "Honest Pricing",
                    text: "Menu favorites ranging from ₹69 to ₹189 for everyday hangouts.",
                  },
                  {
                    icon: HeartHandshake,
                    title: "Neighborhood Warmth",
                    text: "Friendly owner hospitality with quick dine-in & takeout care.",
                  },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="flex items-start gap-3 rounded-2xl border border-[#EAE0CE] bg-[#FDF8F0] p-3.5"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C59B27]/30 bg-[#F5E9C6] text-[#9E7B1C]">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <h3 className="font-serif text-base font-semibold text-[#2A2118]">
                          {pillar.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#6E5D4B]">
                          {pillar.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* Placeholder Photo Grid */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-14">
        <FadeUp>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9E7B1C]">
                Cafe Gallery
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#2A2118] sm:text-3xl">
                Glimpses of Mehfil
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE0CE] bg-[#FFFDF9] px-3 py-1 text-xs font-medium text-[#6E5D4B]">
              <Camera className="h-3.5 w-3.5 text-[#C59B27]" />
              Photo placeholders · ready for cafe shoots
            </span>
          </div>
        </FadeUp>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {GALLERY_PLACEHOLDERS.map((slot, idx) => (
            <FadeUp key={slot.id} delay={idx * 0.04}>
              <div className="group overflow-hidden rounded-2xl border border-[#EAE0CE] bg-[#FFFDF9] p-2.5 transition-colors hover:border-[#C59B27]/55">
                <div
                  className={`${slot.aspect} relative flex flex-col items-center justify-center rounded-xl border border-dashed border-[#C59B27]/35 bg-gradient-to-br from-[#F5E9C6]/65 via-[#FDF8F0] to-[#EAE0CE]/45 p-4 text-center`}
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B27]/30 bg-[#FFFDF9] text-[#9E7B1C] shadow-xs transition-transform group-hover:scale-105">
                    <Camera className="h-4.5 w-4.5" />
                  </span>
                  <p className="mt-2.5 font-serif text-sm font-semibold text-[#2A2118] sm:text-base">
                    {slot.title}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[#6E5D4B] sm:text-xs">
                    {slot.caption}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <section
        id="reviews"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-12 sm:px-6 sm:pt-16"
      >
        <FadeUp>
          <div className="rounded-2xl border border-[#EAE0CE] bg-[#FFFDF9] p-5 sm:p-8">
            <div className="flex flex-col justify-between gap-5 border-b border-[#EAE0CE] pb-6 md:flex-row md:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9E7B1C]">
                  Guest Voices
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[#2A2118] sm:text-3xl">
                  What Basanti Nagar Says
                </h2>
                <p className="mt-1.5 text-sm text-[#6E5D4B]">
                  Sample highlights reflecting what guests love most about our
                  evening cafe.
                </p>
              </div>

              {/* Google Rating Summary Badge */}
              <div className="flex items-center gap-4 rounded-2xl border border-[#C59B27]/35 bg-[#F5E9C6]/65 px-5 py-4">
                <div className="text-center">
                  <div className="font-serif text-3xl font-bold leading-none text-[#2A2118]">
                    {CAFE_INFO.rating.toFixed(1)}
                  </div>
                  <div className="mt-1 text-[11px] font-semibold text-[#6E5D4B]">
                    out of 5.0
                  </div>
                </div>
                <div className="h-10 w-px bg-[#C59B27]/30" />
                <div>
                  <div
                    className="flex items-center gap-0.5"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#C59B27] text-[#C59B27]"
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#2A2118]">
                    {CAFE_INFO.reviewCount} Google Reviews
                  </p>
                  <p className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2E7D32]">
                    <VegIcon size="sm" className="h-3 w-3" />
                    100% Pure Veg Verified
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {CUSTOMER_REVIEWS.map((review, idx) => (
                <FadeUp key={review.id} delay={idx * 0.05}>
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-[#EAE0CE] bg-[#FDF8F0] p-5 transition-colors hover:border-[#C59B27]/55">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star
                              key={i}
                              className="h-4 w-4 fill-[#C59B27] text-[#C59B27]"
                            />
                          ))}
                        </div>
                        <span className="rounded-full bg-[#F5E9C6] px-2.5 py-0.5 text-[11px] font-semibold text-[#9E7B1C]">
                          {review.highlight}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#2A2118] sm:text-[15px]">
                        “{review.quote}”
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#EAE0CE] pt-3">
                      <div>
                        <p className="text-sm font-semibold text-[#2A2118]">
                          {review.author}
                        </p>
                        <p className="text-xs text-[#6E5D4B]">{review.role}</p>
                      </div>
                      <span className="text-[11px] font-medium text-[#6E5D4B]">
                        {review.date}
                      </span>
                    </div>
                  </article>
                </FadeUp>
              ))}
            </div>
          </div>
        </FadeUp>
      </section>
    </div>
  );
}
