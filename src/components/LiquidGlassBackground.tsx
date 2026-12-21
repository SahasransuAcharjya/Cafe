"use client";

import React from "react";
import { usePathname } from "next/navigation";

const GRAIN_SVG_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export function LiquidGlassBackground() {
  const pathname = usePathname();
  // Homepage uses the pure #110E09 stage for the scroll-scrubbed film hero
  if (pathname === "/") return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#F8F3EB]"
    >
      {/* Warm burnished gold orb (upper-left / framing the header & centerpiece) */}
      <div
        className="liquid-orb-1 absolute -left-[10vw] -top-[8vh] h-[56vw] w-[56vw] min-h-[340px] min-w-[340px] max-h-[680px] max-w-[680px] rounded-full blur-[70px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(198, 146, 43, 0.45) 0%, transparent 65%)",
        }}
      />

      {/* Deep roasted caramel/espresso accent orb (top-right edge behind cards) */}
      <div
        className="liquid-orb-2 absolute -right-[12vw] top-[6vh] h-[50vw] w-[50vw] min-h-[320px] min-w-[320px] max-h-[640px] max-w-[640px] rounded-full blur-[70px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(120, 74, 40, 0.35) 0%, transparent 65%)",
        }}
      />

      {/* Soft champagne amber orb sweeping slowly behind the menu ledger */}
      <div
        className="liquid-orb-3 absolute right-[8vw] top-[34vh] h-[58vw] w-[58vw] min-h-[360px] min-w-[360px] max-h-[760px] max-w-[760px] rounded-full blur-[70px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(226, 175, 85, 0.50) 0%, transparent 60%)",
        }}
      />

      {/* Deep roasted caramel/espresso accent orb (bottom-left edge behind footer/cards) */}
      <div
        className="liquid-orb-4 absolute -bottom-[12vh] -left-[10vw] h-[54vw] w-[54vw] min-h-[320px] min-w-[320px] max-h-[680px] max-w-[680px] rounded-full blur-[70px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(120, 74, 40, 0.35) 0%, transparent 65%)",
        }}
      />

      {/* Faint fine-grain tactile noise overlay (opacity: 0.03) */}
      <div
        className="absolute inset-0 bg-repeat"
        style={{
          backgroundImage: GRAIN_SVG_URI,
          backgroundSize: "180px 180px",
          opacity: 0.03,
        }}
      />
    </div>
  );
}
