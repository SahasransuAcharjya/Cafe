import React from "react";

const GRAIN_SVG_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export function LiquidGlassBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#F8F3EB]"
    >
      {/* Orb 1: Soft champagne gold (top-left) */}
      <div
        className="liquid-orb-1 absolute -left-[12vw] -top-[10vh] h-[62vw] w-[62vw] min-h-[340px] min-w-[340px] max-h-[760px] max-w-[760px] rounded-full blur-[96px] sm:blur-[120px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(230, 201, 140, 0.35) 0%, rgba(230, 201, 140, 0.14) 48%, rgba(230, 201, 140, 0) 75%)",
        }}
      />

      {/* Orb 2: Warm latte (top-right / mid) */}
      <div
        className="liquid-orb-2 absolute -right-[14vw] top-[14vh] h-[68vw] w-[68vw] min-h-[360px] min-w-[360px] max-h-[820px] max-w-[820px] rounded-full blur-[104px] sm:blur-[132px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(223, 204, 181, 0.45) 0%, rgba(223, 204, 181, 0.2) 50%, rgba(223, 204, 181, 0) 76%)",
        }}
      />

      {/* Orb 3: Muted amber whisper (lower-center) */}
      <div
        className="liquid-orb-3 absolute -bottom-[14vh] left-[18vw] h-[64vw] w-[64vw] min-h-[320px] min-w-[320px] max-h-[740px] max-w-[740px] rounded-full blur-[100px] sm:blur-[128px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(198, 146, 43, 0.18) 0%, rgba(198, 146, 43, 0.08) 46%, rgba(198, 146, 43, 0) 74%)",
        }}
      />

      {/* Orb 4: Soft champagne-latte counterweight (bottom-right) */}
      <div
        className="liquid-orb-4 absolute bottom-[8vh] -left-[10vw] h-[52vw] w-[52vw] min-h-[280px] min-w-[280px] max-h-[620px] max-w-[620px] rounded-full blur-[96px] sm:blur-[120px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(223, 204, 181, 0.38) 0%, rgba(230, 201, 140, 0.16) 52%, rgba(248, 243, 235, 0) 76%)",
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
