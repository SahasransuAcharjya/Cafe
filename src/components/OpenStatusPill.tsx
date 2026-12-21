"use client";

import React, { useEffect, useState } from "react";
import { getIstOpenStatus, type IstStatus } from "@/lib/hours";

interface OpenStatusPillProps {
  variant?: "compact" | "detailed";
  className?: string;
}

export function OpenStatusPill({
  variant = "compact",
  className = "",
}: OpenStatusPillProps) {
  const [status, setStatus] = useState<IstStatus | null>(null);

  useEffect(() => {
    setStatus(getIstOpenStatus());
    const interval = window.setInterval(() => {
      setStatus(getIstOpenStatus());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  if (!status) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-[#EAE0CE] bg-[#F5E9C6]/60 px-2.5 py-1 text-xs font-medium text-[#6E5D4B] ${className}`}
        aria-live="polite"
      >
        <span className="h-2 w-2 rounded-full bg-[#C59B27]/60" />
        <span>IST Hours</span>
      </span>
    );
  }

  if (variant === "detailed") {
    return (
      <div
        className={`inline-flex flex-wrap items-center gap-2 rounded-2xl border px-3.5 py-2 text-sm ${
          status.isOpen
            ? "border-[#2E7D32]/25 bg-[#2E7D32]/8 text-[#2E7D32]"
            : "border-[#C59B27]/35 bg-[#F5E9C6]/75 text-[#6E5D4B]"
        } ${className}`}
        aria-live="polite"
      >
        <span className="relative flex h-2.5 w-2.5 shrink-0">
          {status.isOpen && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2E7D32] opacity-60" />
          )}
          <span
            className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
              status.isOpen ? "bg-[#2E7D32]" : "bg-[#C59B27]"
            }`}
          />
        </span>
        <span className="font-semibold text-[#2A2118]">
          {status.isOpen ? "Open Now" : "Currently Closed"}
        </span>
        <span className="text-[#6E5D4B]">· {status.detail}</span>
      </div>
    );
  }

  return (
    <span
      title={status.detail}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] sm:text-xs font-semibold leading-none whitespace-nowrap transition-colors ${
        status.isOpen
          ? "border-[#2E7D32]/25 bg-[#2E7D32]/10 text-[#2E7D32]"
          : "border-[#C59B27]/35 bg-[#F5E9C6] text-[#6E5D4B]"
      } ${className}`}
      aria-live="polite"
    >
      <span className="relative flex h-2 w-2 shrink-0">
        {status.isOpen && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2E7D32] opacity-65" />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            status.isOpen ? "bg-[#2E7D32]" : "bg-[#C59B27]"
          }`}
        />
      </span>
      <span>{status.label}</span>
    </span>
  );
}
