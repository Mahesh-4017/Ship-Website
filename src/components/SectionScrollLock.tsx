"use client";

/**
 * SectionScrollLock
 *
 * Problem: After a GSAP-pinned canvas section ends, scroll momentum causes
 *          the browser to fly past the next section entirely.
 *
 * Solution: Intercept wheel events outside the pinned canvas zones.
 *           - One wheel gesture = one section jump (debounced).
 *           - During the jump a lock prevents additional skips.
 *           - Inside any pinned canvas we step back and let GSAP control it.
 */

import { useEffect, useRef } from "react";

// Must match the ids used in page.jsx / section components
const SECTION_IDS = [
  "overview",         // ← pinned canvas hero (GSAP handles scrolling here)
  "operations",
  "fleet",            // ← pinned canvas (GSAP handles scrolling here)
  "routes",
  "vessel-showcase",
  "live-map",
  "safety",
  "faq",
];

// Canvas section ids — while pinned, we let GSAP drive scroll completely
const CANVAS_SECTIONS = new Set(["overview", "fleet"]);

// How long (ms) to lock after a programmatic scroll so one gesture ≠ N jumps
const LOCK_DURATION = 950;

// Minimum accumulated deltaY before we fire a section jump
const DELTA_THRESHOLD = 40;

export default function SectionScrollLock() {
  const locked   = useRef(false);
  const accDelta = useRef(0);
  const resetRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    /* ── helpers ── */

    function getSectionTops(): number[] {
      return SECTION_IDS.map(id => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : -1;
      });
    }

    function currentSectionIdx(): number {
      const tops  = getSectionTops();
      const scrollY = window.scrollY + 100; // 100px look-ahead for navbar
      let idx = 0;
      for (let i = 0; i < tops.length; i++) {
        if (tops[i] >= 0 && scrollY >= tops[i]) idx = i;
      }
      return idx;
    }

    function scrollToIdx(idx: number) {
      const tops = getSectionTops();
      if (idx < 0 || idx >= tops.length || tops[idx] < 0) return;

      locked.current = true;

      // Offset by navbar height (80px) so content isn't hidden under nav
      const target = Math.max(0, tops[idx] - 80);
      window.scrollTo({ top: target, behavior: "smooth" });

      setTimeout(() => {
        locked.current = false;
      }, LOCK_DURATION);
    }

    /* ── is the current position inside a pinned canvas? ── */
    function insidePinnedCanvas(): boolean {
      for (const id of CANVAS_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        // A pinned section's top stays near 0 while its bottom
        // extends far below the viewport — that's the GSAP pin spacer.
        if (rect.top <= 5 && rect.bottom > window.innerHeight + 200) {
          return true;
        }
      }
      return false;
    }

    /* ── wheel handler ── */
    function onWheel(e: WheelEvent) {
      // Let GSAP + Lenis fully control pinned canvas zones
      if (insidePinnedCanvas()) {
        accDelta.current = 0;
        return;
      }

      // Lock is active — eat the event so we don't overshoot
      if (locked.current) {
        e.preventDefault();
        return;
      }

      // Accumulate delta; reset accumulator after 200 ms of inactivity
      accDelta.current += e.deltaY;
      if (resetRef.current) clearTimeout(resetRef.current);
      resetRef.current = setTimeout(() => {
        accDelta.current = 0;
      }, 200);

      // Only jump when accumulated intent is strong enough
      if (Math.abs(accDelta.current) < DELTA_THRESHOLD) return;

      const direction = accDelta.current > 0 ? 1 : -1;
      accDelta.current = 0; // reset so next gesture starts fresh

      const cur  = currentSectionIdx();
      const next = cur + direction;

      if (next >= 0 && next < SECTION_IDS.length) {
        e.preventDefault();
        scrollToIdx(next);
      }
    }

    window.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", onWheel);
      if (resetRef.current) clearTimeout(resetRef.current);
    };
  }, []);

  return null;
}
