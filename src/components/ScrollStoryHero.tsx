"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Lenis from "lenis";
import { X, Search } from "lucide-react";
import { ALL_MENU_ITEMS, formatINR } from "@/data/menu";

/* -------------------------------------------------------------------------- */
/*  Exact Assets & Constants (CORS enabled)                                   */
/* -------------------------------------------------------------------------- */

const CLIPS = {
  A: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261212_185835_f1253cbc-996a-490c-905d-677c6da14425.mp4",
  B: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261212_185836_305ff7ff-0eaa-40a9-8ebd-80013923a8f3.mp4",
  C: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261212_185838_789c527a-dfa7-4c0e-b4c7-0dfcd9f9d5cc.mp4",
} as const;

const START_STILL_URL =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261212_185633_233ef90f-8e7e-4053-b048-5912caa9ab42.png&w=1920&q=85";

const PLATE_URL =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261212_185641_f515eecd-aa12-4321-bd19-745355e006db.png&w=1920&q=85";

const VISIT_MAPS_URL = "https://maps.app.goo.gl/UXsVmjePduyGmqFW6";

type ClipKey = keyof typeof CLIPS;

const LAYER_LABELS = [
  {
    text: "BRIOCHE",
    deskX0: 874,
    deskY: 239,
    mobPt: { x: 0.612, y: 0.232 },
  },
  {
    text: "HOUSE SAUCE",
    deskX0: 866,
    deskY: 335,
    mobPt: { x: 0.595, y: 0.357 },
  },
  {
    text: "DOUBLE LAYER",
    deskX0: 898,
    deskY: 531,
    mobPt: { x: 0.617, y: 0.598 },
  },
  {
    text: "PICKLES",
    deskX0: 866,
    deskY: 623,
    mobPt: { x: 0.598, y: 0.71 },
  },
] as const;

const LINEUP_TAGS = [
  { text: "CLASSIC", x: 0.0993, y: 0.479 },
  { text: "CRISPY", x: 0.268, y: 0.421 },
  { text: "TRUFFLE", x: 0.4174, y: 0.495 },
  { text: "PERI-PERI", x: 0.568, y: 0.321 },
  { text: "FIERY", x: 0.72, y: 0.509 },
  { text: "GARDEN", x: 0.8917, y: 0.396 },
] as const;

const SEAM_DISSOLVE_SEC = 0.5;
const CLIP_A_LAST_SEC = 4.24;
const CLIP_B_HOLD_SEC = 4.2;
const CLIP_C_MAX_SEC = 3.3;

/* -------------------------------------------------------------------------- */
/*  Math Helpers                                                              */
/* -------------------------------------------------------------------------- */

const clamp = (v: number, lo: number, hi: number) =>
  v < lo ? lo : v > hi ? hi : v;

const seg = (s: number, a: number, b: number) => clamp((s - a) / (b - a), 0, 1);

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const smoothstep = (t: number) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

const easeInOutCubic = (t: number) => {
  const c = clamp(t, 0, 1);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};

const easeOutCubic = (t: number) => {
  const c = clamp(t, 0, 1);
  return 1 - Math.pow(1 - c, 3);
};

/* -------------------------------------------------------------------------- */
/*  Blob Web Worker (mp4box.js + WebCodecs VideoDecoder -> JPEG Blobs)        */
/* -------------------------------------------------------------------------- */

function createDecodeWorker(): Worker | null {
  if (typeof window === "undefined" || typeof Worker === "undefined") {
    return null;
  }

  const workerSource = `
    importScripts("https://unpkg.com/mp4box@0.5.2/dist/mp4box.all.min.js");

    const OUT_W = 1600;
    const OUT_H = 900;

    function getDescription(mp4file, track) {
      const trak = mp4file.getTrackById(track.id);
      if (!trak || !trak.mdia || !trak.mdia.minf || !trak.mdia.minf.stbl || !trak.mdia.minf.stbl.stsd) {
        return undefined;
      }
      const entries = trak.mdia.minf.stbl.stsd.entries || [];
      for (const entry of entries) {
        const box = entry.avcC || entry.hvcC || entry.vpcC || entry.av1C;
        if (box) {
          const stream = new DataStream(undefined, 0, DataStream.BIG_ENDIAN);
          box.write(stream);
          return new Uint8Array(stream.buffer, 8);
        }
      }
      return undefined;
    }

    self.onmessage = async (ev) => {
      const { key, url, maxSec } = ev.data || {};
      if (!key || !url) return;

      if (typeof VideoDecoder === "undefined" || typeof OffscreenCanvas === "undefined") {
        self.postMessage({ key, type: "unsupported" });
        return;
      }

      try {
        const res = await fetch(url, { mode: "cors" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const buf = await res.arrayBuffer();
        buf.fileStart = 0;

        const mp4file = MP4Box.createFile();
        let videoTrack = null;
        let samples = [];

        await new Promise((resolve, reject) => {
          mp4file.onError = (e) => reject(new Error(String(e)));
          mp4file.onReady = (info) => {
            videoTrack = (info.videoTracks && info.videoTracks[0]) || null;
            if (!videoTrack) {
              reject(new Error("No video track found"));
              return;
            }
            mp4file.setExtractionOptions(videoTrack.id, null, { nbSamples: 2000 });
            mp4file.start();
          };
          mp4file.onSamples = (_id, _user, extracted) => {
            samples = samples.concat(extracted);
          };
          mp4file.appendBuffer(buf);
          mp4file.flush();
          setTimeout(resolve, 40);
        });

        if (!videoTrack || samples.length === 0) {
          throw new Error("Empty MP4 samples");
        }

        const durationSec = videoTrack.duration / videoTrack.timescale;
        const fps = samples.length / Math.max(durationSec, 0.001);
        const cutoffUs = maxSec ? (maxSec + 0.5) * 1_000_000 : Infinity;

        self.postMessage({
          key,
          type: "meta",
          fps,
          duration: durationSec,
          total: samples.length,
        });

        const canvas = new OffscreenCanvas(OUT_W, OUT_H);
        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) throw new Error("No 2D context in OffscreenCanvas");

        let outIndex = 0;
        let pendingEncodes = Promise.resolve();
        let decodeError = null;

        const decoder = new VideoDecoder({
          output: (frame) => {
            const idx = outIndex++;
            const bitmapPromise = (async () => {
              ctx.drawImage(frame, 0, 0, OUT_W, OUT_H);
              frame.close();
              const blob = await canvas.convertToBlob({
                type: "image/jpeg",
                quality: 0.9,
              });
              self.postMessage({ key, type: "frame", i: idx, blob });
            })();
            pendingEncodes = pendingEncodes.then(() => bitmapPromise);
          },
          error: (err) => {
            decodeError = err;
          },
        });

        const description = getDescription(mp4file, videoTrack);
        const config = {
          codec: videoTrack.codec,
          codedWidth: videoTrack.video.width,
          codedHeight: videoTrack.video.height,
        };
        if (description) config.description = description;
        decoder.configure(config);

        for (let i = 0; i < samples.length; i++) {
          if (decodeError) break;
          const s = samples[i];
          const tsUs = (s.cts * 1_000_000) / s.timescale;
          if (tsUs > cutoffUs && s.is_sync) break;
          const chunk = new EncodedVideoChunk({
            type: s.is_sync ? "key" : "delta",
            timestamp: tsUs,
            duration: (s.duration * 1_000_000) / s.timescale,
            data: s.data,
          });
          decoder.decode(chunk);
        }

        await decoder.flush();
        await pendingEncodes;
        decoder.close();

        if (decodeError) throw decodeError;
        self.postMessage({ key, type: "done", count: outIndex });
      } catch (err) {
        self.postMessage({ key, type: "error", message: String(err) });
      }
    };
  `;

  try {
    const blob = new Blob([workerSource], { type: "application/javascript" });
    const workerUrl = URL.createObjectURL(blob);
    const worker = new Worker(workerUrl);
    URL.revokeObjectURL(workerUrl);
    return worker;
  } catch {
    return null;
  }
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

interface ClipStore {
  blobs: (Blob | undefined)[];
  fps: number;
  duration: number;
  count: number;
  done: boolean;
}

export function ScrollStoryHero() {
  const storyRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ui1Ref = useRef<HTMLDivElement>(null);
  const ui2Ref = useRef<HTMLDivElement>(null);
  const ui3Ref = useRef<HTMLDivElement>(null);
  const dashRef = useRef<HTMLDivElement>(null);

  const s1aRef = useRef<HTMLDivElement>(null);
  const s1bRef = useRef<HTMLDivElement>(null);
  const s2tRef = useRef<HTMLDivElement>(null);
  const s3tRef = useRef<HTMLDivElement>(null);
  const arrowPrevRef = useRef<HTMLButtonElement>(null);
  const arrowNextRef = useRef<HTMLButtonElement>(null);

  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labelLineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tagRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dashItemRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const lenisRef = useRef<Lenis | null>(null);
  const scrollToSRef = useRef<(targetS: number) => void>(() => {});

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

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

  // Lock body scroll only while modal drawer/search is open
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

  useEffect(() => {
    const storyEl = storyRef.current;
    const canvas = canvasRef.current;
    const plateEl = plateRef.current;
    if (!storyEl || !canvas || !plateEl) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Reusable offscreen mask canvas for landing burger onto TRUFFLE plinth
    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");

    // Save & override html background/scroll-behavior while ScrollStoryHero is mounted
    const html = document.documentElement;
    const prevHtmlBg = html.style.backgroundColor;
    const prevScrollBehavior = html.style.scrollBehavior;
    html.style.backgroundColor = "#110E09";
    html.style.scrollBehavior = "auto";

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Initialize Lenis 1.1.13 (manual raf inside our loop)
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: !reducedMotion,
      touchMultiplier: 1.3,
    });
    lenisRef.current = lenis;

    // State
    let W = window.innerWidth;
    let H = window.innerHeight;
    let isMobile = W <= 820;
    let u = isMobile ? 1 : Math.min(W / 1440, H / 810);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setScaleVars = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      isMobile = W <= 820;
      u = isMobile ? 1 : Math.min(W / 1440, H / 810);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      storyEl.style.setProperty("--u", `${u}px`);
      storyEl.style.height = `${isMobile ? 6.2 * H : 7 * H}px`;

      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;

      maskCanvas.width = canvas.width;
      maskCanvas.height = canvas.height;
    };
    setScaleVars();

    const getScrollProgress = () => {
      const range = isMobile ? 5.2 * H : 6 * H;
      return clamp(window.scrollY / Math.max(1, range), 0, 1);
    };

    scrollToSRef.current = (targetS: number) => {
      const range = isMobile ? 5.2 * H : 6 * H;
      const y = clamp(targetS, 0, 1) * range;
      lenis.scrollTo(y, { duration: reducedMotion ? 0 : 0.9 });
    };

    // Clip stores
    const stores: Record<ClipKey, ClipStore> = {
      A: { blobs: [], fps: 24, duration: 4.24, count: 0, done: false },
      B: { blobs: [], fps: 24, duration: 4.2, count: 0, done: false },
      C: { blobs: [], fps: 24, duration: 3.3, count: 0, done: false },
    };

    // 60-entry LRU ImageBitmap cache
    const LRU_MAX = 60;
    const lru = new Map<string, ImageBitmap>();
    const inFlight = new Set<string>();
    let lastDrawnBitmap: ImageBitmap | null = null;
    let startStillImg: HTMLImageElement | null = null;
    let plateNaturalRatio = 16 / 9;

    const getCached = (key: ClipKey, idx: number): ImageBitmap | null => {
      const k = `${key}:${idx}`;
      const hit = lru.get(k);
      if (!hit) return null;
      lru.delete(k);
      lru.set(k, hit);
      return hit;
    };

    const requestBitmap = (key: ClipKey, idx: number) => {
      const store = stores[key];
      const clampedIdx = clamp(idx, 0, Math.max(0, store.blobs.length - 1));
      const blob = store.blobs[clampedIdx];
      if (!blob) return;
      const k = `${key}:${clampedIdx}`;
      if (lru.has(k) || inFlight.has(k)) return;
      inFlight.add(k);
      createImageBitmap(blob)
        .then((bmp) => {
          inFlight.delete(k);
          if (destroyed) {
            bmp.close();
            return;
          }
          if (lru.size >= LRU_MAX) {
            const oldestKey = lru.keys().next().value;
            if (oldestKey) {
              const old = lru.get(oldestKey);
              lru.delete(oldestKey);
              old?.close();
            }
          }
          lru.set(k, bmp);
        })
        .catch(() => {
          inFlight.delete(k);
        });
    };

    const prefetchAround = (key: ClipKey, centerIdx: number, dir: number) => {
      const behind = 3;
      const ahead = 8;
      for (let offset = -behind; offset <= ahead; offset++) {
        requestBitmap(key, centerIdx + offset * dir);
      }
    };

    const getNearestBitmap = (key: ClipKey, idx: number): ImageBitmap | null => {
      const direct = getCached(key, idx);
      if (direct) return direct;
      for (let d = 1; d <= 12; d++) {
        const prev = getCached(key, idx - d);
        if (prev) return prev;
        const next = getCached(key, idx + d);
        if (next) return next;
      }
      return lastDrawnBitmap;
    };

    // Load images
    plateEl.crossOrigin = "anonymous";
    plateEl.src = PLATE_URL;
    plateEl.onload = () => {
      if (plateEl.naturalWidth > 0 && plateEl.naturalHeight > 0) {
        plateNaturalRatio = plateEl.naturalWidth / plateEl.naturalHeight;
      }
    };

    const still = new Image();
    still.crossOrigin = "anonymous";
    still.src = START_STILL_URL;
    still.onload = () => {
      startStillImg = still;
    };

    // Reveal Section 1 .reveal elements after fonts ready (with 2.6s failsafe)
    const revealEls = Array.from(
      storyEl.querySelectorAll<HTMLElement>(".reveal")
    );
    let revealed = false;
    const runReveal = () => {
      if (revealed || destroyed) return;
      revealed = true;
      if (reducedMotion) {
        revealEls.forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "translate3d(0,0,0)";
        });
        return;
      }
      revealEls.forEach((el, i) => {
        el.animate(
          [
            { opacity: 0, transform: "translate3d(0, 18px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          {
            duration: 1000,
            delay: 150 + 80 * i,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "forwards",
          }
        );
      });
    };

    const failsafeTimer = window.setTimeout(runReveal, 2600);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(runReveal).catch(runReveal);
    } else {
      runReveal();
    }

    // Intro playback controller
    let introStarted = false;
    let introStartMs = 0;
    let introSkipped = reducedMotion || getScrollProgress() > 0;
    let backgroundStarted = false;

    const worker = createDecodeWorker();
    let clipATimeout: number | null = null;
    let destroyed = false;

    const startBackgroundDecodes = () => {
      if (backgroundStarted || !worker || destroyed) return;
      backgroundStarted = true;
      worker.postMessage({ key: "B", url: CLIPS.B });
      worker.postMessage({ key: "C", url: CLIPS.C, maxSec: CLIP_C_MAX_SEC });
    };

    if (worker) {
      worker.onmessage = (ev) => {
        const msg = ev.data || {};
        const key = msg.key as ClipKey | undefined;
        if (!key || !stores[key]) return;
        const store = stores[key];

        if (msg.type === "meta") {
          store.fps = msg.fps || 24;
          store.duration = msg.duration || store.duration;
          store.count = msg.total || store.count;
        } else if (msg.type === "frame") {
          store.blobs[msg.i] = msg.blob;
          if (key === "A" && msg.i <= 12) requestBitmap("A", msg.i);
          if (key === "B" && msg.i <= 10) requestBitmap("B", msg.i);
          if (key === "C" && msg.i <= 10) requestBitmap("C", msg.i);
        } else if (msg.type === "done") {
          store.done = true;
          if (key === "A") {
            if (clipATimeout) {
              window.clearTimeout(clipATimeout);
              clipATimeout = null;
            }
            if (!introSkipped && !introStarted) {
              introStarted = true;
              introStartMs = performance.now();
            }
            startBackgroundDecodes();
          }
        } else if (msg.type === "error" || msg.type === "unsupported") {
          store.done = true;
          if (key === "A") {
            if (clipATimeout) {
              window.clearTimeout(clipATimeout);
              clipATimeout = null;
            }
            introSkipped = true;
            startBackgroundDecodes();
          }
        }
      };

      // Decode Clip A fully first (15s timeout -> fallback to background B/C)
      worker.postMessage({ key: "A", url: CLIPS.A });
      clipATimeout = window.setTimeout(() => {
        if (!introStarted && !introSkipped) {
          introSkipped = true;
        }
        startBackgroundDecodes();
      }, 15000);
    }

    // Helper: draw image with optional top-2-row stretch and side/bottom feather
    const drawClipLayer = (
      targetCtx: CanvasRenderingContext2D,
      source: CanvasImageSource | null,
      srcW: number,
      srcH: number,
      fx: number,
      fy: number,
      fw: number,
      fh: number,
      alpha: number,
      applyFeather: boolean,
      applyTopStretch = true
    ) => {
      if (!source || alpha <= 0.001) return;
      targetCtx.save();
      targetCtx.globalAlpha = clamp(alpha, 0, 1);

      // Top stretch: copy top 2 source rows into any gap above fy
      if (applyTopStretch && fy > 0) {
        targetCtx.drawImage(source, 0, 0, srcW, 2, fx, 0, fw, fy + 1);
      }
      targetCtx.drawImage(source, 0, 0, srcW, srcH, fx, fy, fw, fh);

      if (applyFeather) {
        const feather = Math.max(40, 0.04 * fw);

        // Left feather
        const leftGrad = targetCtx.createLinearGradient(fx, 0, fx + feather, 0);
        leftGrad.addColorStop(0, "#110E09");
        leftGrad.addColorStop(1, "rgba(17,14,9,0)");
        targetCtx.fillStyle = leftGrad;
        targetCtx.fillRect(fx - 1, Math.min(0, fy), feather + 2, fh + Math.max(0, fy) + 2);

        // Right feather
        const rightGrad = targetCtx.createLinearGradient(
          fx + fw - feather,
          0,
          fx + fw,
          0
        );
        rightGrad.addColorStop(0, "rgba(17,14,9,0)");
        rightGrad.addColorStop(1, "#110E09");
        targetCtx.fillStyle = rightGrad;
        targetCtx.fillRect(
          fx + fw - feather - 1,
          Math.min(0, fy),
          feather + 2,
          fh + Math.max(0, fy) + 2
        );

        // Bottom feather (leaving top unfeathered)
        const botGrad = targetCtx.createLinearGradient(
          0,
          fy + fh - feather,
          0,
          fy + fh
        );
        botGrad.addColorStop(0, "rgba(17,14,9,0)");
        botGrad.addColorStop(1, "#110E09");
        targetCtx.fillStyle = botGrad;
        targetCtx.fillRect(fx - 1, fy + fh - feather - 1, fw + 2, feather + 2);
      }

      targetCtx.restore();
    };

    const drawSubframeClip = (
      targetCtx: CanvasRenderingContext2D,
      key: ClipKey,
      timeSec: number,
      fx: number,
      fy: number,
      fw: number,
      fh: number,
      layerAlpha: number,
      applyFeather: boolean,
      dir: number,
      applyTopStretch = true
    ): boolean => {
      const store = stores[key];
      const maxTime =
        key === "A"
          ? CLIP_A_LAST_SEC
          : key === "B"
          ? CLIP_B_HOLD_SEC
          : CLIP_C_MAX_SEC;
      const t = clamp(timeSec, 0, maxTime);

      if (store.blobs.length === 0) {
        if (key === "A" && startStillImg) {
          drawClipLayer(
            targetCtx,
            startStillImg,
            startStillImg.naturalWidth || 1600,
            startStillImg.naturalHeight || 900,
            fx,
            fy,
            fw,
            fh,
            layerAlpha,
            applyFeather,
            applyTopStretch
          );
          return true;
        }
        return false;
      }

      const f = clamp(t * store.fps, 0, Math.max(0, store.blobs.length - 1));
      const i = Math.floor(f);
      const frac = f - i;
      prefetchAround(key, i, dir);

      const bmp0 = getNearestBitmap(key, i);
      const bmp1 = getCached(key, i + 1);

      if (bmp0) {
        lastDrawnBitmap = bmp0;
        drawClipLayer(
          targetCtx,
          bmp0,
          bmp0.width,
          bmp0.height,
          fx,
          fy,
          fw,
          fh,
          layerAlpha,
          applyFeather,
          applyTopStretch
        );
        if (bmp1 && frac > 0.01) {
          drawClipLayer(
            targetCtx,
            bmp1,
            bmp1.width,
            bmp1.height,
            fx,
            fy,
            fw,
            fh,
            layerAlpha * frac,
            applyFeather,
            applyTopStretch
          );
        }
        return true;
      }

      if (startStillImg) {
        drawClipLayer(
          targetCtx,
          startStillImg,
          startStillImg.naturalWidth || 1600,
          startStillImg.naturalHeight || 900,
          fx,
          fy,
          fw,
          fh,
          layerAlpha,
          applyFeather,
          applyTopStretch
        );
        return true;
      }
      return false;
    };

    const setVis = (el: HTMLElement | null, opacity: number) => {
      if (!el) return;
      const o = clamp(opacity, 0, 1);
      el.style.opacity = o.toFixed(4);
      el.style.visibility = o <= 0.001 ? "hidden" : "visible";
    };

    let prevS = getScrollProgress();
    let rafId = 0;

    const renderFrame = (now: number) => {
      if (destroyed) return;
      lenis.raf(now);

      const s = getScrollProgress();
      const dir = s >= prevS ? 1 : -1;
      prevS = s;

      if (s > 0.001) {
        introSkipped = true;
      }

      // Compute plate placement rect so TRUFFLE plinth & tags lock accurately
      let plateLeft = 0;
      let plateTop = 0;
      let plateW = W;
      let plateH = H;

      if (isMobile) {
        plateW = 1.04 * W;
        plateH = plateW / plateNaturalRatio;
        plateLeft = (W - plateW) / 2;
        const copyBottom = s3tRef.current
          ? s3tRef.current.getBoundingClientRect().bottom
          : 220;
        const topBound = copyBottom + 24;
        const botBound = H - 70;
        const availMid = (topBound + botBound) / 2;
        plateTop = clamp(availMid - plateH / 2, topBound, Math.max(topBound, botBound - plateH));
      } else {
        // Cover-like fit inside desktop viewport centered neatly
        plateW = Math.max(W, H * plateNaturalRatio);
        plateH = plateW / plateNaturalRatio;
        plateLeft = (W - plateW) / 2;
        plateTop = (H - plateH) / 2;
      }

      plateEl.style.left = `${plateLeft}px`;
      plateEl.style.top = `${plateTop}px`;
      plateEl.style.width = `${plateW}px`;
      plateEl.style.height = `${plateH}px`;

      const plateOpacity = smoothstep(seg(s, 0.765, 0.845));
      setVis(plateEl, plateOpacity);

      // Compute frame placement
      let fw: number;
      let fh: number;
      let fx: number;
      let fy: number;

      if (isMobile) {
        const km = easeInOutCubic(seg(s, 0.02, 0.14));
        fw = 2.2 * W;
        fh = fw * (9 / 16);
        const cx = lerp(0.5 * W, 0.385 * W, km);
        const cy = lerp(0.5 * H, 0.53 * H, km);
        fx = cx - 0.485 * fw;
        fy = cy - 0.5 * fh;
      } else {
        const k2 = easeInOutCubic(seg(s, 0.02, 0.14));
        fw = lerp(1394, 1477, k2) * u;
        fh = fw * (9 / 16);
        fy = H / 2 + lerp(-431, -374, k2) * u;
        fx = W / 2 + lerp(4, -16, k2) * u - lerp(0.492, 0.48, k2) * fw;
      }

      // Scroll timeline
      let primaryKey: ClipKey = "A";
      let primaryTime = CLIP_A_LAST_SEC;
      let seamKey: ClipKey | null = null;
      let seamTime = 0;
      let seamAlpha = 0;

      if (s <= 0.0005) {
        primaryKey = "A";
        if (introSkipped) {
          primaryTime = CLIP_A_LAST_SEC;
        } else if (introStarted) {
          const elapsed = (now - introStartMs) / 1000;
          primaryTime = Math.min(4.2, elapsed);
        } else {
          primaryTime = 0;
        }
      } else if (s <= 0.3) {
        primaryKey = "B";
        primaryTime = (s / 0.3) * 2.0;
        if (primaryTime < SEAM_DISSOLVE_SEC) {
          seamKey = "A";
          seamTime = CLIP_A_LAST_SEC;
          seamAlpha = 1 - primaryTime / SEAM_DISSOLVE_SEC;
        }
      } else if (s <= 0.4) {
        primaryKey = "B";
        primaryTime = 2.0 + easeOutCubic((s - 0.3) / 0.1) * 2.2;
      } else if (s <= 0.55) {
        primaryKey = "B";
        primaryTime = CLIP_B_HOLD_SEC;
      } else if (s <= 0.75) {
        primaryKey = "C";
        primaryTime = ((s - 0.55) / 0.2) * CLIP_C_MAX_SEC;
        if (primaryTime < SEAM_DISSOLVE_SEC) {
          seamKey = "B";
          seamTime = CLIP_B_HOLD_SEC;
          seamAlpha = 1 - primaryTime / SEAM_DISSOLVE_SEC;
        }
      } else {
        primaryKey = "C";
        primaryTime = CLIP_C_MAX_SEC;
      }

      // Landing on TRUFFLE plinth (s = 0.75 -> 0.85, holding burger on top through s = 1)
      const land = easeInOutCubic(seg(s, 0.75, 0.85));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // Keep stage background solid #110E09 before plate fades in
      if (plateOpacity < 1) {
        ctx.save();
        ctx.globalAlpha = 1 - plateOpacity;
        ctx.fillStyle = "#110E09";
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      }

      if (land > 0.001 && maskCtx) {
        // Compute target burger rect landing on TRUFFLE plinth
        const k = (0.151 * plateW) / (0.346 * fw);
        const targetCenterX = plateLeft + 0.4155 * plateW;
        const targetCenterY =
          plateTop + 0.808 * plateH - (0.833 - 0.53) * fh * k;

        const baseCenterX = fx + 0.493 * fw;
        const baseCenterY = fy + 0.53 * fh;

        const curScale = lerp(1, k, land);
        const drawW = fw * curScale;
        const drawH = fh * curScale;
        const drawCX = lerp(baseCenterX, targetCenterX, land);
        const drawCY = lerp(baseCenterY, targetCenterY, land);
        const drawX = drawCX - 0.493 * drawW;
        const drawY = drawCY - 0.53 * drawH;

        maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        maskCtx.clearRect(0, 0, W, H);

        drawSubframeClip(
          maskCtx,
          primaryKey,
          primaryTime,
          drawX,
          drawY,
          drawW,
          drawH,
          1,
          land < 0.99,
          dir,
          land < 0.02
        );

        // destination-in elliptical radial mask shrinking 3x -> 1x
        const rMult = lerp(3, 1, clamp(land * 3, 0, 1));
        const rx = 0.2 * drawW * rMult;
        const ry = 0.36 * drawH * rMult;

        maskCtx.save();
        maskCtx.globalCompositeOperation = "destination-in";
        maskCtx.translate(drawCX, drawCY);
        maskCtx.scale(rx, ry);
        const grad = maskCtx.createRadialGradient(0, 0, 0.8, 0, 0, 1);
        grad.addColorStop(0, "rgba(0,0,0,1)");
        grad.addColorStop(1, "rgba(0,0,0,0)");
        maskCtx.fillStyle = grad;
        maskCtx.beginPath();
        maskCtx.arc(0, 0, 1.05, 0, Math.PI * 2);
        maskCtx.fill();
        maskCtx.restore();

        ctx.drawImage(maskCanvas, 0, 0, W, H);
      } else {
        // Normal full-stage film draw with top stretch + seam dissolve + side/bottom feather
        drawSubframeClip(ctx, primaryKey, primaryTime, fx, fy, fw, fh, 1, true, dir);
        if (seamKey && seamAlpha > 0.001) {
          drawSubframeClip(
            ctx,
            seamKey,
            seamTime,
            fx,
            fy,
            fw,
            fh,
            seamAlpha,
            true,
            dir
          );
        }
      }

      /* -------------------- UI Timing Over Scroll -------------------- */
      // Section 1 blocks
      const s1Op = 1 - smoothstep(seg(s, 0.02, 0.085));
      const s1Drift = seg(s, 0, 0.1) * 60 * u;
      setVis(ui1Ref.current, s1Op);
      if (s1aRef.current) {
        s1aRef.current.style.transform = `translate3d(0, ${-s1Drift}px, 0)`;
      }
      if (s1bRef.current) {
        s1bRef.current.style.transform = `translate3d(0, ${-s1Drift}px, 0)`;
      }

      // Section 2 container & title
      const s2In = smoothstep(seg(s, 0.06, 0.12));
      const s2Out = 1 - smoothstep(seg(s, 0.6, 0.72));
      const s2Op = s2In * s2Out;
      const s2TitleY = (1 - s2In) * 26 * u - smoothstep(seg(s, 0.6, 0.72)) * 0.28 * H;
      setVis(s2tRef.current, s2Op);
      if (s2tRef.current) {
        s2tRef.current.style.transform = `translate3d(-50%, ${s2TitleY}px, 0)`;
      }

      // Section 2 layer labels & growing leader lines
      let anyS2Visible = s2Op > 0.001;
      LAYER_LABELS.forEach((lbl, i) => {
        const el = labelRefs.current[i];
        const lineEl = labelLineRefs.current[i];
        const lIn = smoothstep(seg(s, 0.36 + 0.012 * i, 0.4 + 0.012 * i));
        const lOut = 1 - smoothstep(seg(s, 0.555, 0.585));
        const op = lIn * lOut;
        if (op > 0.001) anyS2Visible = true;
        setVis(el, op);

        if (el && lineEl) {
          if (isMobile) {
            const anchorX = fx + lbl.mobPt.x * fw;
            const anchorY = fy + lbl.mobPt.y * fh;
            const endX = 0.655 * W;
            const len = Math.max(12, endX - anchorX);
            el.style.left = `${anchorX}px`;
            el.style.top = `${anchorY}px`;
            el.style.transform = "translate3d(0, -50%, 0)";
            lineEl.style.width = `${len}px`;
            lineEl.style.transform = `scaleX(${lerp(0.2, 1, lIn)})`;
          } else {
            const sx = W / 2 + (lbl.deskX0 - 720) * u;
            const ex = W / 2 + (960 - 720) * u;
            const sy = H / 2 + (lbl.deskY - 405) * u;
            const len = Math.max(12, ex - sx);
            el.style.left = `${sx}px`;
            el.style.top = `${sy}px`;
            el.style.transform = "translate3d(0, -50%, 0)";
            lineEl.style.width = `${len}px`;
            lineEl.style.transform = `scaleX(${lerp(0.2, 1, lIn)})`;
          }
        }
      });

      // Arrows
      const arrOp =
        smoothstep(seg(s, 0.1, 0.14)) * (1 - smoothstep(seg(s, 0.58, 0.66)));
      if (arrOp > 0.001) anyS2Visible = true;
      setVis(arrowPrevRef.current, arrOp);
      setVis(arrowNextRef.current, arrOp);
      setVis(ui2Ref.current, anyS2Visible ? 1 : 0);

      // Slider dashes
      const dashOp = 1 - smoothstep(seg(s, 0.68, 0.76));
      setVis(dashRef.current, dashOp);
      const activeDashIdx = s < 0.08 ? 0 : 1;
      dashItemRefs.current.forEach((dEl, i) => {
        if (!dEl) return;
        dEl.style.backgroundColor =
          i === activeDashIdx ? "#C6922B" : "rgba(250, 246, 240, 0.45)";
      });

      // Section 3 copy & line-up tags
      const s3In = smoothstep(seg(s, 0.8, 0.88));
      setVis(ui3Ref.current, s3In > 0.001 || s > 0.78 ? 1 : 0);
      setVis(s3tRef.current, s3In);
      if (s3tRef.current) {
        s3tRef.current.style.transform = `translate3d(0, ${(1 - s3In) * 30 * u}px, 0)`;
      }

      LINEUP_TAGS.forEach((tag, i) => {
        const tEl = tagRefs.current[i];
        const tOp = smoothstep(seg(s, 0.83 + 0.01 * i, 0.89 + 0.01 * i));
        setVis(tEl, tOp);
        if (tEl) {
          const tx = plateLeft + tag.x * plateW;
          const ty = plateTop + tag.y * plateH;
          tEl.style.left = `${tx}px`;
          tEl.style.top = `${ty}px`;
          tEl.style.transform = `translate3d(-50%, calc(-100% + ${(1 - tOp) * 10}px), 0)`;
        }
      });

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const onResize = () => {
      setScaleVars();
    };
    window.addEventListener("resize", onResize, { passive: true });

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      destroyed = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(failsafeTimer);
      if (clipATimeout) window.clearTimeout(clipATimeout);
      window.removeEventListener("resize", onResize);
      lenis.destroy();
      lenisRef.current = null;
      worker?.terminate();
      lru.forEach((bmp) => bmp.close());
      lru.clear();
      html.style.backgroundColor = prevHtmlBg;
      html.style.scrollBehavior = prevScrollBehavior;
    };
  }, []);

  const fontCastoro = "var(--font-castoro), Castoro, Georgia, serif";
  const fontJost = "var(--font-jost), Jost, system-ui, sans-serif";

  return (
    <div
      id="story"
      ref={storyRef}
      style={
        {
          "--bg": "#110E09",
          "--ink": "#FAF6F0",
          "--mus": "#C6922B",
          "--u": "min(calc(100vw / 1440), calc(100vh / 810))",
          fontFamily: fontJost,
          backgroundColor: "#110E09",
          color: "#FAF6F0",
          WebkitFontSmoothing: "antialiased",
        } as React.CSSProperties
      }
      className="relative w-full"
    >
      {/* Fixed Navigation (#nav) */}
      <header
        id="nav"
        className="fixed inset-x-0 top-0 z-20 flex items-center bg-transparent"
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

        {/* Small wordmark (desktop) */}
        <span
          className="hidden min-[821px]:inline-block whitespace-nowrap text-[#FAF6F0]"
          style={{
            fontFamily: fontCastoro,
            fontSize: "calc(25 * var(--u))",
            marginLeft: "calc(30 * var(--u))",
          }}
        >
          MERA <span className="text-[#C6922B]">MEHFIL</span>
        </span>

        {/* Centered logo */}
        <Link
          href="/"
          className="absolute left-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-baseline whitespace-nowrap text-center leading-none max-[820px]:!top-[34px] max-[820px]:!text-[clamp(16px,4.5vw,22px)]"
          style={{
            fontFamily: fontCastoro,
            fontSize: "calc(34 * var(--u))",
            letterSpacing: "0.02em",
            top: "calc(38 * var(--u))",
          }}
        >
          <span
            className="text-[#FAF6F0]/75"
            style={{
              fontSize: "0.78em",
              letterSpacing: "0.14em",
            }}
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
            style={{
              fontSize: "0.78em",
              letterSpacing: "0.14em",
            }}
          >
            CAFE
          </span>
        </Link>

        {/* Right nav links (desktop) */}
        <nav
          aria-label="Primary"
          className="ml-auto hidden min-[821px]:flex items-center"
          style={{
            gap: "calc(35 * var(--u))",
            fontSize: "calc(13.5 * var(--u))",
            fontWeight: 600,
            letterSpacing: "0.14em",
          }}
        >
          <Link
            href="/menu"
            className="text-[#FAF6F0] transition-colors hover:text-[#C6922B]"
          >
            MENU
          </Link>
          <Link
            href="/events"
            className="text-[#FAF6F0] transition-colors hover:text-[#C6922B]"
          >
            EVENTS
          </Link>
          <a
            href={VISIT_MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="text-[#FAF6F0] transition-colors hover:text-[#C6922B]"
          >
            VISIT
          </a>
        </nav>

        {/* Outlined PRE-ORDER pill */}
        <Link
          href="/menu"
          className="inline-flex shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#C6922B] text-[#C6922B] transition-colors hover:bg-[#C6922B] hover:text-[#17130F] max-[820px]:ml-auto max-[820px]:!h-[30px] max-[820px]:!px-3 max-[820px]:!text-[11px]"
          style={{
            marginLeft: "calc(28 * var(--u))",
            height: "calc(40 * var(--u))",
            padding: "0 calc(20 * var(--u))",
            fontSize: "calc(13 * var(--u))",
            fontWeight: 600,
            letterSpacing: "0.12em",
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

      {/* Fixed Chat Button (#chat) */}
      <Link
        id="chat"
        href="/events"
        aria-label="Chat for birthday and private bookings"
        className="fixed z-[21] flex items-center justify-center rounded-full bg-[#C6922B] text-[#17130F] shadow-lg transition-transform hover:scale-105 max-[820px]:!bottom-5 max-[820px]:!right-5 max-[820px]:!h-12 max-[820px]:!w-12"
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

      {/* Sticky Stage (#stage) */}
      <div
        id="stage"
        ref={stageRef}
        className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#110E09]"
      >
        {/* Layer 1: Line-up Plate */}
        <img
          id="plate"
          ref={plateRef}
          alt="Mera Mehfil Cafe signature pure-vegetarian burger lineup"
          crossOrigin="anonymous"
          className="pointer-events-none absolute select-none"
          style={{ opacity: 0, visibility: "hidden", zIndex: 1 }}
        />

        {/* Layer 2: Film Canvas */}
        <canvas
          id="cv"
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 block"
          style={{ zIndex: 2 }}
        />

        {/* Layer 3a: Section 1 UI (#u1) */}
        <div
          id="u1"
          ref={ui1Ref}
          className="ui pointer-events-none absolute inset-0"
          style={{ zIndex: 3 }}
        >
          {/* Left block (#s1a) */}
          <div
            id="s1a"
            ref={s1aRef}
            className="absolute max-[820px]:!left-5 max-[820px]:!right-5 max-[820px]:!top-[88px]"
            style={{
              left: "calc(50% + (74 - 720) * var(--u))",
              top: "calc(50% + (218 - 405) * var(--u))",
            }}
          >
            <p
              className="reveal eb opacity-0 max-[820px]:!text-[11px]"
              style={{
                color: "#C6922B",
                fontSize: "calc(13 * var(--u))",
                fontWeight: 600,
                letterSpacing: "0.22em",
                marginBottom: "calc(14 * var(--u))",
              }}
            >
              BASANTI NAGAR • ROURKELA
            </p>
            <h1
              className="reveal story-h uppercase text-[#FAF6F0] opacity-0 max-[820px]:!text-[clamp(28px,8vw,40px)]"
              style={{
                fontFamily: fontCastoro,
                fontSize: "calc(52.5 * var(--u))",
                lineHeight: 1.067,
                letterSpacing: "0.02em",
                color: "#FAF6F0",
              }}
            >
              PURE VEG,
              <br />
              STACKED ONE
              <br />
              LAYER AT A TIME.
            </h1>
            <Link
              href="/menu"
              className="reveal pointer-events-auto inline-flex items-center justify-center rounded-full border-[1.5px] border-[#C6922B] text-[#C6922B] opacity-0 transition-colors hover:bg-[#C6922B] hover:text-[#17130F] max-[820px]:!mt-4 max-[820px]:!h-[38px] max-[820px]:!px-5 max-[820px]:!text-[12px]"
              style={{
                marginTop: "calc(22 * var(--u))",
                height: "calc(46 * var(--u))",
                padding: "0 calc(26 * var(--u))",
                fontSize: "calc(13 * var(--u))",
                fontWeight: 600,
                letterSpacing: "0.14em",
              }}
            >
              EXPLORE MENU →
            </Link>
          </div>

          {/* Right block (#s1b) */}
          <div
            id="s1b"
            ref={s1bRef}
            className="absolute max-[820px]:!bottom-20 max-[820px]:!left-5 max-[820px]:!right-5 max-[820px]:!top-auto"
            style={{
              left: "calc(50% + (988 - 720) * var(--u))",
              top: "calc(50% + (255 - 405) * var(--u))",
            }}
          >
            <h2
              className="reveal story-h uppercase text-[#FAF6F0] opacity-0 max-[820px]:!text-[clamp(24px,6.8vw,34px)]"
              style={{
                fontFamily: fontCastoro,
                fontSize: "calc(52.5 * var(--u))",
                lineHeight: 1.08,
                letterSpacing: "0.088em",
                color: "#FAF6F0",
              }}
            >
              CRAFTED
              <br />
              TO ORDER.
            </h2>
            <p
              className="reveal p opacity-0 max-[820px]:!mt-3 max-[820px]:!w-auto max-[820px]:!text-[14px]"
              style={{
                marginTop: "calc(20 * var(--u))",
                width: "calc(380 * var(--u))",
                fontSize: "calc(19 * var(--u))",
                lineHeight: 1.48,
                color: "rgba(250, 246, 240, 0.86)",
              }}
            >
              100% pure-vegetarian plates,
              <br />
              thoughtfully layered and
              <br />
              served warm opposite
              <br />
              UCO Bank, CL-1.
            </p>
          </div>
        </div>

        {/* Layer 3b: Section 2 UI (#u2) */}
        <div
          id="u2"
          ref={ui2Ref}
          className="ui pointer-events-none absolute inset-0"
          style={{ zIndex: 3, opacity: 0, visibility: "hidden" }}
        >
          {/* Section 2 Title (#s2t) */}
          <div
            id="s2t"
            ref={s2tRef}
            className="absolute left-1/2 text-center max-[820px]:!top-[76px] max-[820px]:w-[92vw]"
            style={{
              top: "calc(50% + (58 - 405) * var(--u))",
              transform: "translate3d(-50%, 0, 0)",
              opacity: 0,
              visibility: "hidden",
            }}
          >
            <p
              className="max-[820px]:!text-[10.5px]"
              style={{
                color: "#C6922B",
                fontSize: "calc(13 * var(--u))",
                fontWeight: 600,
                letterSpacing: "0.22em",
                marginBottom: "calc(8 * var(--u))",
              }}
            >
              SECTION 2 — THE BUILD
            </p>
            <h2
              className="story-h whitespace-nowrap uppercase text-[#FAF6F0] max-[820px]:!whitespace-normal max-[820px]:!text-[clamp(24px,6.4vw,32px)]"
              style={{
                fontFamily: fontCastoro,
                fontSize: "calc(55 * var(--u))",
                letterSpacing: "0.04em",
                lineHeight: 1.05,
                color: "#FAF6F0",
              }}
            >
              FLAVOUR IN EVERY LAYER.
            </h2>
          </div>

          {/* Layer Callout Labels with leader lines */}
          {LAYER_LABELS.map((lbl, i) => (
            <div
              key={lbl.text}
              ref={(el) => {
                labelRefs.current[i] = el;
              }}
              className="absolute flex items-center whitespace-nowrap"
              style={{ opacity: 0, visibility: "hidden" }}
            >
              <span
                ref={(el) => {
                  labelLineRefs.current[i] = el;
                }}
                className="block h-[1.5px] origin-left bg-[#FAF6F0]"
                style={{ width: 0 }}
              />
              <span
                className="text-[#FAF6F0] max-[820px]:!ml-[7px] max-[820px]:!text-[10.5px]"
                style={{
                  marginLeft: "calc(12 * var(--u))",
                  fontSize: "calc(18.5 * var(--u))",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                }}
              >
                {lbl.text}
              </span>
            </div>
          ))}

          {/* Left / Right chevron arrows */}
          <button
            ref={arrowPrevRef}
            type="button"
            aria-label="Previous build step"
            onClick={() => scrollToSRef.current(0.3)}
            className="pointer-events-auto absolute text-[#FAF6F0] transition-colors hover:text-[#C6922B] cursor-pointer max-[820px]:!left-3"
            style={{
              left: "calc(28 * var(--u))",
              top: "calc(50% + 47 * var(--u))",
              transform: "translateY(-50%)",
              width: "calc(20 * var(--u))",
              height: "calc(40 * var(--u))",
              minWidth: "24px",
              minHeight: "40px",
              opacity: 0,
              visibility: "hidden",
            }}
          >
            <svg viewBox="0 0 20 40" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-full w-full">
              <path d="M15 4L5 20l10 16" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button
            ref={arrowNextRef}
            type="button"
            aria-label="Next build step"
            onClick={() => scrollToSRef.current(0.4)}
            className="pointer-events-auto absolute text-[#FAF6F0] transition-colors hover:text-[#C6922B] cursor-pointer max-[820px]:!right-3"
            style={{
              right: "calc(28 * var(--u))",
              top: "calc(50% + 47 * var(--u))",
              transform: "translateY(-50%)",
              width: "calc(20 * var(--u))",
              height: "calc(40 * var(--u))",
              minWidth: "24px",
              minHeight: "40px",
              opacity: 0,
              visibility: "hidden",
            }}
          >
            <svg viewBox="0 0 20 40" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-full w-full">
              <path d="M5 4l10 16L5 36" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Layer 3c: Section 3 UI (#u3) */}
        <div
          id="u3"
          ref={ui3Ref}
          className="ui pointer-events-none absolute inset-0"
          style={{ zIndex: 3, opacity: 0, visibility: "hidden" }}
        >
          {/* Copy block (#s3t) */}
          <div
            id="s3t"
            ref={s3tRef}
            className="absolute max-[820px]:!left-5 max-[820px]:!right-5 max-[820px]:!top-[84px]"
            style={{
              left: "calc(50% + (76 - 720) * var(--u))",
              top: "calc(50% + (84 - 405) * var(--u))",
              opacity: 0,
              visibility: "hidden",
            }}
          >
            <h2
              className="story-h uppercase text-[#FAF6F0] max-[820px]:!text-[clamp(26px,7.5vw,38px)]"
              style={{
                fontFamily: fontCastoro,
                fontSize: "calc(55 * var(--u))",
                letterSpacing: "0.045em",
                lineHeight: 1.06,
                color: "#FAF6F0",
              }}
            >
              A PLATE FOR
              <br />
              EVERY{" "}
              <span
                className="italic text-[#C6922B]"
                style={{ WebkitTextStroke: "0.45px #C6922B" }}
              >
                MEHFIL.
              </span>
            </h2>
            <p
              className="italic text-[#FAF6F0]/90 max-[820px]:!mt-1.5 max-[820px]:!text-[20px]"
              style={{
                fontFamily: fontCastoro,
                fontSize: "calc(31 * var(--u))",
                marginTop: "calc(10 * var(--u))",
              }}
            >
              The house menu.
            </p>
            <Link
              href="/menu"
              className="pointer-events-auto inline-flex items-center justify-center rounded-full bg-[#C6922B] text-[#17130F] transition-colors hover:bg-[#D9A33A] max-[820px]:!mt-4 max-[820px]:!h-[42px] max-[820px]:!px-6 max-[820px]:!text-[12px]"
              style={{
                marginTop: "calc(22 * var(--u))",
                height: "calc(55 * var(--u))",
                padding: "0 calc(34 * var(--u))",
                fontSize: "calc(14 * var(--u))",
                fontWeight: 600,
                letterSpacing: "0.14em",
              }}
            >
              SEE THE MENU →
            </Link>
          </div>

          {/* 6 Line-up Tags positioned over plate fractions */}
          {LINEUP_TAGS.map((tag, i) => (
            <div
              key={tag.text}
              ref={(el) => {
                tagRefs.current[i] = el;
              }}
              className="absolute flex flex-col items-center whitespace-nowrap"
              style={{ opacity: 0, visibility: "hidden" }}
            >
              <span
                className="text-[#FAF6F0] max-[820px]:!text-[9.5px]"
                style={{
                  fontSize: "calc(17 * var(--u))",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                  marginBottom: "calc(6 * var(--u))",
                }}
              >
                {tag.text}
              </span>
              <span
                className="block w-[1.5px] bg-[#FAF6F0] max-[820px]:!h-3"
                style={{ height: "calc(20 * var(--u))" }}
              />
            </div>
          ))}
        </div>

        {/* Layer 4: Slider Dashes (#dash) */}
        <div
          id="dash"
          ref={dashRef}
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 flex items-center max-[820px]:!bottom-7 max-[820px]:!top-auto"
          style={{
            zIndex: 4,
            top: "calc(50% + (793 - 405) * var(--u))",
            gap: "calc(16 * var(--u))",
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              ref={(el) => {
                dashItemRefs.current[i] = el;
              }}
              className="block h-[2.5px] transition-colors duration-200 max-[820px]:!w-8"
              style={{
                width: "calc(44 * var(--u))",
                backgroundColor:
                  i === 0 ? "#C6922B" : "rgba(250, 246, 240, 0.45)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Navigation Drawer (opened by Hamburger) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
          />
          <aside className="relative z-10 flex h-full w-[min(320px,86vw)] flex-col justify-between border-r border-[#C6922B]/30 bg-[#17130F] p-6 text-[#FAF6F0]">
            <div>
              <div className="flex items-center justify-between border-b border-[#FAF6F0]/15 pb-4">
                <span style={{ fontFamily: fontCastoro }} className="text-xl">
                  MERA MEHFIL
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-10 w-10 items-center justify-center text-[#FAF6F0]/80 hover:text-[#C6922B]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="mt-6 flex flex-col gap-1 text-sm font-semibold uppercase tracking-[0.16em]">
                {[
                  { href: "/", label: "Story" },
                  { href: "/menu", label: "Menu" },
                  { href: "/events", label: "Events & Bookings" },
                  { href: "/about", label: "About & Reviews" },
                  { href: "/contact", label: "Contact" },
                  { href: "/login", label: "Sign In" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[44px] items-center border-b border-[#FAF6F0]/10 text-[#FAF6F0]/90 transition-colors hover:text-[#C6922B]"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="space-y-2 text-xs text-[#FAF6F0]/70">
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

      {/* Compact Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-24">
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
            className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-lg border border-[#C6922B]/35 bg-[#17130F] p-5 text-[#FAF6F0]">
            <div className="flex items-center gap-3 border-b border-[#FAF6F0]/20 pb-3">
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
                className="text-[#FAF6F0]/70 hover:text-[#C6922B]"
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
                      <p
                        style={{ fontFamily: fontCastoro }}
                        className="truncate text-base"
                      >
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
    </div>
  );
}
