"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ScrollAnimation.module.css";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 46;
const SCROLL_HEIGHT = 4800;

function preloadImages(total) {
  return Array.from({ length: total }, (_, i) => {
    const img = new window.Image();
    img.decoding = "async";
    img.src = `/ezgif-1-jpg/ezgif-frame-${String(i + 1).padStart(3, "0")}.jpg`;
    return img;
  });
}

function clamp(v, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v));
}

function beatOpacity(p, fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd) {
  if (p < fadeInStart || p > fadeOutEnd) return 0;
  if (p < fadeInEnd) return clamp((p - fadeInStart) / (fadeInEnd - fadeInStart));
  if (p > fadeOutStart) return clamp((fadeOutEnd - p) / (fadeOutEnd - fadeOutStart));
  return 1;
}

export default function ScrollAnimation() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const frameRef = useRef(0);
  const imagesRef = useRef([]);

  const beat0Ref = useRef(null);
  const beat1Ref = useRef(null);
  const beat2Ref = useRef(null);
  const progressFillRef = useRef(null);
  const frameLabelRef = useRef(null);
  const cueRef = useRef(null);

  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [loadPct, setLoadPct] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(frameRef.current);
    }

    function drawFrame(index) {
      const img = imagesRef.current[index];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const offsetX = (w - drawW) / 2;
      const offsetY = (h - drawH) / 2;

      ctx.clearRect(0, 0, w, h);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    }

    function applyStoryProgress(p) {
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleY(${p})`;
      }
      if (cueRef.current) {
        cueRef.current.style.opacity = String(clamp(1 - p / 0.12));
      }

      if (beat0Ref.current) {
        const o0 = beatOpacity(p, -0.01, 0.0, 0.2, 0.3);
        beat0Ref.current.style.opacity = String(o0);
        beat0Ref.current.style.transform = `translate3d(0, ${(1 - o0) * -22}px, 0)`;
      }
      if (beat1Ref.current) {
        const o1 = beatOpacity(p, 0.32, 0.4, 0.58, 0.66);
        beat1Ref.current.style.opacity = String(o1);
        beat1Ref.current.style.transform = `translate3d(0, ${(1 - o1) * 20}px, 0)`;
      }
      if (beat2Ref.current) {
        const o2 = beatOpacity(p, 0.69, 0.77, 0.93, 1.01);
        beat2Ref.current.style.opacity = String(o2);
        beat2Ref.current.style.transform = `translate3d(0, ${(1 - o2) * 20}px, 0)`;
      }
    }

    // Preload frames with resilient error fallback & immediate first-frame paint
    let settled = 0;
    let firstPainted = false;
    imagesRef.current = preloadImages(TOTAL_FRAMES);

    const markSettled = (idx, ok) => {
      settled += 1;
      setLoadPct(Math.round((settled / TOTAL_FRAMES) * 100));
      if (ok && idx === 0 && !firstPainted) {
        firstPainted = true;
        drawFrame(0);
        setFirstFrameReady(true);
      } else if (ok && idx === frameRef.current) {
        drawFrame(idx);
      }
      if (settled === TOTAL_FRAMES && !firstPainted) {
        setFirstFrameReady(true);
      }
    };

    imagesRef.current.forEach((img, idx) => {
      if (img.complete) {
        markSettled(idx, img.naturalWidth > 0);
      } else {
        img.onload = () => markSettled(idx, true);
        img.onerror = () => markSettled(idx, false);
      }
    });

    resizeCanvas();
    applyStoryProgress(0);

    const gsapCtx = gsap.context(() => {
      const state = { frame: 0 };

      gsap.to(state, {
        frame: TOTAL_FRAMES - 1,
        snap: "frame",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${SCROLL_HEIGHT}`,
          scrub: 0.45,
          pin: true,
          onUpdate(self) {
            applyStoryProgress(self.progress);
          },
        },
        onUpdate() {
          const idx = Math.round(state.frame);
          if (idx !== frameRef.current) {
            frameRef.current = idx;
            drawFrame(idx);
            if (frameLabelRef.current) {
              frameLabelRef.current.textContent = `${String(idx + 1).padStart(
                2,
                "0"
              )} / ${TOTAL_FRAMES}`;
            }
          }
        },
      });

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, containerRef);

    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      gsapCtx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className={styles.container}>
      {/* Loader overlay — fades immediately once frame 0 paints */}
      <div
        className={`${styles.loader} ${firstFrameReady ? styles.loaderHidden : ""}`}
        aria-hidden={firstFrameReady}
      >
        <div className={styles.loaderInner}>
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.26em] text-sky-300">
            Initializing Sequence
          </span>
          <div className={styles.loaderTrack}>
            <div
              className={styles.loaderFill}
              style={{ width: `${Math.max(loadPct, 8)}%` }}
            />
          </div>
          <span className="font-mono text-[0.68rem] tabular-nums text-slate-400">
            {loadPct}%
          </span>
        </div>
      </div>

      {/* High-DPI Frame Sequence Canvas */}
      <canvas ref={canvasRef} className={styles.canvas} />

      {/* Atmospheric scrims */}
      <div className={styles.scrimTop} />
      <div className={styles.scrimSide} />
      <div className={styles.scrimBottom} />

      {/* Story overlays synced to scroll progress */}
      <div className="pointer-events-none absolute inset-0 z-10 mx-auto flex max-w-[1440px] flex-col justify-end px-6 pb-16 md:px-10 md:pb-20">
        {/* Beat 0 — Opening Hero Title */}
        <div
          ref={beat0Ref}
          className="max-w-3xl will-change-[transform,opacity]"
        >
          <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#040911]/45 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-slate-100">
              Global AIS Feed · Live
            </span>
          </div>

          <h1
            className="font-display font-semibold leading-[0.98] tracking-[-0.03em] text-white"
            style={{
              fontSize: "clamp(2.75rem, 6.4vw, 5.75rem)",
              textShadow: "0 8px 32px rgba(4, 9, 17, 0.45)",
            }}
          >
            Maritime Intelligence,
            <br />
            <span className="text-sky-200">In Motion.</span>
          </h1>

          <p className="mt-5 max-w-xl text-[0.98rem] leading-7 text-slate-200/90 md:text-[1.06rem]">
            Real-time tracking, route telemetry, and cargo visibility across
            50,000+ commercial vessels navigating the world&apos;s ocean lanes.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-6 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-slate-300/85">
            <span>35.4437° N · 139.6380° E</span>
            <span className="hidden h-3 w-px bg-white/25 sm:inline-block" />
            <span>50,241 Active Vessels</span>
            <span className="hidden h-3 w-px bg-white/25 sm:inline-block" />
            <span>832 Connected Ports</span>
          </div>
        </div>

        {/* Beat 1 — Mid-scroll Narrative */}
        <div
          ref={beat1Ref}
          className="absolute bottom-16 left-6 max-w-xl opacity-0 will-change-[transform,opacity] md:bottom-24 md:left-10"
        >
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-sky-300">
            01 / Global Scale
          </span>
          <h2
            className="mt-3 font-display font-semibold leading-[1.04] tracking-[-0.025em] text-white"
            style={{ fontSize: "clamp(2rem, 4.4vw, 3.75rem)" }}
          >
            90% of world trade crosses the open sea.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-200/85 md:text-base">
            From deep-water terminals to coastal corridors, every vessel
            broadcasts heading, draft, and cargo telemetry continuously.
          </p>
        </div>

        {/* Beat 2 — Close-up Transition Narrative */}
        <div
          ref={beat2Ref}
          className="absolute bottom-16 left-6 max-w-xl opacity-0 will-change-[transform,opacity] md:bottom-24 md:left-10"
        >
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-sky-300">
            02 / Command Precision
          </span>
          <h2
            className="mt-3 font-display font-semibold leading-[1.04] tracking-[-0.025em] text-white"
            style={{ fontSize: "clamp(2rem, 4.4vw, 3.75rem)" }}
          >
            Every knot, heading, and arrival window.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-200/85 md:text-base">
            Continue scrolling to inspect live fleet operations, major ocean
            trade corridors, and interactive vessel telemetry.
          </p>
        </div>
      </div>

      {/* Right-edge scroll sequence telemetry rail */}
      <div className="pointer-events-none absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-3 md:right-10 md:flex">
        <span
          ref={frameLabelRef}
          className="font-mono text-[0.64rem] tabular-nums tracking-[0.14em] text-slate-200/80"
        >
          01 / {TOTAL_FRAMES}
        </span>
        <div className="relative h-28 w-[2px] overflow-hidden rounded-full bg-white/20">
          <div
            ref={progressFillRef}
            className="h-full w-full origin-top rounded-full bg-sky-300"
            style={{ transform: "scaleY(0)" }}
          />
        </div>
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-slate-300/70 [writing-mode:vertical-rl]">
          Sequence
        </span>
      </div>

      {/* Subtle bottom-right scroll cue */}
      <div
        ref={cueRef}
        className="pointer-events-none absolute bottom-10 right-6 z-10 flex items-center gap-2.5 md:right-10"
      >
        <span className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-slate-200/85">
          Scroll to explore
        </span>
        <svg
          className={`${styles.scrollCueArrow} text-sky-300`}
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 5v14" />
          <path d="m19 12-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
