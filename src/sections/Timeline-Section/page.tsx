"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    year: "1950s",
    title: "Age of Steam",
    desc: "Steam-powered cargo vessels dominated global trade. Manual navigation using sextants and paper charts.",
    icon: "🚂",
    color: "#0ea5e9",
  },
  {
    year: "1970s",
    title: "Containerization",
    desc: "The ISO container standard revolutionized shipping. One size fits all — stacked precisely by crane.",
    icon: "📦",
    color: "#0284c7",
  },
  {
    year: "1990s",
    title: "GPS Navigation",
    desc: "Global Positioning System transformed maritime routing. Real-time positioning accuracy within meters.",
    icon: "📡",
    color: "#0369a1",
  },
  {
    year: "2000s",
    title: "AIS Tracking",
    desc: "Automatic Identification System mandated globally. Every large vessel broadcasting live position data.",
    icon: "🗺️",
    color: "#06b6d4",
  },
  {
    year: "2010s",
    title: "Smart Shipping",
    desc: "Big data, predictive analytics, and IoT sensors integrated into vessel management systems.",
    icon: "🧠",
    color: "#0891b2",
  },
  {
    year: "Today",
    title: "Autonomous Era",
    desc: "AI-powered route optimization, drone inspections, and the first semi-autonomous vessels at sea.",
    icon: "🤖",
    color: "#22d3ee",
  },
];

export default function PinnedTimeline() {
  const sectionRef  = useRef(null);
  const itemsRef    = useRef([]);

  useEffect(() => {
    const gsapCtx = gsap.context(() => {
      itemsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { x: i % 2 === 0 ? -80 : 80, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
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
      ref={sectionRef}
      className="relative overflow-hidden px-[7vw] py-28"
      style={{ background: "linear-gradient(180deg, #020814 0%, #020c1a 100%)" }}
    >
      {/* Glow orb */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #0ea5e9 0%, transparent 70%)" }}
      />

      {/* Heading */}
      <div className="relative z-10 mb-20 text-center">
        <span
          className="mb-4 inline-block rounded-full px-4 py-1 text-[0.68rem] font-bold uppercase tracking-[0.3em]"
          style={{
            background: "rgba(14,165,233,0.1)",
            border: "1px solid rgba(14,165,233,0.25)",
            color: "#38bdf8",
          }}
        >
          Maritime History
        </span>
        <h2
          className="font-black tracking-tight text-white"
          style={{ fontSize: "clamp(2rem,4vw,3.5rem)" }}
        >
          How We Got{" "}
          <span
            style={{
              backgroundImage: "linear-gradient(90deg,#38bdf8,#fff,#67e8f9)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Here
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-[0.95rem] leading-8 text-white/45">
          Seven decades of innovation that transformed how the world moves goods
          across the ocean.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Center line */}
        <div
          className="absolute left-1/2 hidden h-full w-px -translate-x-1/2 md:block"
          style={{ background: "linear-gradient(180deg, transparent, #0ea5e9 20%, #0ea5e9 80%, transparent)" }}
        />

        <div className="flex flex-col gap-12">
          {steps.map((step, i) => (
            <div
              key={i}
              ref={el => { itemsRef.current[i] = el; }}
              className={`flex items-center gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
            >
              {/* Card */}
              <div
                className="flex-1 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-2xl">{step.icon}</span>
                  <span
                    className="text-xs font-black uppercase tracking-widest"
                    style={{ color: step.color }}
                  >
                    {step.year}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-extrabold text-white">{step.title}</h3>
                <p className="text-[0.86rem] leading-7 text-white/45">{step.desc}</p>
              </div>

              {/* Center dot */}
              <div
                className="relative z-10 hidden h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-white md:flex"
                style={{
                  background: `linear-gradient(135deg, ${step.color}, #0369a1)`,
                  boxShadow: `0 0 0 4px rgba(14,165,233,0.2), 0 0 20px ${step.color}55`,
                }}
              >
                <span className="text-base">{step.icon}</span>
              </div>

              {/* Spacer */}
              <div className="hidden flex-1 md:block" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
