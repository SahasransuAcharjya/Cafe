import React from "react";
import Link from "next/link";
import {
  Clock,
  ExternalLink,
  HeartHandshake,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Sparkles,
  Star,
} from "lucide-react";
import { ScrollytellingHome } from "@/components/ScrollytellingHome";
import { OpenStatusPill } from "@/components/OpenStatusPill";
import { VegIcon } from "@/components/VegIcon";
import { FadeUp } from "@/components/MotionPrimitives";
import { CAFE_INFO, getWhatsAppOrderUrl } from "@/data/store";

const DIRECTIONS_URL = "https://maps.app.goo.gl/UXsVmjePduyGmqFW6";
const INSTAGRAM_URL = "https://www.instagram.com/";

export default function HomePage() {
  return (
    <div className="w-full overflow-x-clip bg-[#FAF6F0] text-[#2C1E16]">
      {/* Scrollytelling Header, Sticky Morphing Centerpiece, Filter Pills & Menu Grid */}
      <ScrollytellingHome />

      {/* 1. About Mera Mehfil Story Strip */}
      <section
        id="about"
        className="w-full border-t border-[#E5D9C8] bg-[#F2EAE0]/55"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <FadeUp>
            <div className="rounded-3xl border border-[#C6922B]/30 bg-[#FAF6F0] p-5 sm:p-8 lg:p-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C6922B]/30 bg-[#F2EAE0] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#9E7B1C]">
                    <Sparkles className="h-3.5 w-3.5 text-[#C6922B]" />
                    <span>About Mera Mehfil</span>
                  </div>

                  <h2 className="mt-3 font-serif text-2xl font-bold leading-snug text-[#2C1E16] sm:text-3xl">
                    A cozy, pure-veg corner built for Basanti Colony evenings.
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#6E5D4B] sm:text-base">
                    Right in front of UCO Bank, CL-1 in Basanti Nagar,{" "}
                    <strong className="font-semibold text-[#2C1E16]">
                      Mera Mehfil Cafe
                    </strong>{" "}
                    pairs freshly crafted vegetarian bites with warm amber
                    lighting, spotless hygiene, and pocket-friendly prices—a
                    relaxed hangout for friends, students, and families across
                    Rourkela.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
                  <span className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#2E7D32]/25 bg-[#F2EAE0] px-3 py-1.5 text-xs font-semibold text-[#2E7D32]">
                    <VegIcon size="sm" />
                    100% Pure Veg
                  </span>
                  <span className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#C6922B]/35 bg-[#F2EAE0] px-3 py-1.5 text-xs font-semibold text-[#2C1E16]">
                    <Star className="h-3.5 w-3.5 fill-[#C6922B] text-[#C6922B]" />
                    {CAFE_INFO.rating.toFixed(1)} · {CAFE_INFO.reviewCount}{" "}
                    Reviews
                  </span>
                  <span className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#E5D9C8] bg-[#F2EAE0] px-3 py-1.5 text-xs font-semibold text-[#6E5D4B]">
                    <HeartHandshake className="h-3.5 w-3.5 text-[#C6922B]" />
                    Warm Hospitality
                  </span>
                  <Link
                    href="/about"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#C6922B]/40 bg-[#FAF6F0] px-4 text-xs font-semibold text-[#9E7B1C] transition-colors hover:border-[#C6922B] hover:bg-[#F2EAE0] hover:text-[#2C1E16]"
                  >
                    <span>Read Our Full Story</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 2. Visit Us Card */}
      <section id="visit" className="w-full bg-[#FAF6F0]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <FadeUp>
            <div className="rounded-3xl border border-[#C6922B]/30 bg-[#F2EAE0] p-5 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
                {/* Left: Heading, Address & Hours */}
                <div className="space-y-4 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9E7B1C]">
                      Visit Us
                    </span>
                    <OpenStatusPill variant="compact" />
                  </div>

                  <h2 className="font-serif text-2xl font-bold leading-snug text-[#2C1E16] sm:text-3xl">
                    Drop by this evening opposite UCO Bank, CL-1.
                  </h2>

                  <p className="flex items-start gap-2.5 text-sm leading-relaxed text-[#6E5D4B] sm:text-base">
                    <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#C6922B]" />
                    <span>{CAFE_INFO.address}</span>
                  </p>

                  {/* Opening Hours Grid */}
                  <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                    <div className="flex items-center gap-2.5 rounded-2xl border border-[#E5D9C8] bg-[#FAF6F0] px-4 py-3">
                      <Clock className="h-4 w-4 shrink-0 text-[#C6922B]" />
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#9E7B1C]">
                          Mon – Sat
                        </p>
                        <p className="text-sm font-semibold text-[#2C1E16]">
                          4:30 PM – 10:30 PM
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 rounded-2xl border border-[#E5D9C8] bg-[#FAF6F0] px-4 py-3">
                      <Clock className="h-4 w-4 shrink-0 text-[#C6922B]" />
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#9E7B1C]">
                          Sunday
                        </p>
                        <p className="text-sm font-semibold text-[#2C1E16]">
                          4:00 PM – 10:30 PM
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Primary Gold Directions + Instagram & WhatsApp */}
                <div className="flex flex-col gap-3 lg:col-span-5">
                  <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#C6922B] px-5 text-base font-semibold text-[#FAF6F0] shadow-sm shadow-[#2C1E16]/10 transition-colors hover:bg-[#A3751D] active:scale-[0.99]"
                  >
                    <Navigation className="h-4.5 w-4.5 shrink-0" />
                    <span>Get Directions</span>
                    <ExternalLink className="h-4 w-4 shrink-0 opacity-85" />
                  </a>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <a
                      href={getWhatsAppOrderUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[#2E7D32]/30 bg-[#FAF6F0] px-4 text-sm font-semibold text-[#2E7D32] transition-colors hover:border-[#2E7D32] hover:bg-[#2E7D32] hover:text-[#FAF6F0]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>WhatsApp</span>
                    </a>

                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[#C6922B]/35 bg-[#FAF6F0] px-4 text-sm font-semibold text-[#2C1E16] transition-colors hover:border-[#C6922B] hover:bg-[#2C1E16] hover:text-[#FAF6F0]"
                    >
                      <Instagram className="h-4 w-4 shrink-0" />
                      <span>Instagram</span>
                    </a>
                  </div>

                  <p className="pt-0.5 text-center text-xs text-[#6E5D4B]">
                    Free parking outside · UPI, NFC &amp; cash accepted
                  </p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 3. Minimal Copyright Footer (with safe bottom padding for mobile thumb zone) */}
      <footer className="w-full border-t border-[#E5D9C8] bg-[#FAF6F0] pb-[max(2.75rem,calc(env(safe-area-inset-bottom)+1.5rem))] pt-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <div className="space-y-0.5">
            <p className="font-serif text-base font-bold text-[#2C1E16]">
              Mera <span className="text-[#C6922B]">Mehfil</span> Cafe
            </p>
            <p className="text-xs text-[#6E5D4B]">
              © {new Date().getFullYear()} {CAFE_INFO.name} · Basanti Nagar,
              Rourkela. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-medium text-[#6E5D4B]">
            <Link
              href="/menu"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#C6922B]"
            >
              Full Menu
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#C6922B]"
            >
              Story &amp; Reviews
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#C6922B]"
            >
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
