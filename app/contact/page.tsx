import React from "react";
import type { Metadata } from "next";
import {
  Clock,
  CreditCard,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  ParkingSquare,
  Phone,
  Smartphone,
} from "lucide-react";
import { CAFE_INFO, getWhatsAppOrderUrl } from "@/data/store";
import { OpenStatusPill } from "@/components/OpenStatusPill";
import { HoursTable } from "@/components/HoursTable";
import { FadeUp } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: `Contact & Visit | ${CAFE_INFO.name}`,
  description:
    "Visit Mera Mehfil Cafe opposite UCO Bank, CL-1, Basanti Nagar, Rourkela. Check live IST hours, get directions, call, or message us on WhatsApp.",
};

export default function ContactPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-cream-radial border-b border-[#EAE0CE]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
          <FadeUp immediate>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-[#2A2118] sm:text-4xl">
              Visit &amp; Contact Us
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6E5D4B] sm:text-base">
              Drop by for fresh evening snacks, call ahead for quick takeout, or
              message us on WhatsApp directly.
            </p>
            <div className="mt-4">
              <OpenStatusPill variant="detailed" />
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Address & Direct Actions Column */}
          <div className="space-y-5 lg:col-span-7">
            <FadeUp>
              <div className="rounded-2xl border border-[#EAE0CE] bg-[#FFFDF9] p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#C59B27]/35 bg-[#F5E9C6] text-[#9E7B1C]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9E7B1C]">
                      Landmark Address
                    </p>
                    <h2 className="mt-1 font-serif text-xl font-bold text-[#2A2118] sm:text-2xl">
                      In Front of UCO Bank, CL-1
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E5D4B] sm:text-base">
                      {CAFE_INFO.address}
                    </p>
                  </div>
                </div>

                {/* Styled Map Placeholder Visual */}
                <div className="mt-5 flex h-40 flex-col items-center justify-center rounded-2xl border border-dashed border-[#C59B27]/40 bg-gradient-to-br from-[#F5E9C6]/50 via-[#FDF8F0] to-[#EAE0CE]/35 p-4 text-center sm:h-48">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B27]/35 bg-[#FFFDF9] text-[#C59B27] shadow-xs">
                    <Navigation className="h-4.5 w-4.5" />
                  </span>
                  <p className="mt-2 text-sm font-semibold text-[#2A2118]">
                    CL-1, Basanti Nagar · Rourkela 769012
                  </p>
                  <p className="mt-0.5 text-xs text-[#6E5D4B]">
                    Right across from UCO Bank · Easy evening landmark
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <a
                    href={CAFE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#C59B27] px-4 text-sm font-semibold text-[#FFFDF9] transition-colors hover:bg-[#9E7B1C]"
                  >
                    <Navigation className="h-4 w-4 shrink-0" />
                    <span>Get Directions</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" />
                  </a>

                  <a
                    href={CAFE_INFO.phoneHref}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[#EAE0CE] bg-[#FDF8F0] px-4 text-sm font-semibold text-[#2A2118] transition-colors hover:border-[#C59B27] hover:bg-[#F5E9C6]/60"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#9E7B1C]" />
                    <span>Tap to Call</span>
                  </a>

                  <a
                    href={getWhatsAppOrderUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[#2E7D32]/30 bg-[#2E7D32]/8 px-4 text-sm font-semibold text-[#2E7D32] transition-colors hover:bg-[#2E7D32] hover:text-[#FFFDF9]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>

                <p className="mt-3 text-center text-xs text-[#6E5D4B] sm:text-left">
                  Phone &amp; WhatsApp:{" "}
                  <a
                    href={CAFE_INFO.phoneHref}
                    className="font-semibold text-[#2A2118] underline decoration-[#C59B27]/50 underline-offset-2"
                  >
                    {CAFE_INFO.phone}
                  </a>
                </p>
              </div>
            </FadeUp>

            {/* Parking & Payment Info Card */}
            <FadeUp delay={0.06}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#EAE0CE] bg-[#FFFDF9] p-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C59B27]/30 bg-[#F5E9C6] text-[#9E7B1C]">
                    <ParkingSquare className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-bold text-[#2A2118]">
                    Free Parking
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6E5D4B]">
                    {CAFE_INFO.parkingNote}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#EAE0CE] bg-[#FFFDF9] p-5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C59B27]/30 bg-[#F5E9C6] text-[#9E7B1C]">
                      <Smartphone className="h-5 w-5" />
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#EAE0CE] bg-[#FDF8F0] text-[#6E5D4B]">
                      <CreditCard className="h-4.5 w-4.5" />
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-bold text-[#2A2118]">
                    UPI &amp; NFC Accepted
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6E5D4B]">
                    {CAFE_INFO.paymentNote}
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Weekly Hours Table Column */}
          <div className="lg:col-span-5">
            <FadeUp delay={0.08}>
              <div className="rounded-2xl border border-[#EAE0CE] bg-[#FFFDF9] p-5 sm:p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C59B27]/30 bg-[#F5E9C6] text-[#9E7B1C]">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#2A2118]">
                      Opening Hours
                    </h2>
                    <p className="text-xs text-[#6E5D4B]">
                      Indian Standard Time (Asia/Kolkata)
                    </p>
                  </div>
                </div>

                <HoursTable />

                <p className="mt-4 rounded-xl border border-[#EAE0CE] bg-[#F5E9C6]/45 p-3 text-xs leading-relaxed text-[#6E5D4B]">
                  <strong className="text-[#2A2118]">Sunday bonus:</strong> We
                  open 30 minutes earlier at <strong className="text-[#2A2118]">4:00 PM</strong> for relaxed family evenings.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </div>
  );
}
