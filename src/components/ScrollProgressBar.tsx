"use client";

import { useEffect, useState } from "react";

export default function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[1001] h-[2px] bg-transparent"
    >
      <div
        className="h-full origin-left"
        style={{
          width: "100%",
          transform: `scaleX(${progress / 100})`,
          background: "linear-gradient(90deg, #38bdf8 0%, #bae6fd 65%, #e8724a 100%)",
          boxShadow: "0 0 10px rgba(56, 189, 248, 0.65)",
          opacity: progress > 0.2 ? 1 : 0,
          transition: "opacity 200ms ease",
        }}
      />
    </div>
  );
}
