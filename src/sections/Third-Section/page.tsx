"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TOTAL_FRAMES = 18;
const SCROLL_HEIGHT = 2800;

function preloadImages(total: number) {
  return Array.from({ length: total }, (_, i) => {
    const img = new window.Image();
    img.decoding = "async";
    img.src = `/ezgif-2-jpg/ezgif-frame-${String(i + 1).padStart(3, "0")}.jpg`;
    return img;
  });
}

function clamp(v: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v));
}

function beatOpacity(
  p: number,
  fadeInStart: number,
  fadeInEnd: number,
  fadeOutStart: number,
  fadeOutEnd: number
) {
  if (p < fadeInStart || p > fadeOutEnd) return 0;
  if (p < fadeInEnd) return clamp((p - fadeInStart) / (fadeInEnd - fadeInStart));
  if (p > fadeOutStart) return clamp((fadeOutEnd - p) / (fadeOutEnd - fadeOutStart));
  return 1;
}

export default function ThirdSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  const beat0Ref = useRef<HTMLDivElement>(null);
  const beat1Ref = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const frameLabelRef = useRef<HTMLSpanElement>(null);

  const [firstFrameReady, setFirstFrameReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function drawFrame(index: number) {
      if (!canvas || !ctx) return;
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

    function resizeCanvas() {
      if (!canvas || !ctx) return;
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

    function applyProgress(p: number) {
      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${p})`;
      }
      if (beat0Ref.current) {
        const o0 = beatOpacity(p, -0.01, 0.0, 0.34, 0.45);
        beat0Ref.current.style.opacity = String(o0);
        beat0Ref.current.style.transform = `translate3d(0, ${(1 - o0) * -18}px, 0)`;
      }
      if (beat1Ref.current) {
        const o1 = beatOpacity(p, 0.48, 0.58, 0.9, 1.01);
        beat1Ref.current.style.opacity = String(o1);
        beat1Ref.current.style.transform = `translate3d(0, ${(1 - o1) * 18}px, 0)`;
      }
    }

    let settled = 0;
    let firstPainted = false;
    imagesRef.current = preloadImages(TOTAL_FRAMES);

    const markSettled = (idx: number, ok: boolean) => {
      settled += 1;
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
    applyProgress(0);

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
            applyProgress(self.progress);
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
    <div ref={containerRef} className="relative h-screen w-full overflow-hidden bg-[#040911]">
      {/* Loading overlay */}
      <div
        aria-hidden={firstFrameReady}
        className={`absolute inset-0 z-20 flex items-center justify-center bg-[#040911] transition-opacity duration-400 ${
          firstFrameReady ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="relative h-[2px] w-48 overflow-hidden rounded-full bg-sky-200/15">
            <div
              className="h-full w-2/5 rounded-full bg-sky-300"
              style={{ animation: "loader-sweep 1.2s ease-in-out infinite" }}
            />
          </div>
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-slate-400">
            Loading Vessel Sequence
          </span>
        </div>
      </div>

      {/* Frame Canvas */}
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Top & bottom seamless transition scrims */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-44"
        style={{
          background:
            "linear-gradient(to bottom, #040911 0%, rgba(4,9,17,0.55) 45%, transparent 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[48%]"
        style={{
          background:
            "linear-gradient(to top, #040911 0%, rgba(4,9,17,0.72) 38%, transparent 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(95deg, rgba(4,9,17,0.55) 0%, rgba(4,9,17,0.16) 42%, transparent 72%)",
        }}
      />

      {/* Editorial story beats */}
      <div className="pointer-events-none absolute inset-0 z-10 mx-auto max-w-[1440px] px-6 md:px-10">
        <div
          ref={beat0Ref}
          className="absolute bottom-16 left-6 max-w-xl will-change-[transform,opacity] md:bottom-20 md:left-10"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-300/30 bg-[#040911]/55 px-3 py-1 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e8724a]" />
            <span className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-orange-200">
              Deep-Sea Passage · Bow View
            </span>
          </div>

          <h2
            className="font-display font-semibold leading-[1.02] tracking-[-0.025em] text-white"
            style={{ fontSize: "clamp(2.2rem, 4.8vw, 4.2rem)" }}
          >
            Built for Extreme
            <br />
            <span className="text-sky-200">Ocean Scale</span>
          </h2>

          <p className="mt-4 max-w-md text-sm leading-7 text-slate-200/85 md:text-base">
            Ultra-large container vessels engineered with hydrodynamic bulbous
            bows to minimize drag and sustain 24/7 trans-oceanic schedules.
          </p>
        </div>

        <div
          ref={beat1Ref}
          className="absolute bottom-16 left-6 max-w-2xl opacity-0 will-change-[transform,opacity] md:bottom-20 md:left-10"
        >
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-sky-300">
            Hull Telemetry Snapshot
          </span>
          <h2
            className="mt-2 font-display font-semibold leading-[1.04] tracking-[-0.025em] text-white"
            style={{ fontSize: "clamp(2rem, 4vw, 3.4rem)" }}
          >
            Precision hull balance under full container load.
          </h2>
          <div className="mt-6 flex flex-wrap gap-6 font-mono text-[0.72rem] uppercase tracking-[0.14em]">
            <div>
              <p className="text-slate-400">Draft</p>
              <p className="mt-1 text-base font-medium text-white">14.5 m</p>
            </div>
            <div className="h-9 w-px bg-white/15" />
            <div>
              <p className="text-slate-400">Speed</p>
              <p className="mt-1 text-base font-medium text-white">21.4 kn</p>
            </div>
            <div className="h-9 w-px bg-white/15" />
            <div>
              <p className="text-slate-400">Propulsion</p>
              <p className="mt-1 text-base font-medium text-white">Dual-Fuel Tier III</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right-edge rail */}
      <div className="pointer-events-none absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-3 md:right-10 md:flex">
        <span
          ref={frameLabelRef}
          className="font-mono text-[0.64rem] tabular-nums tracking-[0.14em] text-slate-200/80"
        >
          01 / {TOTAL_FRAMES}
        </span>
        <div className="relative h-24 w-[2px] overflow-hidden rounded-full bg-white/20">
          <div
            ref={railFillRef}
            className="h-full w-full origin-top rounded-full bg-[#e8724a]"
            style={{ transform: "scaleY(0)" }}
          />
        </div>
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-slate-300/70 [writing-mode:vertical-rl]">
          Fleet Pass
        </span>
      </div>
    </div>
  );
}
