"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ScrollAnimation.module.css";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 46;
const SCROLL_HEIGHT = 5000; // total scrollable height in px — increase for slower scroll

// Preload all images for smooth playback
function preloadImages(total) {
  return Array.from({ length: total }, (_, i) => {
    const img = new window.Image();
    img.src = `/ezgif-1-jpg/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`;
    return img;
  });
}

export default function ScrollAnimation() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const frameRef = useRef({ current: 0 });
  const imagesRef = useRef([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Set canvas size to window
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Draw a specific frame on canvas
    function drawFrame(index) {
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
      // If already cached
      if (img.complete) {
        loadedCount++;
        if (loadedCount === TOTAL_FRAMES) {
          setLoaded(true);
          drawFrame(0);
        }
      }
    });

    // Wrap in gsap.context() so cleanup ONLY kills this component's trigger,
    // not the ThirdSection / FourthSection triggers.
    const gsapCtx = gsap.context(() => {
      const obj = { frame: 0 }; // must be inside the context so it's in scope

      gsap.to(obj, {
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

      // Recalculate pin spacings after dynamic load
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, containerRef); // scoped to this component only

    // Handle window resize
    function handleResize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(frameRef.current.current);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      gsapCtx.revert(); // only kills THIS component's triggers — not ThirdSection/FourthSection
    };
  }, []);

  return (
    <div ref={containerRef} className={styles.container}>
      {/* Loading overlay */}
      {!loaded && (
        <div className={styles.loader}>
          <div className={styles.loaderInner}>
            <div className={styles.loaderBar} />
            <p>Loading...</p>
          </div>
        </div>
      )}

      {/* Canvas renders frames */}
      <canvas ref={canvasRef} className={styles.canvas} />

      {/* Optional text overlay */}
      <div className={styles.overlay}>
        <p className={styles.subtitle}>Scroll to explore</p>
      </div>
    </div>
  );
}
