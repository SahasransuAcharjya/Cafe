import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { FloatingChatButton } from "@/components/FloatingChatButton";
import { ContactForm } from "@/components/ContactForm";
import { CAFE_INFO, getWhatsAppOrderUrl } from "@/data/store";

export const metadata: Metadata = {
  title: `Contact & Visit | ${CAFE_INFO.name}`,
  description:
    "Visit Mera Mehfil Cafe opposite UCO Bank, CL-1, Basanti Nagar, Rourkela. Check opening hours, directions, WhatsApp, or send an inquiry.",
};

const INSTAGRAM_URL = "https://www.instagram.com/";

export default function ContactPage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#110E09] text-[#FAF6F0]">
      <Navbar solid />
      <FloatingChatButton />

      {/* Hero Header */}
      <section className="w-full border-b border-[#FAF6F0]/12 pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="eb text-[11px] sm:text-xs">VISIT &amp; CONTACT</p>
          <h1 className="h mt-3.5 text-[clamp(30px,6vw,54px)] leading-[1.06] tracking-[0.03em]">
            FIND US IN{" "}
            <span
              className="italic text-[#C6922B]"
              style={{ WebkitTextStroke: "0.35px #C6922B" }}
            >
              BASANTI NAGAR.
            </span>
          </h1>
          <p className="font-castoro mt-3 max-w-xl text-lg italic leading-relaxed text-[#FAF6F0]/78 sm:text-xl">
            Drop by for slow evenings opposite UCO Bank, CL-1, or write to us
            for group pre-orders and private celebrations.
          </p>
        </div>
      </section>

      {/* 2-Column Editorial Layout */}
      <section className="w-full py-14 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left Column — Details & Actions */}
            <div className="lg:col-span-6">
              <p className="eb text-[11px]">CAFE DESK</p>

              <dl className="mt-5 divide-y divide-[#FAF6F0]/12 border-t border-b border-[#FAF6F0]/12">
                <div className="py-5">
                  <dt className="font-jost text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#C6922B]">
                    Address
                  </dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-[#FAF6F0]/90">
                    Opposite UCO Bank, CL-1, Basanti Nagar, Rourkela, Odisha
                    769012
                  </dd>
                  <dd className="mt-1 text-xs text-[#FAF6F0]/55">
                    Free parking outside · UPI, NFC &amp; cash accepted
                  </dd>
                </div>

                <div className="py-5">
                  <dt className="font-jost text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#C6922B]">
                    Opening Hours (IST)
                  </dt>
                  <dd className="mt-2 space-y-1.5 text-[14.5px] text-[#FAF6F0]/88">
                    <div className="flex items-baseline justify-between gap-4">
                      <span>Monday – Saturday</span>
                      <span className="shrink-0 tabular-nums text-[#FAF6F0]/72">
                        4:30 PM – 10:30 PM
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span>Sunday</span>
                      <span className="shrink-0 tabular-nums text-[#FAF6F0]/72">
                        4:00 PM – 10:30 PM
                      </span>
                    </div>
                  </dd>
                </div>

                <div className="py-5">
                  <dt className="font-jost text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#C6922B]">
                    Phone &amp; WhatsApp
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px]">
                    <a
                      href={CAFE_INFO.phoneHref}
                      className="tabular-nums text-[#FAF6F0] underline decoration-[#C6922B]/60 underline-offset-4 transition-colors hover:text-[#C6922B]"
                    >
                      {CAFE_INFO.phone}
                    </a>
                    <a
                      href={getWhatsAppOrderUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-jost text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C6922B] transition-opacity hover:opacity-80"
                    >
                      Chat on WhatsApp →
                    </a>
                  </dd>
                </div>

                <div className="py-5">
                  <dt className="font-jost text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#C6922B]">
                    Instagram
                  </dt>
                  <dd className="mt-1.5 text-[15px]">
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FAF6F0]/88 underline decoration-[#FAF6F0]/25 underline-offset-4 transition-colors hover:border-[#C6922B] hover:text-[#C6922B]"
                    >
                      @meramehfilcafe
                    </a>
                  </dd>
                </div>
              </dl>

              {/* Primary Filled Gold + Secondary Outlined Gold Pills */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={CAFE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid min-h-[48px] flex-1 bg-[#C6922B] px-6 text-[12px] text-[#17130F]"
                >
                  GET DIRECTIONS →
                </a>
                <Link
                  href="/menu"
                  className="btn min-h-[48px] flex-1 px-6 text-[12px]"
                >
                  PRE-ORDER MENU →
                </Link>
              </div>
            </div>

            {/* Right Column — Dark Hairline Contact / Inquiry Form */}
            <div className="lg:col-span-6">
              <p className="eb text-[11px]">SEND A NOTE</p>
              <h2 className="font-castoro mt-3 text-2xl font-normal uppercase tracking-[0.04em] text-[#FAF6F0] sm:text-3xl">
                Write to Us.
              </h2>
              <p className="mt-2 mb-8 text-sm leading-relaxed text-[#FAF6F0]/[0.68]">
                Planning a birthday evening, a table for friends, or have a
                question about our pure-veg menu? Leave your note below.
              </p>

              <ContactForm />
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
              href="/about"
              className="transition-colors hover:text-[#C6922B]"
            >
              About
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
