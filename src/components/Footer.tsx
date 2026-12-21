"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Phone, MessageCircle, Clock, Star } from "lucide-react";
import { CAFE_INFO, getWhatsAppOrderUrl } from "@/data/store";
import { VegIcon } from "./VegIcon";

export function Footer() {
  const pathname = usePathname();

  // All active routes now render their own stage-black footer
  if (
    pathname === "/" ||
    pathname.startsWith("/menu") ||
    pathname.startsWith("/about") ||
    pathname.startsWith("/contact")
  ) {
    return null;
  }

  return (
    <footer className="mt-16 border-t border-[#EAE0CE] bg-[#FFFDF9]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#C59B27]/40 bg-[#F5E9C6] font-serif text-sm font-bold text-[#9E7B1C]">
                M
              </span>
              <span className="font-serif text-xl font-bold text-[#2A2118]">
                {CAFE_INFO.name}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#6E5D4B]">
              {CAFE_INFO.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2E7D32]/25 bg-[#2E7D32]/8 px-2.5 py-1 text-xs font-semibold text-[#2E7D32]">
                <VegIcon size="sm" />
                100% Pure Veg
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F5E9C6] px-2.5 py-1 text-xs font-semibold text-[#2A2118]">
                <Star className="h-3.5 w-3.5 fill-[#C59B27] text-[#C59B27]" />
                {CAFE_INFO.rating.toFixed(1)} ({CAFE_INFO.reviewCount})
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-base font-semibold text-[#2A2118]">
              Quick Links
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 md:grid-cols-1">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Explore Menu" },
                { href: "/about", label: "Our Story & Photos" },
                { href: "/about#reviews", label: "Customer Reviews" },
                { href: "/contact", label: "Visit & Directions" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#6E5D4B] transition-colors hover:text-[#9E7B1C]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Contact Actions */}
          <div className="space-y-3">
            <h3 className="font-serif text-base font-semibold text-[#2A2118]">
              Visit Us
            </h3>
            <p className="flex items-start gap-2.5 text-sm leading-relaxed text-[#6E5D4B]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B27]" />
              <span>{CAFE_INFO.address}</span>
            </p>
            <p className="flex items-start gap-2.5 text-sm leading-relaxed text-[#6E5D4B]">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B27]" />
              <span>{CAFE_INFO.hoursSummary}</span>
            </p>

            <div className="flex flex-col gap-2.5 pt-2 sm:flex-row md:flex-col lg:flex-row">
              <a
                href={CAFE_INFO.phoneHref}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-2xl border border-[#EAE0CE] bg-[#FDF8F0] px-4 text-sm font-semibold text-[#2A2118] transition-colors hover:border-[#C59B27] hover:bg-[#F5E9C6]/50"
              >
                <Phone className="h-4 w-4 text-[#9E7B1C]" />
                <span>{CAFE_INFO.phone}</span>
              </a>
              <a
                href={getWhatsAppOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[#C59B27] px-4 text-sm font-semibold text-[#FFFDF9] transition-colors hover:bg-[#9E7B1C]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#EAE0CE] pt-6 text-center text-xs text-[#6E5D4B] sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {CAFE_INFO.name}, Basanti Nagar,
            Rourkela. All rights reserved.
          </p>
          <p>100% Pure Vegetarian Neighborhood Cafe</p>
        </div>
      </div>
    </footer>
  );
}
