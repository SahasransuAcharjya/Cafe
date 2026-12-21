"use client";

import React from "react";
import Link from "next/link";

export function FloatingChatButton() {
  return (
    <Link
      id="chat"
      href="/events"
      aria-label="Chat for birthday and private bookings"
      className="fixed z-[21] flex items-center justify-center rounded-full bg-[#C6922B] text-[#17130F] shadow-lg transition-transform hover:scale-105 hover:bg-[#d9a33a] max-[820px]:!bottom-5 max-[820px]:!right-5 max-[820px]:!h-12 max-[820px]:!w-12"
      style={{
        width: "calc(72 * var(--u))",
        height: "calc(72 * var(--u))",
        right: "calc(26 * var(--u))",
        bottom: "calc(50vh - 392 * var(--u))",
      }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-[46%] w-[46%]"
      >
        <path
          d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8A2.5 2.5 0 0 1 17.5 16H11l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5v-8Z"
          strokeLinejoin="round"
        />
        <path d="M8.5 8.5h7M8.5 11.5h4.5" strokeLinecap="round" />
      </svg>
    </Link>
  );
}
