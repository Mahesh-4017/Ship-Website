"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const vessels = [
  {
    name: "Container Ship",
    class: "Ultra Large Container Vessel",
    length: "400 m",
    capacity: "24,000 TEU",
    speed: "25 kn",
    crew: "22",
    icon: "🚢",
    color: "#0ea5e9",
    gradient: "from-[#0ea5e9] to-[#2563eb]",
    desc: "The workhorses of global trade. These giants stack thousands of standardized containers across every major ocean route.",
    tags: ["Cargo", "Container", "Trade"],
  },
  {
    name: "Oil Tanker",
    class: "Very Large Crude Carrier",
    length: "330 m",
    capacity: "300,000 DWT",
    speed: "16 kn",
    crew: "28",
    icon: "🛢️",
    color: "#06b6d4",
    gradient: "from-[#06b6d4] to-[#0ea5e9]",
    desc: "Transporting millions of barrels of crude oil across seas. Built for extreme capacity with double-hull safety systems.",
    tags: ["Tanker", "Energy", "Crude"],
  },
  {
    name: "Bulk Carrier",
    class: "Capesize Bulk Carrier",
    length: "295 m",
    capacity: "180,000 DWT",
    speed: "14 kn",
    crew: "25",
    icon: "⚓",
    color: "#0284c7",
    gradient: "from-[#0284c7] to-[#06b6d4]",
    desc: "Carrying iron ore, coal, grain, and minerals in massive open holds. Too large for the Panama and Suez Canals.",
    tags: ["Bulk", "Mining", "Grain"],
  },
  {
    name: "LNG Carrier",
    class: "Q-Flex LNG Carrier",
    length: "315 m",
    capacity: "216,000 m³",
    speed: "19 kn",
    crew: "32",
    icon: "💠",
    color: "#22d3ee",
    gradient: "from-[#22d3ee] to-[#0284c7]",
    desc: "Transporting liquefied natural gas at -162°C in spherical or membrane tanks. Among the most complex ships ever built.",
    tags: ["LNG", "Energy", "Gas"],
  },
  {
    name: "RoRo Vessel",
    class: "Pure Car & Truck Carrier",
    length: "200 m",
    capacity: "8,000 vehicles",
    speed: "20 kn",
    crew: "30",
    icon: "🚗",
    color: "#38bdf8",
    gradient: "from-[#38bdf8] to-[#22d3ee]",
    desc: "Roll-on Roll-off vessels drive finished vehicles directly aboard. Vital for global automotive supply chains.",
    tags: ["Automotive", "RoRo", "Vehicles"],
  },
  {
    name: "Research Vessel",
    class: "Oceanographic Research Ship",
    length: "115 m",
    capacity: "50 scientists",
    speed: "14 kn",
    crew: "45",
    icon: "🔬",
    color: "#67e8f9",
    gradient: "from-[#67e8f9] to-[#38bdf8]",
    desc: "Equipped with labs, ROVs, and sonar arrays for deep-sea exploration, climate monitoring, and ocean mapping.",
    tags: ["Science", "Research", "Ocean"],
  },
];

const specs = [
  { key: "length",   label: "Length"   },
  { key: "capacity", label: "Capacity" },
  { key: "speed",    label: "Speed"    },
  { key: "crew",     label: "Crew"     },
];

export default function VesselShowcase() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef   = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const gsapCtx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
        }
      );

      cardsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 80, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.7, ease: "power3.out", delay: i * 0.08,
            scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" },
          }
        );
      });
    }, sectionRef);

    return () => gsapCtx.revert();
  }, []);

  const vessel = vessels[active];

  return (
    <section
      id="vessel-showcase"
      ref={sectionRef}
      className="relative overflow-hidden px-[7vw] py-28"
      style={{ background: "linear-gradient(180deg,#020814 0%,#020c1a 100%)" }}
    >
      {/* Glow orb */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] opacity-15 blur-[120px]"
        style={{ background: "radial-gradient(circle,#0ea5e9,transparent 70%)" }}
      />

      {/* Heading */}
      <div ref={headingRef} className="relative z-10 mb-16 text-center">
        <span
          className="mb-4 inline-block rounded-full px-4 py-1 text-[0.68rem] font-bold uppercase tracking-[0.3em]"
          style={{
            background: "rgba(14,165,233,0.1)",
            border: "1px solid rgba(14,165,233,0.25)",
            color: "#38bdf8",
          }}
        >
          Fleet Showcase
        </span>
        <h2
          className="font-black tracking-tight text-white"
          style={{ fontSize: "clamp(2rem,4vw,3.5rem)" }}
        >
          The Ships That{" "}
          <span
            style={{
              backgroundImage: "linear-gradient(90deg,#38bdf8,#fff,#67e8f9)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Move The World
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-[0.95rem] leading-8 text-white/40">
          Six major vessel classes powering 90% of global commerce.
        </p>
      </div>

      {/* Grid of vessel cards */}
      <div className="relative z-10 mb-16 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {vessels.map((v, i) => (
          <button
            key={i}
            ref={el => { cardsRef.current[i] = el; }}
            onClick={() => setActive(i)}
            className="rounded-2xl p-4 text-left transition-all duration-300"
            style={{
              background: active === i ? `rgba(14,165,233,0.15)` : "rgba(255,255,255,0.04)",
              border: active === i
                ? `1.5px solid ${v.color}`
                : "1.5px solid rgba(255,255,255,0.07)",
              boxShadow: active === i ? `0 0 24px ${v.color}33` : "none",
            }}
          >
            <div className="mb-2 text-2xl">{v.icon}</div>
            <p
              className="text-[0.72rem] font-black uppercase tracking-widest"
              style={{ color: active === i ? v.color : "rgba(255,255,255,0.4)" }}
            >
              {v.name}
            </p>
          </button>
        ))}
      </div>

      {/* Detail panel */}
      <div
        className="relative z-10 mx-auto max-w-5xl overflow-hidden rounded-3xl"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="grid md:grid-cols-2">
          {/* Left — icon + description */}
          <div
            className="flex flex-col justify-between p-8"
            style={{
              borderRight: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div>
              {/* Icon hero */}
              <div
                className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl text-5xl"
                style={{
                  background: `linear-gradient(135deg, ${vessel.color}33, ${vessel.color}11)`,
                  border: `1px solid ${vessel.color}44`,
                  boxShadow: `0 0 40px ${vessel.color}22`,
                }}
              >
                {vessel.icon}
              </div>

              <p
                className="mb-1 text-[0.68rem] font-bold uppercase tracking-[0.3em]"
                style={{ color: vessel.color }}
              >
                {vessel.class}
              </p>
              <h3 className="mb-4 text-3xl font-black text-white">{vessel.name}</h3>
              <p className="text-[0.9rem] leading-8 text-white/45">{vessel.desc}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {vessel.tags.map(tag => (
                <span
                  key={tag}
                  className="rounded-full px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider"
                  style={{
                    background: `${vessel.color}18`,
                    border: `1px solid ${vessel.color}33`,
                    color: vessel.color,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right — specs */}
          <div className="p-8">
            <p className="mb-6 text-[0.68rem] font-bold uppercase tracking-[0.3em] text-white/30">
              Vessel Specifications
            </p>
            <div className="grid grid-cols-2 gap-4">
              {specs.map(s => (
                <div
                  key={s.key}
                  className="rounded-2xl p-5"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-widest text-white/30">
                    {s.label}
                  </p>
                  <p
                    className="text-xl font-black"
                    style={{ color: vessel.color }}
                  >
                    {vessel[s.key]}
                  </p>
                </div>
              ))}
            </div>

            {/* Progress bars */}
            <div className="mt-8 space-y-4">
              {[
                { label: "Size Class",  pct: [35,60,75,80,45,30][active] },
                { label: "Speed",       pct: [80,45,40,65,70,40][active] },
                { label: "Cargo Volume",pct: [90,85,80,70,55,20][active] },
              ].map(bar => (
                <div key={bar.label}>
                  <div className="mb-1.5 flex justify-between text-[0.75rem]">
                    <span className="text-white/40">{bar.label}</span>
                    <span style={{ color: vessel.color }}>{bar.pct}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${bar.pct}%`,
                        background: `linear-gradient(90deg, ${vessel.color}, #fff)`,
                        boxShadow: `0 0 8px ${vessel.color}88`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
