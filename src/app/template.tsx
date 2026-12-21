"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [isExiting, setIsExiting] = useState(false);
  const exitingRef = useRef(false);
  const navTimerRef = useRef<number | null>(null);

  // Always reset visibility cleanly when arriving on a route or restoring from bfcache
  useEffect(() => {
    exitingRef.current = false;
    setIsExiting(false);

    const onPageShow = () => {
      exitingRef.current = false;
      setIsExiting(false);
    };
    window.addEventListener("pageshow", onPageShow);

    return () => {
      window.removeEventListener("pageshow", onPageShow);
      if (navTimerRef.current) {
        window.clearTimeout(navTimerRef.current);
        navTimerRef.current = null;
      }
    };
  }, [pathname]);

  // Global delegated click handler for smooth 0.2s exit fade on internal routes
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;

      // Ignore external targets, downloads, hash-only links, and special protocols
      if (
        anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self") ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("javascript:")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      // Ignore external origins (e.g., Google Maps, WhatsApp, Instagram)
      if (url.origin !== window.location.origin) return;

      // Ignore same-route links (including hash links targeting the current page)
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      ) {
        return;
      }

      event.preventDefault();
      if (exitingRef.current) return;
      exitingRef.current = true;

      const nextHref = `${url.pathname}${url.search}${url.hash}`;

      if (prefersReducedMotion) {
        router.push(nextHref);
        return;
      }

      setIsExiting(true);
      navTimerRef.current = window.setTimeout(() => {
        router.push(nextHref);
      }, 200);
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, [router, prefersReducedMotion]);

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={
        isExiting
          ? { opacity: 0, y: 0 }
          : { opacity: 1, y: 0 }
      }
      transition={
        prefersReducedMotion
          ? { duration: 0.01 }
          : isExiting
          ? { duration: 0.2, ease: "easeOut" }
          : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
      }
      className="min-h-screen w-full bg-transparent"
    >
      {children}
    </motion.div>
  );
}
