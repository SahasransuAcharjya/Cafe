"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, X } from "lucide-react";
import { ALL_MENU_ITEMS, formatINR } from "@/data/menu";

const VISIT_MAPS_URL = "https://maps.app.goo.gl/UXsVmjePduyGmqFW6";

interface NavbarProps {
  /** Force frosted dark backdrop (defaults to true on inner pages, scroll-reactive on /) */
  solid?: boolean;
}

export function Navbar({ solid }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, searchOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ALL_MENU_ITEMS.slice(0, 6);
    return ALL_MENU_ITEMS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [searchQuery]);

  const showFrostedBar = solid ?? (!isHome || scrolled);
  const menuActive = pathname.startsWith("/menu");
  const eventsActive = pathname.startsWith("/events");

  return (
    <>
      <header
        id="nav"
        className={`fixed inset-x-0 top-0 z-20 flex items-center transition-colors duration-300 ${
          showFrostedBar
            ? "bg-[#110E09]/80 backdrop-blur-md border-b border-[#C6922B]/15"
            : "bg-transparent border-b border-transparent"
        }`}
        style={{
          height: "calc(64 * var(--u))",
          padding: "0 calc(28 * var(--u))",
        }}
      >
        {/* Hamburger button */}
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className="flex shrink-0 flex-col justify-between bg-transparent p-1 cursor-pointer max-[820px]:h-6 max-[820px]:w-7"
          style={{
            width: "calc(30 * var(--u))",
            height: "calc(20 * var(--u))",
          }}
        >
          <span className="block h-[2px] w-full bg-[#FAF6F0]" />
          <span className="block h-[2px] w-full bg-[#FAF6F0]" />
          <span className="block h-[2px] w-full bg-[#FAF6F0]" />
        </button>

        {/* Small left wordmark (desktop) */}
        <Link
          href="/"
          className="font-castoro hidden min-[821px]:inline-block whitespace-nowrap text-[#FAF6F0]"
          style={{
            fontSize: "calc(25 * var(--u))",
            marginLeft: "calc(30 * var(--u))",
          }}
        >
          MERA <span className="text-[#C6922B]">MEHFIL</span>
        </Link>

        {/* Centered logo */}
        <Link
          href="/"
          className="font-castoro absolute left-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-baseline whitespace-nowrap text-center leading-none max-[820px]:!top-[34px] max-[820px]:!text-[clamp(16px,4.5vw,22px)]"
          style={{
            fontSize: "calc(34 * var(--u))",
            letterSpacing: "0.02em",
            top: "calc(38 * var(--u))",
          }}
        >
          <span
            className="text-[#FAF6F0]/75"
            style={{ fontSize: "0.78em", letterSpacing: "0.14em" }}
          >
            MERA
          </span>
          <span
            className="relative mx-[0.28em] inline-flex flex-col items-center text-[#C6922B]"
            style={{
              fontSize: "1.18em",
              letterSpacing: "0.04em",
              WebkitTextStroke: "0.25px #C6922B",
            }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[calc(100%-2px)] left-1/2 -translate-x-1/2"
            >
              <svg
                viewBox="0 0 18 14"
                className="h-[9px] w-[12px] min-[821px]:h-[calc(12*var(--u))] min-[821px]:w-[calc(16*var(--u))]"
                fill="none"
              >
                <path
                  d="M9 1C11 4 13 6.2 13 8.8A4 4 0 0 1 5 8.8C5 6.2 7 4 9 1Z"
                  fill="#C6922B"
                />
                <circle cx="9" cy="9.2" r="1.4" fill="#FAF6F0" />
              </svg>
            </span>
            MEHFIL
          </span>
          <span
            className="text-[#FAF6F0]/75"
            style={{ fontSize: "0.78em", letterSpacing: "0.14em" }}
          >
            CAFE
          </span>
        </Link>

        {/* Right nav links (desktop) */}
        <nav
          aria-label="Primary"
          className="font-jost ml-auto hidden min-[821px]:flex items-center"
          style={{
            gap: "calc(35 * var(--u))",
            fontSize: "calc(13.5 * var(--u))",
            fontWeight: 600,
            letterSpacing: "0.14em",
          }}
        >
          <Link
            href="/menu"
            className={`relative py-1 transition-colors ${
              menuActive
                ? "text-[#C6922B]"
                : "text-[#FAF6F0] hover:text-[#C6922B]"
            }`}
          >
            MENU
            {menuActive && (
              <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C6922B]" />
            )}
          </Link>
          <Link
            href="/events"
            className={`relative py-1 transition-colors ${
              eventsActive
                ? "text-[#C6922B]"
                : "text-[#FAF6F0] hover:text-[#C6922B]"
            }`}
          >
            EVENTS
            {eventsActive && (
              <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C6922B]" />
            )}
          </Link>
          <a
            href={VISIT_MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="py-1 text-[#FAF6F0] transition-colors hover:text-[#C6922B]"
          >
            VISIT
          </a>
        </nav>

        {/* Outlined PRE-ORDER pill */}
        <Link
          href="/menu"
          className="btn shrink-0 max-[820px]:ml-auto max-[820px]:!h-[30px] max-[820px]:!px-3 max-[820px]:!text-[11px]"
          style={{
            marginLeft: "calc(28 * var(--u))",
            height: "calc(40 * var(--u))",
            padding: "0 calc(20 * var(--u))",
            fontSize: "calc(13 * var(--u))",
          }}
        >
          PRE-ORDER
        </Link>

        {/* Search icon (desktop) */}
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="Search menu"
          className="hidden min-[821px]:inline-flex shrink-0 items-center justify-center text-[#FAF6F0] transition-colors hover:text-[#C6922B] cursor-pointer"
          style={{
            marginLeft: "calc(24 * var(--u))",
            width: "calc(26 * var(--u))",
            height: "calc(26 * var(--u))",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-full w-full"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      {/* Slide-out Navigation Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"
          />
          <aside className="relative z-10 flex h-full w-[min(320px,86vw)] flex-col justify-between border-r border-[#C6922B]/25 bg-[#17130F] p-6 text-[#FAF6F0]">
            <div>
              <div className="flex items-center justify-between border-b border-[#FAF6F0]/12 pb-4">
                <span className="font-castoro text-xl">
                  MERA <span className="text-[#C6922B]">MEHFIL</span>
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-11 w-11 items-center justify-center text-[#FAF6F0]/80 hover:text-[#C6922B]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="font-jost mt-6 flex flex-col gap-1 text-xs font-semibold uppercase tracking-[0.18em]">
                {[
                  { href: "/", label: "Story" },
                  { href: "/menu", label: "Menu" },
                  { href: "/events", label: "Events & Bookings" },
                  { href: "/about", label: "About & Reviews" },
                  { href: "/contact", label: "Contact" },
                  { href: "/login", label: "Sign In" },
                ].map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex min-h-[46px] items-center justify-between border-b border-[#FAF6F0]/10 transition-colors ${
                        active
                          ? "text-[#C6922B]"
                          : "text-[#FAF6F0]/90 hover:text-[#C6922B]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C6922B]" />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="space-y-2 text-xs text-[#FAF6F0]/65">
              <p>In front of UCO Bank, CL-1, Basanti Nagar, Rourkela</p>
              <a
                href={VISIT_MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-block font-semibold uppercase tracking-[0.14em] text-[#C6922B] underline underline-offset-4"
              >
                Open in Google Maps
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* Compact Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-24">
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-lg border border-[#C6922B]/30 bg-[#17130F] p-5 text-[#FAF6F0]">
            <div className="flex items-center gap-3 border-b border-[#FAF6F0]/18 pb-3">
              <Search className="h-4.5 w-4.5 text-[#C6922B]" />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pure-veg plates, cold coffee, burgers..."
                className="w-full bg-transparent text-sm text-[#FAF6F0] placeholder:text-[#FAF6F0]/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close"
                className="inline-flex h-9 w-9 items-center justify-center text-[#FAF6F0]/70 hover:text-[#C6922B]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
            <div className="mt-3 max-h-[55vh] divide-y divide-[#FAF6F0]/10 overflow-y-auto">
              {searchResults.length === 0 ? (
                <p className="py-6 text-center text-sm text-[#FAF6F0]/60">
                  No menu items match “{searchQuery}”.
                </p>
              ) : (
                searchResults.map((item) => (
                  <Link
                    key={item.id}
                    href="/menu"
                    onClick={() => setSearchOpen(false)}
                    className="flex items-baseline justify-between gap-4 py-3 transition-colors hover:text-[#C6922B]"
                  >
                    <div className="min-w-0">
                      <p className="font-castoro truncate text-base">
                        {item.name}
                      </p>
                      <p className="truncate text-xs text-[#FAF6F0]/55">
                        {item.categoryLabel}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm tabular-nums text-[#C6922B]">
                      {formatINR(item.price)}
                    </span>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
