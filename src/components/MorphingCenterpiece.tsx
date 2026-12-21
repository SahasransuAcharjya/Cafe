"use client";

import React from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { MENU_CATEGORIES, type MenuCategoryId } from "@/data/menu";

/**
 * Drop transparent PNG cutouts into /public/images/ and pass this map
 * (or individual entries) via the `imageMap` prop to swap out the inline SVGs.
 */
export const CENTERPIECE_IMAGE_PATHS: Record<MenuCategoryId, string> = {
  "hot-beverages": "/images/coffee-cup.png",
  "cold-beverages": "/images/mojito-glass.png",
  "fast-food": "/images/burger-roll.png",
  snacks: "/images/cafe-platter.png",
};

export interface MorphingCenterpieceProps {
  activeCategory: MenuCategoryId;
  /** Optional normalized scroll progress (0 -> 1) for subtle GPU parallax */
  scrollProgress?: MotionValue<number>;
  /** Optional map of category ID -> public PNG path to replace inline SVGs */
  imageMap?: Partial<Record<MenuCategoryId, string>>;
  className?: string;
  /** Show the minimal gold category pill beneath the halo stage */
  showLabel?: boolean;
}

/* -------------------------------------------------------------------------- */
/*  Layered Inline SVG Illustrations (cream, espresso & burnished gold)       */
/*  Zero SVG blur filters so mid-range mobile devices stay locked at 60fps.   */
/* -------------------------------------------------------------------------- */

function CoffeeCupSVG({ reduced }: { reduced: boolean }) {
  return (
    <svg
      viewBox="0 0 280 280"
      className="h-full w-full select-none"
      role="img"
      aria-label="Steaming ceramic coffee cup"
    >
      <defs>
        <linearGradient id="mm-cup-body" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="60%" stopColor="#F2EAE0" />
          <stop offset="100%" stopColor="#E1D2C0" />
        </linearGradient>
        <linearGradient id="mm-gold-band" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#A6761F" />
          <stop offset="50%" stopColor="#E0B14A" />
          <stop offset="100%" stopColor="#A6761F" />
        </linearGradient>
        <linearGradient id="mm-espresso-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5C3B26" />
          <stop offset="55%" stopColor="#3B2619" />
          <stop offset="100%" stopColor="#2C1E16" />
        </linearGradient>
      </defs>

      {/* Steam curls (transform + opacity only) */}
      {[
        { d: "M108 82 C100 66, 118 54, 110 38", delay: 0 },
        { d: "M138 76 C130 58, 150 46, 140 28", delay: 0.45 },
        { d: "M168 84 C160 68, 178 56, 170 40", delay: 0.9 },
      ].map((curl, idx) => (
        <motion.path
          key={idx}
          d={curl.d}
          fill="none"
          stroke="#C6922B"
          strokeWidth="4.5"
          strokeLinecap="round"
          initial={{ opacity: 0.35, y: 4 }}
          animate={
            reduced
              ? { opacity: 0.55 }
              : { opacity: [0.25, 0.72, 0.25], y: [6, -8, -14] }
          }
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: curl.delay,
          }}
        />
      ))}

      {/* Saucer shadow (crisp translucent ellipse, no blur filter) */}
      <ellipse cx="140" cy="222" rx="88" ry="16" fill="#2C1E16" opacity="0.11" />

      {/* Saucer */}
      <ellipse
        cx="140"
        cy="210"
        rx="82"
        ry="19"
        fill="#E5D8C7"
        stroke="#2C1E16"
        strokeWidth="2.5"
      />
      <ellipse cx="140" cy="205" rx="76" ry="14" fill="#FAF6F0" />
      <ellipse
        cx="140"
        cy="205"
        rx="54"
        ry="8.5"
        fill="none"
        stroke="#C6922B"
        strokeWidth="2"
        opacity="0.7"
      />

      {/* Brass spoon resting on saucer */}
      <path
        d="M174 202 L222 184"
        stroke="#C6922B"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <ellipse
        cx="225"
        cy="183"
        rx="8"
        ry="4.5"
        transform="rotate(-21 225 183)"
        fill="#E0B14A"
        stroke="#2C1E16"
        strokeWidth="1.5"
      />

      {/* Ceramic handle */}
      <path
        d="M196 126 C228 124, 232 168, 192 172"
        fill="none"
        stroke="#2C1E16"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <path
        d="M196 126 C228 124, 232 168, 192 172"
        fill="none"
        stroke="#F2EAE0"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M200 132 C220 132, 222 160, 194 164"
        fill="none"
        stroke="#C6922B"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.6"
      />

      {/* Cup body */}
      <path
        d="M78 108 H202 L192 182 C188 200, 168 208, 140 208 C112 208, 92 200, 88 182 Z"
        fill="url(#mm-cup-body)"
        stroke="#2C1E16"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Burnished gold decorative band */}
      <path
        d="M84 152 Q140 164 196 152 L194 166 Q140 178 86 166 Z"
        fill="url(#mm-gold-band)"
      />
      {/* Subtle monogram diamond */}
      <path
        d="M140 155 L147 164 L140 173 L133 164 Z"
        fill="#FAF6F0"
        stroke="#2C1E16"
        strokeWidth="1.5"
      />

      {/* Rim highlight */}
      <ellipse
        cx="140"
        cy="108"
        rx="62"
        ry="15"
        fill="#FAF6F0"
        stroke="#2C1E16"
        strokeWidth="3"
      />

      {/* Coffee surface */}
      <ellipse cx="140" cy="108" rx="54" ry="11" fill="url(#mm-espresso-top)" />

      {/* Latte art heart */}
      <path
        d="M140 114 C135 110, 126 108, 128 103 C130 99, 137 100, 140 105 C143 100, 150 99, 152 103 C154 108, 145 110, 140 114 Z"
        fill="#F2EAE0"
      />
      <path
        d="M140 100 C138 98, 135 98, 136 96 C137 94, 139 95, 140 97 C141 95, 143 94, 144 96 C145 98, 142 98, 140 100 Z"
        fill="#F2EAE0"
        opacity="0.85"
      />

      {/* Gloss highlight on ceramic */}
      <path
        d="M94 128 L100 184"
        stroke="#FFFDF9"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Tiny roasted coffee beans beside saucer */}
      <g transform="translate(56 204) rotate(-28)">
        <ellipse cx="0" cy="0" rx="8" ry="5.5" fill="#4A2F1F" stroke="#2C1E16" strokeWidth="1.5" />
        <path d="M-6 0 Q0 2.5 6 0" fill="none" stroke="#2C1E16" strokeWidth="1.3" />
      </g>
      <g transform="translate(72 214) rotate(18)">
        <ellipse cx="0" cy="0" rx="7" ry="4.8" fill="#5C3B26" stroke="#2C1E16" strokeWidth="1.5" />
        <path d="M-5 0 Q0 -2 5 0" fill="none" stroke="#2C1E16" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

function MojitoGlassSVG({ reduced }: { reduced: boolean }) {
  return (
    <svg
      viewBox="0 0 280 280"
      className="h-full w-full select-none"
      role="img"
      aria-label="Chilled mojito and iced coffee glass with mint and ice"
    >
      <defs>
        <linearGradient id="mm-drink-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5E9C6" />
          <stop offset="35%" stopColor="#D6A94B" />
          <stop offset="78%" stopColor="#9E6E24" />
          <stop offset="100%" stopColor="#4A2F1D" />
        </linearGradient>
        <linearGradient id="mm-glass-rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#F2EAE0" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* Base shadow */}
      <ellipse cx="140" cy="236" rx="64" ry="12" fill="#2C1E16" opacity="0.12" />

      {/* Burnished gold straw */}
      <path
        d="M168 38 L152 96 L124 218"
        fill="none"
        stroke="#2C1E16"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M168 38 L152 96 L124 218"
        fill="none"
        stroke="#C6922B"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Lime wheel on rim */}
      <g transform="translate(184 96) rotate(18)">
        <circle cx="0" cy="0" r="24" fill="#2E7D32" stroke="#2C1E16" strokeWidth="2.5" />
        <circle cx="0" cy="0" r="19" fill="#E8F3DC" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <path
            key={deg}
            d="M0 0 L0 -16"
            transform={`rotate(${deg})`}
            stroke="#2E7D32"
            strokeWidth="2.2"
          />
        ))}
        <circle cx="0" cy="0" r="3" fill="#E8F3DC" />
      </g>

      {/* Mint sprig tucked on top */}
      <g transform="translate(106 88)">
        <path
          d="M0 12 C-22 -2, -26 -24, -6 -28 C6 -16, 8 0, 0 12 Z"
          fill="#2E7D32"
          stroke="#2C1E16"
          strokeWidth="2"
        />
        <path
          d="M2 10 C8 -10, 26 -22, 34 -12 C28 4, 14 14, 2 10 Z"
          fill="#43A047"
          stroke="#2C1E16"
          strokeWidth="2"
        />
        <path d="M-2 6 L-6 -20" stroke="#A5D6A7" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M6 6 L26 -8" stroke="#C8E6C9" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* Tall glass outer body */}
      <path
        d="M84 92 H196 L180 226 C179 232, 173 236, 166 236 H114 C107 236, 101 232, 100 226 Z"
        fill="#FFFDF9"
        fillOpacity="0.65"
        stroke="#2C1E16"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Layered iced drink inside glass */}
      <path
        d="M90 118 H190 L175 222 C174 226, 170 228, 165 228 H115 C110 228, 106 226, 105 222 Z"
        fill="url(#mm-drink-fill)"
      />

      {/* Creamy foam layer at top */}
      <ellipse cx="140" cy="118" rx="50" ry="7.5" fill="#FAF6F0" />

      {/* Ice cubes */}
      <g transform="translate(114 138) rotate(-14)">
        <rect
          x="-14"
          y="-13"
          width="28"
          height="26"
          rx="6"
          fill="#FAF6F0"
          fillOpacity="0.82"
          stroke="#2C1E16"
          strokeWidth="2"
        />
        <path d="M-8 -7 H6" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <g transform="translate(154 150) rotate(16)">
        <rect
          x="-14"
          y="-13"
          width="28"
          height="26"
          rx="6"
          fill="#FAF6F0"
          fillOpacity="0.78"
          stroke="#2C1E16"
          strokeWidth="2"
        />
        <path d="M-7 -7 H5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <g transform="translate(128 184) rotate(8)">
        <rect
          x="-13"
          y="-12"
          width="26"
          height="24"
          rx="5"
          fill="#F2EAE0"
          fillOpacity="0.65"
          stroke="#2C1E16"
          strokeWidth="1.8"
        />
      </g>

      {/* Submerged mint leaf */}
      <path
        d="M150 186 C164 176, 174 186, 166 198 C156 202, 148 194, 150 186 Z"
        fill="#2E7D32"
        opacity="0.9"
        stroke="#2C1E16"
        strokeWidth="1.5"
      />

      {/* Rising fizz bubbles (transform + opacity only) */}
      {[
        { cx: 118, cy: 204, r: 3.5, delay: 0 },
        { cx: 146, cy: 198, r: 2.8, delay: 0.6 },
        { cx: 162, cy: 170, r: 3.2, delay: 1.1 },
      ].map((b, i) => (
        <motion.circle
          key={i}
          cx={b.cx}
          cy={b.cy}
          r={b.r}
          fill="#FAF6F0"
          initial={{ opacity: 0.4, y: 0 }}
          animate={
            reduced
              ? { opacity: 0.7 }
              : { opacity: [0.35, 0.9, 0.2], y: [4, -22, -36] }
          }
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: "easeOut",
            delay: b.delay,
          }}
        />
      ))}

      {/* Vertical glass sheen */}
      <path
        d="M100 106 L111 218"
        stroke="url(#mm-glass-rim)"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      {/* Top rim ellipse */}
      <ellipse
        cx="140"
        cy="92"
        rx="56"
        ry="10"
        fill="#FFFDF9"
        fillOpacity="0.4"
        stroke="#2C1E16"
        strokeWidth="3"
      />
    </svg>
  );
}

function BurgerRollSVG({ reduced }: { reduced: boolean }) {
  return (
    <svg
      viewBox="0 0 280 280"
      className="h-full w-full select-none"
      role="img"
      aria-label="Stacked gourmet burger and kathi roll"
    >
      <defs>
        <linearGradient id="mm-bun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6B655" />
          <stop offset="65%" stopColor="#C6922B" />
          <stop offset="100%" stopColor="#9B6E1D" />
        </linearGradient>
        <linearGradient id="mm-paratha" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5E9C6" />
          <stop offset="55%" stopColor="#DFB664" />
          <stop offset="100%" stopColor="#BA8830" />
        </linearGradient>
      </defs>

      {/* Base shadow */}
      <ellipse cx="140" cy="224" rx="102" ry="15" fill="#2C1E16" opacity="0.12" />

      {/* Kathi roll resting diagonally behind right */}
      <g transform="translate(188 158) rotate(26)">
        <rect
          x="-28"
          y="-64"
          width="56"
          height="122"
          rx="20"
          fill="url(#mm-paratha)"
          stroke="#2C1E16"
          strokeWidth="2.8"
        />
        {/* Spiced paneer & mint filling peeking out top */}
        <ellipse cx="0" cy="-58" rx="22" ry="9" fill="#4A2F1F" stroke="#2C1E16" strokeWidth="2" />
        <circle cx="-8" cy="-60" r="6" fill="#C6922B" />
        <circle cx="7" cy="-59" r="5.5" fill="#FAF6F0" />
        <circle cx="1" cy="-63" r="4.5" fill="#2E7D32" />
        {/* Parchment wrap sleeve */}
        <path
          d="M-28 2 H28 V40 C28 50, 20 58, 10 58 H-10 C-20 58, -28 50, -28 40 Z"
          fill="#FAF6F0"
          stroke="#2C1E16"
          strokeWidth="2.5"
        />
        <path d="M-27 12 H27" stroke="#C6922B" strokeWidth="3" />
        <path d="M-27 20 H27" stroke="#C6922B" strokeWidth="1.5" opacity="0.6" />
      </g>

      {/* Gourmet burger on left-center */}
      <g transform="translate(-14 6)">
        {/* Wooden serving base under burger */}
        <ellipse cx="128" cy="212" rx="74" ry="11" fill="#F2EAE0" stroke="#2C1E16" strokeWidth="2.2" />

        {/* Bottom bun */}
        <path
          d="M66 190 H190 C190 203, 179 210, 165 210 H91 C77 210, 66 203, 66 190 Z"
          fill="url(#mm-bun)"
          stroke="#2C1E16"
          strokeWidth="2.8"
        />

        {/* Crispy veg patty */}
        <rect
          x="60"
          y="167"
          width="136"
          height="24"
          rx="12"
          fill="#4A2F1F"
          stroke="#2C1E16"
          strokeWidth="2.8"
        />
        <path d="M74 179 H92 M116 179 H138 M158 179 H180" stroke="#6E4730" strokeWidth="2.5" strokeLinecap="round" />

        {/* Melted gold cheddar cheese */}
        <path
          d="M64 166 H192 L184 176 L158 170 L132 184 L106 170 L78 177 Z"
          fill="#F5C451"
          stroke="#2C1E16"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Tomato slice */}
        <rect
          x="70"
          y="153"
          width="116"
          height="13"
          rx="6.5"
          fill="#C94B38"
          stroke="#2C1E16"
          strokeWidth="2.2"
        />

        {/* Crisp ruffled lettuce */}
        <path
          d="M58 153 C68 142, 82 158, 94 148 C106 138, 120 158, 134 147 C148 138, 160 158, 174 147 C184 140, 194 148, 198 153 C188 160, 172 158, 158 156 C138 155, 118 158, 98 156 C80 155, 66 159, 58 153 Z"
          fill="#2E7D32"
          stroke="#2C1E16"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Top sesame bun */}
        <path
          d="M64 146 C64 98, 94 82, 128 82 C162 82, 192 98, 192 146 Z"
          fill="url(#mm-bun)"
          stroke="#2C1E16"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Bun specular arch */}
        <path
          d="M84 128 C88 106, 108 94, 132 94"
          fill="none"
          stroke="#FFFDF9"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* Sesame seeds */}
        {[
          { x: 102, y: 108, r: -18 },
          { x: 128, y: 99, r: 6 },
          { x: 152, y: 109, r: 22 },
          { x: 114, y: 124, r: -8 },
          { x: 142, y: 122, r: 14 },
          { x: 168, y: 126, r: 30 },
          { x: 88, y: 128, r: -28 },
        ].map((s, i) => (
          <ellipse
            key={i}
            cx={s.x}
            cy={s.y}
            rx="4.8"
            ry="2.6"
            transform={`rotate(${s.r} ${s.x} ${s.y})`}
            fill="#FAF6F0"
            stroke="#2C1E16"
            strokeWidth="1"
          />
        ))}
      </g>

      {/* Tiny sparkle accent */}
      <motion.path
        d="M60 72 L64 82 L74 86 L64 90 L60 100 L56 90 L46 86 L56 82 Z"
        fill="#C6922B"
        initial={{ opacity: 0.5, scale: 0.9 }}
        animate={reduced ? { opacity: 0.7 } : { opacity: [0.4, 0.95, 0.4], scale: [0.85, 1.1, 0.85] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "60px 86px" }}
      />
    </svg>
  );
}

function PlatterSVG({ reduced }: { reduced: boolean }) {
  return (
    <svg
      viewBox="0 0 280 280"
      className="h-full w-full select-none"
      role="img"
      aria-label="Crispy cafe sharing platter with fries, nachos, and dip"
    >
      <defs>
        <linearGradient id="mm-board" x1="0" y1="0" x2="1" y2="0.8">
          <stop offset="0%" stopColor="#F2EAE0" />
          <stop offset="60%" stopColor="#DFCCB4" />
          <stop offset="100%" stopColor="#C9B091" />
        </linearGradient>
        <linearGradient id="mm-fry" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2C863" />
          <stop offset="100%" stopColor="#C6922B" />
        </linearGradient>
      </defs>

      {/* Base shadow */}
      <ellipse cx="140" cy="224" rx="108" ry="18" fill="#2C1E16" opacity="0.12" />

      {/* Platter board */}
      <ellipse
        cx="140"
        cy="192"
        rx="108"
        ry="34"
        fill="url(#mm-board)"
        stroke="#2C1E16"
        strokeWidth="3"
      />
      <ellipse
        cx="140"
        cy="189"
        rx="94"
        ry="25"
        fill="#FAF6F0"
        stroke="#C6922B"
        strokeWidth="1.8"
        strokeDasharray="6 5"
      />

      {/* Golden peri-peri fries cone on left */}
      <g transform="translate(86 130)">
        {[
          { x: -24, y: -44, r: -18, h: 66 },
          { x: -12, y: -56, r: -8, h: 74 },
          { x: 0, y: -62, r: 2, h: 80 },
          { x: 12, y: -54, r: 10, h: 72 },
          { x: 24, y: -42, r: 20, h: 64 },
        ].map((fry, i) => (
          <rect
            key={i}
            x={fry.x - 5.5}
            y={fry.y}
            width="11"
            height={fry.h}
            rx="3.5"
            transform={`rotate(${fry.r} ${fry.x} ${fry.y + 30})`}
            fill="url(#mm-fry)"
            stroke="#2C1E16"
            strokeWidth="2"
          />
        ))}
        {/* Kraft holder cup */}
        <path
          d="M-30 2 H30 L22 52 H-22 Z"
          fill="#2C1E16"
          stroke="#2C1E16"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M-26 14 H26" stroke="#C6922B" strokeWidth="4" />
        <circle cx="0" cy="30" r="8" fill="#C6922B" />
        <path d="M0 25 L4 30 L0 35 L-4 30 Z" fill="#FAF6F0" />
      </g>

      {/* Crispy nacho triangles in center-right */}
      <g transform="translate(166 134)">
        <path
          d="M-28 24 L4 -32 L36 22 Z"
          fill="#E6B655"
          stroke="#2C1E16"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M-6 28 L34 -18 L52 30 Z"
          fill="#C6922B"
          stroke="#2C1E16"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M-36 32 L-4 -10 L18 36 Z"
          fill="#F5C451"
          stroke="#2C1E16"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Jalapeno & herb dots */}
        <circle cx="2" cy="8" r="3" fill="#2E7D32" />
        <circle cx="22" cy="14" r="3" fill="#C94B38" />
        <circle cx="-12" cy="18" r="2.5" fill="#2E7D32" />
      </g>

      {/* Cheesy dip ramekin in front */}
      <g transform="translate(148 188)">
        <path
          d="M-26 -8 H26 L21 16 C20 20, 14 22, 0 22 C-14 22, -20 20, -21 16 Z"
          fill="#FAF6F0"
          stroke="#2C1E16"
          strokeWidth="2.5"
        />
        <ellipse cx="0" cy="-8" rx="26" ry="8" fill="#FAF6F0" stroke="#2C1E16" strokeWidth="2.2" />
        <ellipse cx="0" cy="-8" rx="21" ry="5.5" fill="#C94B38" />
        <path d="M-9 -9 Q0 -12 9 -9" stroke="#FAF6F0" strokeWidth="1.5" opacity="0.7" fill="none" strokeLinecap="round" />
      </g>

      {/* Savory herb leaf garnish */}
      <g transform="translate(206 184) rotate(24)">
        <path
          d="M0 0 C12 -14, 24 -8, 16 6 C8 10, 0 6, 0 0 Z"
          fill="#2E7D32"
          stroke="#2C1E16"
          strokeWidth="1.8"
        />
      </g>

      {/* Crisp warmth curl */}
      <motion.path
        d="M90 62 C84 50, 96 42, 92 30"
        fill="none"
        stroke="#C6922B"
        strokeWidth="3.5"
        strokeLinecap="round"
        initial={{ opacity: 0.35, y: 4 }}
        animate={reduced ? { opacity: 0.55 } : { opacity: [0.25, 0.7, 0.25], y: [4, -6, -12] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

const VISUAL_MAP: Record<
  MenuCategoryId,
  { render: (reduced: boolean) => React.ReactNode; enterRotate: number; exitRotate: number }
> = {
  "hot-beverages": {
    render: (reduced) => <CoffeeCupSVG reduced={reduced} />,
    enterRotate: -10,
    exitRotate: 12,
  },
  "cold-beverages": {
    render: (reduced) => <MojitoGlassSVG reduced={reduced} />,
    enterRotate: 12,
    exitRotate: -10,
  },
  "fast-food": {
    render: (reduced) => <BurgerRollSVG reduced={reduced} />,
    enterRotate: -8,
    exitRotate: 10,
  },
  snacks: {
    render: (reduced) => <PlatterSVG reduced={reduced} />,
    enterRotate: 9,
    exitRotate: -9,
  },
};

export function MorphingCenterpiece({
  activeCategory,
  scrollProgress,
  imageMap,
  className = "",
  showLabel = false,
}: MorphingCenterpieceProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const fallbackProgress = useMotionValue(0);
  const progress = scrollProgress ?? fallbackProgress;

  // GPU-only scroll parallax transforms (scale, y, rotate)
  const stageY = useTransform(progress, [0, 1], [0, prefersReducedMotion ? 0 : -18]);
  const stageRotate = useTransform(
    progress,
    [0, 1],
    [0, prefersReducedMotion ? 0 : 4]
  );
  const haloScale = useTransform(
    progress,
    [0, 1],
    [1, prefersReducedMotion ? 1 : 1.06]
  );

  const activeMeta = MENU_CATEGORIES.find((cat) => cat.id === activeCategory);
  const customImageSrc = imageMap?.[activeCategory];
  const visualConfig = VISUAL_MAP[activeCategory];

  return (
    <div
      className={`relative flex h-[34vh] min-h-[240px] w-full items-center justify-center overflow-visible sm:h-[360px] lg:h-[430px] xl:h-[470px] ${className}`}
    >
      {/* Warm-gold layered halo rings (pure radial/border layers — zero blur filter!) */}
      <motion.div
        style={{ scale: haloScale }}
        aria-hidden="true"
        className="pointer-events-none absolute flex items-center justify-center will-change-transform"
      >
        <span
          className="block h-[220px] w-[220px] rounded-full sm:h-[310px] sm:w-[310px] lg:h-[380px] lg:w-[380px]"
          style={{
            background:
              "radial-gradient(circle, rgba(198,146,43,0.22) 0%, rgba(242,234,224,0.65) 48%, rgba(250,246,240,0) 74%)",
          }}
        />
        <span className="absolute h-[186px] w-[186px] rounded-full border border-[#C6922B]/30 sm:h-[268px] sm:w-[268px] lg:h-[326px] lg:w-[326px]" />
        <span className="absolute h-[214px] w-[214px] rounded-full border border-dashed border-[#C6922B]/25 sm:h-[302px] sm:w-[302px] lg:h-[366px] lg:w-[366px]" />
      </motion.div>

      {/* Subtle orbiting gold accent dots (transform only) */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute h-[214px] w-[214px] will-change-transform sm:h-[302px] sm:w-[302px] lg:h-[366px] lg:w-[366px]"
      >
        <span className="absolute -top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#C6922B]/75" />
        <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#2C1E16]/35" />
      </motion.div>

      {/* Scroll-coupled parallax wrapper + idle float */}
      <motion.div
        style={{ y: stageY, rotate: stageRotate }}
        className="relative z-10 flex h-[210px] w-[210px] items-center justify-center will-change-transform sm:h-[285px] sm:w-[285px] lg:h-[345px] lg:w-[345px]"
      >
        <motion.div
          animate={
            prefersReducedMotion ? undefined : { y: [0, -7, 0] }
          }
          transition={{
            duration: 3.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative h-full w-full will-change-transform"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCategory}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.78, rotate: visualConfig.enterRotate, y: 12 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, rotate: 0, y: 0 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.82, rotate: visualConfig.exitRotate, y: -10 }
              }
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 22,
                mass: 0.9,
              }}
              className="flex h-full w-full items-center justify-center will-change-transform"
            >
              {customImageSrc ? (
                <img
                  src={customImageSrc}
                  alt={activeMeta?.label ?? "Mera Mehfil Cafe centerpiece"}
                  className="h-full w-full object-contain select-none"
                  draggable={false}
                />
              ) : (
                visualConfig.render(prefersReducedMotion)
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Optional compact label badge */}
      {showLabel && activeMeta && (
        <motion.div
          key={`label-${activeCategory}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-1 z-20 inline-flex items-center gap-2 rounded-full border border-[#C6922B]/35 bg-[#FAF6F0]/95 px-3.5 py-1 text-xs font-semibold text-[#2C1E16]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#C6922B]" />
          <span>{activeMeta.label}</span>
        </motion.div>
      )}
    </div>
  );
}
