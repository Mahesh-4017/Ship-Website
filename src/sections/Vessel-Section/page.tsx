"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ContainerIcon,
  DropletIcon,
  AnchorIcon,
  FlameIcon,
  CarIcon,
  CompassIcon,
} from "@/components/Icons";

gsap.registerPlugin(ScrollTrigger);

const vessels = [
  {
    code: "ULCV",
    name: "Container Ship",
    classification: "Ultra Large Container Vessel",
    length: "400 m",
    capacity: "24,000 TEU",
    speed: "25 kn",
    crew: "22",
    icon: ContainerIcon,
    accent: "#38bdf8",
    desc: "The backbone of global commerce, engineered to stack thousands of intermodal containers across trans-oceanic trunk corridors with minimal turn times.",
    tags: ["Intermodal", "Long-Haul", "High-Volume"],
    metrics: [
      { label: "Hull Scale", value: 96 },
      { label: "Cruising Speed", value: 88 },
      { label: "Cargo Density", value: 94 },
    ],
  },
  {
    code: "VLCC",
    name: "Oil Tanker",
    classification: "Very Large Crude Carrier",
    length: "330 m",
    capacity: "300,000 DWT",
    speed: "16 kn",
    crew: "28",
    icon: DropletIcon,
    accent: "#7dd3fc",
    desc: "Double-hulled liquid energy carriers designed for maximum safety margins when moving crude reserves between refining hubs worldwide.",
    tags: ["Double-Hull", "Energy", "Crude"],
    metrics: [
      { label: "Hull Scale", value: 86 },
      { label: "Cruising Speed", value: 56 },
      { label: "Cargo Density", value: 90 },
    ],
  },
  {
    code: "CAPE",
    name: "Bulk Carrier",
    classification: "Capesize Dry Bulk Carrier",
    length: "295 m",
    capacity: "180,000 DWT",
    speed: "14 kn",
    crew: "25",
    icon: AnchorIcon,
    accent: "#38bdf8",
    desc: "Massive open-hold ships carrying iron ore, grain, and raw minerals across deep-water routes too wide for the Panama or Suez locks.",
    tags: ["Dry Bulk", "Mining", "Grain"],
    metrics: [
      { label: "Hull Scale", value: 78 },
      { label: "Cruising Speed", value: 48 },
      { label: "Cargo Density", value: 84 },
    ],
  },
  {
    code: "QFLEX",
    name: "LNG Carrier",
    classification: "Membrane Cryogenic Carrier",
    length: "315 m",
    capacity: "216,000 m³",
    speed: "19 kn",
    crew: "32",
    icon: FlameIcon,
    accent: "#f59e0b",
    desc: "Specialized cryogenic vessels transporting liquefied natural gas at -162°C inside multi-layer insulated containment membranes.",
    tags: ["Cryogenic", "Energy", "Gas"],
    metrics: [
      { label: "Hull Scale", value: 82 },
      { label: "Cruising Speed", value: 68 },
      { label: "Cargo Density", value: 76 },
    ],
  },
  {
    code: "PCTC",
    name: "RoRo Vessel",
    classification: "Pure Car & Truck Carrier",
    length: "200 m",
    capacity: "8,000 vehicles",
    speed: "20 kn",
    crew: "30",
    icon: CarIcon,
    accent: "#e8724a",
    desc: "Multi-deck roll-on/roll-off hulls built for rapid ramp loading and global automotive distribution across coastal hubs.",
    tags: ["Automotive", "Ramp Deck", "Express"],
    metrics: [
      { label: "Hull Scale", value: 58 },
      { label: "Cruising Speed", value: 74 },
      { label: "Cargo Density", value: 62 },
    ],
  },
  {
    code: "OCRV",
    name: "Research Vessel",
    classification: "Oceanographic Survey Ship",
    length: "115 m",
    capacity: "50 scientists",
    speed: "14 kn",
    crew: "45",
    icon: CompassIcon,
    accent: "#bae6fd",
    desc: "High-stability survey vessels fitted with multibeam sonar, ROV bays, and wet labs for climate modeling and seabed cartography.",
    tags: ["Hydrography", "ROV", "Climate"],
    metrics: [
      { label: "Hull Scale", value: 38 },
      { label: "Cruising Speed", value: 52 },
      { label: "Cargo Density", value: 28 },
    ],
  },
];

export default function VesselShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-fleet-reveal]", {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const vessel = vessels[active];
  const ActiveIcon = vessel.icon;

  return (
    <section
      id="fleet-explorer"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-sky-200/8 bg-[#060d18] px-6 py-24 md:px-10 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 chart-grid opacity-35" />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div data-fleet-reveal className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-sky-400/70" />
              <span className="section-kicker">Fleet Classification</span>
            </div>
            <h2
              data-fleet-reveal
              className="font-display font-semibold leading-[1.03] tracking-[-0.03em] text-white"
              style={{ fontSize: "clamp(2.2rem, 4vw, 3.5rem)" }}
            >
              Six classes moving{" "}
              <span className="text-gradient-maritime">the world economy.</span>
            </h2>
          </div>

          <p
            data-fleet-reveal
            className="max-w-sm text-sm leading-7 text-slate-400"
          >
            Select a vessel class below to inspect typical hull dimensions,
            capacity ratings, and operational performance profiles.
          </p>
        </div>

        {/* Interactive Class Selector Rail */}
        <div
          data-fleet-reveal
          role="tablist"
          aria-label="Vessel classes"
          className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          {vessels.map((v, i) => {
            const Icon = v.icon;
            const isSelected = active === i;
            return (
              <button
                key={v.code}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActive(i)}
                className={`group flex flex-col items-start rounded-xl border p-4 text-left transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isSelected
                    ? "border-sky-300/45 bg-sky-400/12 shadow-[0_12px_32px_-16px_rgba(56,189,248,0.4)]"
                    : "border-white/8 bg-[#0a1424]/70 hover:border-white/20 hover:bg-[#0d192d]"
                }`}
              >
                <div className="mb-3 flex w-full items-center justify-between">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                      isSelected
                        ? "border-sky-300/35 bg-sky-400/15 text-sky-200"
                        : "border-white/10 bg-white/[0.03] text-slate-400 group-hover:text-slate-200"
                    }`}
                  >
                    <Icon size={17} />
                  </span>
                  <span
                    className={`font-mono text-[0.6rem] tracking-[0.14em] ${
                      isSelected ? "text-sky-300" : "text-slate-500"
                    }`}
                  >
                    {v.code}
                  </span>
                </div>
                <span
                  className={`font-display text-sm font-semibold ${
                    isSelected ? "text-white" : "text-slate-300"
                  }`}
                >
                  {v.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detail Dossier Panel */}
        <div
          data-fleet-reveal
          role="tabpanel"
          className="panel overflow-hidden rounded-2xl"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left summary */}
            <div className="flex flex-col justify-between border-b border-sky-200/10 p-8 md:p-10 lg:col-span-6 lg:border-b-0 lg:border-r">
              <div>
                <div className="flex items-center gap-4">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04]"
                    style={{ color: vessel.accent }}
                  >
                    <ActiveIcon size={26} />
                  </div>
                  <div>
                    <span
                      className="font-mono text-[0.66rem] uppercase tracking-[0.2em]"
                      style={{ color: vessel.accent }}
                    >
                      {vessel.code} · {vessel.classification}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-white md:text-3xl">
                      {vessel.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-6 max-w-lg text-[0.95rem] leading-8 text-slate-300/85">
                  {vessel.desc}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {vessel.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right specs & performance bars */}
            <div className="flex flex-col justify-between p-8 md:p-10 lg:col-span-6">
              <div>
                <p className="mb-5 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-slate-400">
                  Technical Specifications
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Overall Length", value: vessel.length },
                    { label: "Capacity Rating", value: vessel.capacity },
                    { label: "Service Speed", value: vessel.speed },
                    { label: "Standard Crew", value: `${vessel.crew} personnel` },
                  ].map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-xl border border-white/8 bg-[#040911]/55 p-4"
                    >
                      <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-slate-500">
                        {spec.label}
                      </p>
                      <p className="mt-1.5 font-display text-lg font-semibold tabular-nums text-white md:text-xl">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {vessel.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="text-slate-400">{m.label}</span>
                      <span
                        className="font-mono tabular-nums"
                        style={{ color: vessel.accent }}
                      >
                        {m.value}/100
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full transition-all duration-700 ease-out"
                        style={{
                          width: `${m.value}%`,
                          background: `linear-gradient(90deg, ${vessel.accent}, #f8fafc)`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
