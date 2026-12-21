import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Clock,
  Coffee,
  MessageCircle,
  ParkingSquare,
  Sparkles,
  Star,
  Store,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";
import {
  CAFE_INFO,
  CUSTOMER_REVIEWS,
  MENU_ITEMS,
  getWhatsAppOrderUrl,
} from "@/data/store";
import { VegIcon } from "@/components/VegIcon";
import { FadeUp } from "@/components/MotionPrimitives";

const WHY_MEHFIL = [
  {
    icon: UtensilsCrossed,
    title: "100% Veg Kitchen",
    description: "Pure vegetarian ingredients & spotless prep counter.",
    accent: "text-[#2E7D32] bg-[#2E7D32]/10 border-[#2E7D32]/20",
  },
  {
    icon: Wallet,
    title: "Pocket-Friendly",
    description: "Tasty evening bites priced cleanly from ₹69 to ₹189.",
    accent: "text-[#9E7B1C] bg-[#F5E9C6] border-[#C59B27]/30",
  },
  {
    icon: Store,
    title: "Dine-In / Takeout / Curbside",
    description: "Unwind inside or grab your order straight on the way.",
    accent: "text-[#9E7B1C] bg-[#F5E9C6] border-[#C59B27]/30",
  },
  {
    icon: ParkingSquare,
    title: "Free Parking Outside",
    description: "Hassle-free lot & street parking opposite UCO Bank.",
    accent: "text-[#9E7B1C] bg-[#F5E9C6] border-[#C59B27]/30",
  },
];

export default function HomePage() {
  const featuredItems = MENU_ITEMS.filter((item) => item.featured).slice(0, 4);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-cream-radial relative overflow-hidden border-b border-[#EAE0CE]">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 md:pb-20 md:pt-16">
          <div className="mx-auto max-w-2xl text-center md:mx-0 md:max-w-3xl md:text-left">
            <FadeUp immediate>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C59B27]/35 bg-[#F5E9C6]/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#9E7B1C] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
                <span>{CAFE_INFO.tagline}</span>
              </div>
            </FadeUp>

            <FadeUp immediate delay={0.05}>
              <h1 className="font-serif text-[2.15rem] font-bold leading-[1.14] tracking-tight text-[#2A2118] sm:text-5xl md:text-[3.5rem]">
                Basanti Colony’s Cozy Evening Hangout.
              </h1>
            </FadeUp>

            <FadeUp immediate delay={0.1}>
              <p className="mt-4 text-base leading-relaxed text-[#6E5D4B] sm:text-lg md:max-w-xl">
                Hand-tossed pure-veg pizzas, crisp burgers, thick cold coffee,
                and warm desserts served fresh every evening in front of UCO
                Bank, CL-1, Basanti Nagar.
              </p>
            </FadeUp>

            {/* Trust Pills */}
            <FadeUp immediate delay={0.15}>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <span className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#2E7D32]/25 bg-[#FFFDF9] px-3 py-1.5 text-xs font-semibold text-[#2E7D32] shadow-xs">
                  <VegIcon size="sm" />
                  100% Pure Veg
                </span>
                <span className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#C59B27]/35 bg-[#F5E9C6] px-3 py-1.5 text-xs font-semibold text-[#2A2118]">
                  <Star className="h-3.5 w-3.5 fill-[#C59B27] text-[#C59B27]" />
                  {CAFE_INFO.rating.toFixed(1)} ★ Rated
                </span>
                <span className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#EAE0CE] bg-[#FFFDF9] px-3 py-1.5 text-xs font-semibold text-[#6E5D4B]">
                  <Clock className="h-3.5 w-3.5 text-[#C59B27]" />
                  Opens 4:30 PM
                </span>
              </div>
            </FadeUp>

            {/* Full-width-on-mobile CTAs */}
            <FadeUp immediate delay={0.2}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
                <Link
                  href="/menu"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-[#C59B27] px-6 text-base font-semibold text-[#FFFDF9] shadow-sm shadow-[#9E7B1C]/20 transition-all hover:bg-[#9E7B1C] active:scale-[0.99] sm:w-auto"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </Link>
                <a
                  href={getWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl border border-[#C59B27]/45 bg-[#FFFDF9] px-6 text-base font-semibold text-[#2A2118] transition-all hover:border-[#C59B27] hover:bg-[#F5E9C6]/55 active:scale-[0.99] sm:w-auto"
                >
                  <MessageCircle className="h-4.5 w-4.5 text-[#2E7D32]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Customer Favorites - Horizontal Scroll Strip */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-14">
        <FadeUp>
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#9E7B1C] uppercase">
                Crowd Pleasers
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#2A2118] sm:text-3xl">
                Customer Favorites
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-xl px-2 text-sm font-semibold text-[#9E7B1C] transition-colors hover:text-[#2A2118]"
            >
              <span>Full Menu</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeUp>

        <div className="-mx-4 mt-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {featuredItems.map((item, idx) => (
            <FadeUp
              key={item.id}
              delay={idx * 0.05}
              className="w-[78vw] max-w-[290px] shrink-0 snap-start sm:w-auto sm:max-w-none"
            >
              <Link
                href="/menu"
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#EAE0CE] bg-[#FFFDF9] p-4 transition-all hover:border-[#C59B27]/60 hover:shadow-md hover:shadow-[#C59B27]/10"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <VegIcon size="sm" className="mt-1" />
                    {item.badge && (
                      <span className="inline-flex items-center rounded-full bg-[#F5E9C6] px-2.5 py-0.5 text-[11px] font-semibold text-[#9E7B1C]">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex h-24 items-center justify-center rounded-xl border border-dashed border-[#EAE0CE] bg-[#FDF8F0] transition-colors group-hover:border-[#C59B27]/40">
                    <Coffee className="h-7 w-7 text-[#C59B27]/55 transition-transform group-hover:scale-105" />
                  </div>

                  <h3 className="mt-3.5 font-serif text-lg font-semibold leading-snug text-[#2A2118] group-hover:text-[#9E7B1C]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#6E5D4B]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#EAE0CE]/80 pt-3">
                  <span className="text-base font-bold text-[#2A2118]">
                    ₹{item.price}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9E7B1C]">
                    View in Menu
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Why Mehfil? 2x2 Mobile Grid */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
        <FadeUp>
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-[#9E7B1C] uppercase">
              Pure Veg · Warm Hospitality
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#2A2118] sm:text-3xl">
              Why Mehfil?
            </h2>
          </div>
        </FadeUp>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {WHY_MEHFIL.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <FadeUp key={feature.title} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-[#EAE0CE] bg-[#FFFDF9] p-4 transition-colors hover:border-[#C59B27]/50 sm:p-5">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${feature.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3.5 font-serif text-base font-semibold leading-snug text-[#2A2118] sm:text-lg">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6E5D4B] sm:text-sm">
                    {feature.description}
                  </p>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </section>

      {/* Compact Reviews Preview Strip */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
        <FadeUp>
          <div className="rounded-2xl border border-[#EAE0CE] bg-[#FFFDF9] p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F5E9C6] px-3 py-1 text-xs font-semibold text-[#2A2118]">
                  <Star className="h-3.5 w-3.5 fill-[#C59B27] text-[#C59B27]" />
                  <span>
                    {CAFE_INFO.rating.toFixed(1)} / 5.0 ·{" "}
                    {CAFE_INFO.reviewCount} Google Reviews
                  </span>
                </div>
                <h2 className="mt-2.5 font-serif text-2xl font-bold text-[#2A2118] sm:text-3xl">
                  Loved by Basanti Nagar
                </h2>
              </div>

              <Link
                href="/about#reviews"
                className="inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-xl border border-[#EAE0CE] bg-[#FDF8F0] px-4 text-sm font-semibold text-[#9E7B1C] transition-colors hover:border-[#C59B27] hover:bg-[#F5E9C6]/60 sm:self-auto"
              >
                <span>Read All Reviews</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="-mx-2 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-2 pb-1 no-scrollbar md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
              {CUSTOMER_REVIEWS.map((review) => (
                <Link
                  key={review.id}
                  href="/about#reviews"
                  className="flex w-[78vw] max-w-[270px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#EAE0CE] bg-[#FDF8F0]/75 p-4 transition-colors hover:border-[#C59B27]/55 md:w-auto md:max-w-none"
                >
                  <div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-[#C59B27] text-[#C59B27]"
                        />
                      ))}
                    </div>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#2A2118]">
                      “{review.quote}”
                    </p>
                  </div>
                  <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#EAE0CE]/80 pt-2.5">
                    <span className="truncate text-xs font-semibold text-[#2A2118]">
                      {review.author}
                    </span>
                    <span className="shrink-0 rounded-full bg-[#F5E9C6] px-2 py-0.5 text-[10px] font-semibold text-[#9E7B1C]">
                      {review.highlight}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </FadeUp>
      </section>
    </div>
  );
}
