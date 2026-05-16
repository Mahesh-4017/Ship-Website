"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 90,    suffix: "%",  label: "World trade by sea",      icon: "🌊", color: "#0ea5e9" },
  { value: 11,    suffix: "B+", label: "Tons of cargo per year",   icon: "📦", color: "#06b6d4" },
  { value: 50000, suffix: "+",  label: "Active vessels globally",  icon: "🚢", color: "#0284c7" },
  { value: 800,   suffix: "+",  label: "Major ports worldwide",    icon: "⚓", color: "#0369a1" },
  { value: 1200,  suffix: "+",  label: "Shipping routes tracked",  icon: "🗺️", color: "#22d3ee" },
  { value: 24,    suffix: "/7", label: "Real-time monitoring",     icon: "📡", color: "#38bdf8" },
];

const bars = [
  { label: "Container Ships", value: 82, color: "#0ea5e9" },
  { label: "Bulk Carriers",   value: 68, color: "#06b6d4" },
  { label: "Oil Tankers",     value: 54, color: "#0284c7" },
  { label: "Gas Carriers",    value: 41, color: "#0369a1" },
  { label: "Ro-Ro Vessels",   value: 29, color: "#22d3ee" },
];

function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = 16;
  const increment = target / (duration / step);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      el.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start).toLocaleString();
    }
  }, step);
}

export default function StatsDashboard() {
  const sectionRef  = useRef(null);
  const counterRefs = useRef([]);
  const barRefs     = useRef([]);
  const cardRefs    = useRef([]);
  const [counted, setCounted] = useState(false);

  useEffect(() => {
    const gsapCtx = gsap.context(() => {
      // Card entrance
      gsap.fromTo(
        cardRefs.current,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out",
          scrollTrigger: {
            trigger: cardRefs.current[0],
            start: "top 85%",
            toggleActions: "play none none reverse",
            onEnter: () => {
              if (!counted) {
                setCounted(true);
                counterRefs.current.forEach((el, i) => {
                  if (el) animateCounter(el, stats[i].value);
                });
              }
            },
          },
        }
      );

      // Bar animations
      barRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { width: "0%" },
          {
            width: `${bars[i].value}%`,
            duration: 1.2,
            ease: "power2.out",
            delay: i * 0.1,
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => gsapCtx.revert();
  }, []);

  return (
    <section
      id="safety"
      ref={sectionRef}
      className="relative overflow-hidden px-[7vw] py-28"
      style={{ background: "linear-gradient(180deg,#020c1a 0%,#020814 100%)" }}
    >
      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(rgba(14,165,233,0.2) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      {/* Heading */}
      <div className="relative z-10 mb-16 text-center">
        <span
          className="mb-4 inline-block rounded-full px-4 py-1 text-[0.68rem] font-bold uppercase tracking-[0.3em]"
          style={{
            background: "rgba(14,165,233,0.1)",
            border: "1px solid rgba(14,165,233,0.25)",
            color: "#38bdf8",
          }}
        >
          Live Intelligence
        </span>
        <h2
          className="font-black tracking-tight text-white"
          style={{ fontSize: "clamp(2rem,4vw,3.5rem)" }}
        >
          The Numbers Behind{" "}
          <span
            style={{
              backgroundImage: "linear-gradient(90deg,#38bdf8,#fff,#67e8f9)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            The Ocean
          </span>
        </h2>
      </div>

      {/* Stat Cards */}
      <div className="relative z-10 mb-16 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {stats.map((s, i) => (
          <div
            key={i}
            ref={el => { cardRefs.current[i] = el; }}
            className="rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-2"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(12px)",
            }}
          >
            <div className="mb-3 text-2xl">{s.icon}</div>
            <div className="flex items-end justify-center gap-0.5 mb-1">
              <span
                ref={el => { counterRefs.current[i] = el; }}
                className="font-black leading-none"
                style={{
                  fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)",
                  backgroundImage: `linear-gradient(135deg,${s.color},#fff)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                0
              </span>
              <span
                className="mb-0.5 font-black text-cyan-300"
                style={{ fontSize: "1rem" }}
              >
                {s.suffix}
              </span>
            </div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-white/35">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <div
        className="relative z-10 mx-auto max-w-2xl rounded-3xl p-8"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <h3 className="mb-8 text-lg font-extrabold text-white">Fleet Composition by Type</h3>
        <div className="space-y-5">
          {bars.map((bar, i) => (
            <div key={i}>
              <div className="mb-2 flex justify-between text-[0.8rem]">
                <span className="font-semibold text-white/70">{bar.label}</span>
                <span className="font-bold" style={{ color: bar.color }}>{bar.value}%</span>
              </div>
              <div
                className="h-2.5 overflow-hidden rounded-full"
                style={{ background: "rgba(255,255,255,0.06)" }}
              >
                <div
                  ref={el => { barRefs.current[i] = el; }}
                  className="h-full rounded-full"
                  style={{
                    width: "0%",
                    background: `linear-gradient(90deg, ${bar.color}, #fff)`,
                    boxShadow: `0 0 8px ${bar.color}88`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
