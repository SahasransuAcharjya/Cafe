"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, MessageCircle, MapPin } from "lucide-react";
import { CAFE_INFO, getWhatsAppOrderUrl } from "@/data/store";
import { OpenStatusPill } from "./OpenStatusPill";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile drawer is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Let the homepage render its own minimal scrollytelling sticky header
  if (pathname === "/") return null;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#EAE0CE] bg-[#FDF8F0]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        {/* Serif Brand Logo */}
        <Link
          href="/"
          className="flex min-h-[44px] min-w-0 items-center gap-2 rounded-xl pr-1 focus-visible:outline-[#C59B27]"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#C59B27]/40 bg-[#F5E9C6] font-serif text-sm font-bold text-[#9E7B1C]">
            M
          </span>
          <span className="truncate font-serif text-base font-bold tracking-tight text-[#2A2118] sm:text-lg md:text-xl">
            {CAFE_INFO.name}
          </span>
        </Link>

        {/* Desktop Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex min-h-[44px] items-center rounded-xl px-4 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#F5E9C6]/80 text-[#9E7B1C] font-semibold"
                    : "text-[#6E5D4B] hover:bg-[#F5E9C6]/45 hover:text-[#2A2118]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right cluster: Live IST Pill + Mobile Hamburger */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <OpenStatusPill variant="compact" />

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#EAE0CE] bg-[#FFFDF9] text-[#2A2118] transition-colors hover:border-[#C59B27]/50 hover:bg-[#F5E9C6]/40 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-x-0 top-16 bottom-0 z-40 h-[calc(100dvh-4rem)] bg-[#2A2118]/30 backdrop-blur-[2px] md:hidden"
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-nav-drawer"
              key="drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 top-16 z-50 border-b border-[#EAE0CE] bg-[#FFFDF9] px-4 pb-6 pt-3 shadow-lg shadow-[#2A2118]/10 md:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-[48px] items-center justify-between rounded-2xl px-4 text-base font-medium transition-colors ${
                        active
                          ? "border border-[#C59B27]/35 bg-[#F5E9C6]/75 text-[#2A2118] font-semibold"
                          : "border border-transparent text-[#6E5D4B] hover:bg-[#FDF8F0] hover:text-[#2A2118]"
                      }`}
                    >
                      <span>{link.label}</span>
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-[#C59B27]" />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-4 border-t border-[#EAE0CE] pt-4">
                <p className="mb-3 flex items-start gap-2 px-1 text-xs leading-relaxed text-[#6E5D4B]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B27]" />
                  <span>{CAFE_INFO.address}</span>
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={CAFE_INFO.phoneHref}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-[#EAE0CE] bg-[#FDF8F0] px-3 text-sm font-semibold text-[#2A2118] transition-colors hover:border-[#C59B27]"
                  >
                    <Phone className="h-4 w-4 text-[#9E7B1C]" />
                    <span>Call Cafe</span>
                  </a>
                  <a
                    href={getWhatsAppOrderUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#C59B27] px-3 text-sm font-semibold text-[#FFFDF9] transition-colors hover:bg-[#9E7B1C]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
