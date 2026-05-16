"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Ensure GSAP registers ScrollTrigger safely on the client
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// 18 images in the ezgif-2-jpg folder
const TOTAL_FRAMES = 18;
// Adjusted scroll height since there are fewer frames (18 instead of 46)
const SCROLL_HEIGHT = 3000; 

function preloadImages(total: number) {
  return Array.from({ length: total }, (_, i) => {
    const img = new window.Image();
    img.src = `/ezgif-2-jpg/ezgif-frame-${String(i + 1).padStart(3, "0")}.jpg`;
    return img;
  });
}

export default function ThirdSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef({ current: 0 });
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size to window
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Draw a specific frame on canvas
    function drawFrame(index: number) {
      if (!canvas || !ctx) return;
      
      const img = imagesRef.current[index];
      if (!img || !img.complete) return;

      const canvasW = canvas.width;
      const canvasH = canvas.height;
      const imgW = img.naturalWidth;
      const imgH = img.naturalHeight;

      // Cover fit — like object-fit: cover
      const scale = Math.max(canvasW / imgW, canvasH / imgH);
      const drawW = imgW * scale;
      const drawH = imgH * scale;
      const offsetX = (canvasW - drawW) / 2;
      const offsetY = (canvasH - drawH) / 2;

      ctx.clearRect(0, 0, canvasW, canvasH);
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    }

    // Preload all images
    let loadedCount = 0;
    imagesRef.current = preloadImages(TOTAL_FRAMES);

    imagesRef.current.forEach((img) => {
      img.onload = () => {
        loadedCount++;
        if (loadedCount === TOTAL_FRAMES) {
          setLoaded(true);
          drawFrame(0); // draw first frame immediately
        }
      };
      
      // If already cached in browser
      if (img.complete) {
        loadedCount++;
        if (loadedCount === TOTAL_FRAMES) {
          setLoaded(true);
          drawFrame(0);
        }
      }
    });

    // GSAP scroll — map scroll progress to frame index
    const obj = { frame: 0 };

    const scrollTween = gsap.to(obj, {
      frame: TOTAL_FRAMES - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: `+=${SCROLL_HEIGHT}`,
        scrub: 0.5,
        pin: true,
      },
      onUpdate() {
        const frameIndex = Math.round(obj.frame);
        if (frameIndex !== frameRef.current.current) {
          frameRef.current.current = frameIndex;
          drawFrame(frameIndex);
        }
      },
    });

    // Refresh ScrollTrigger to recalculate pin spacings
    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    // Handle window resize
    function handleResize() {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        drawFrame(frameRef.current.current);
      }
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      
      // Cleanup specifically this component's triggers
      scrollTween.kill();
      if (scrollTween.scrollTrigger) {
        scrollTween.scrollTrigger.kill();
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-screen w-full overflow-hidden bg-black">
      {/* Loading overlay */}
      {!loaded && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black">
          <div className="flex flex-col items-center gap-4 text-[0.9rem] tracking-[0.1em] text-white">
            <div className="relative h-[2px] w-[200px] overflow-hidden rounded-[2px] bg-white/20">
              <div className="absolute -left-1/2 h-full w-1/2 animate-[slide_1s_infinite_ease-in-out] bg-white" />
            </div>
            <p>Loading frames...</p>
          </div>
        </div>
      )}

      {/* Canvas renders frames */}
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Optional text overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-end pb-[60px]">
        <p className="animate-[bounce_1.5s_infinite] text-[1rem] uppercase tracking-[0.2em] text-white/70">
          Keep scrolling
        </p>
      </div>

      {/* Styles for inline animations */}
      <style>{`
        @keyframes slide {
          0% { left: -50%; }
          100% { left: 150%; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </div>
  );
}