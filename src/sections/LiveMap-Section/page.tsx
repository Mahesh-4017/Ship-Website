"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShipIcon, GlobeIcon, AnchorIcon, SatelliteIcon } from "@/components/Icons";

gsap.registerPlugin(ScrollTrigger);

// Equirectangular projection helper: viewBox 0 0 1000 500
// x = ((lon + 180) / 360) * 1000
// y = ((90 - lat) / 180) * 500
// Simplified recognizable landmass polygons
const LAND_PATHS = [
  // North America
  "M 40 82 L 95 70 L 160 66 L 235 64 L 275 82 L 305 110 L 312 132 L 288 148 L 274 166 L 266 184 L 248 190 L 232 204 L 222 218 L 210 212 L 194 198 L 176 186 L 165 168 L 154 148 L 138 128 L 114 114 L 84 108 L 56 104 Z",
  // Greenland
  "M 318 46 L 372 42 L 395 62 L 372 86 L 340 88 L 320 72 Z",
  // South America
  "M 262 222 L 296 220 L 336 238 L 370 258 L 386 286 L 374 316 L 352 346 L 328 378 L 308 408 L 296 420 L 288 398 L 286 364 L 278 330 L 266 296 L 254 264 L 252 240 Z",
  // Europe
  "M 468 126 L 478 106 L 494 94 L 516 82 L 542 74 L 566 78 L 584 96 L 578 120 L 562 132 L 542 134 L 526 142 L 510 144 L 492 140 L 476 144 Z",
  // UK / Ireland
  "M 476 108 L 486 100 L 492 110 L 484 122 L 474 118 Z",
  // Africa
  "M 470 158 L 516 154 L 552 162 L 576 182 L 598 206 L 618 214 L 620 238 L 606 266 L 592 296 L 576 326 L 556 346 L 538 344 L 526 318 L 522 284 L 506 260 L 484 246 L 464 226 L 456 198 L 460 174 Z",
  // Madagascar
  "M 618 294 L 628 286 L 634 304 L 624 322 L 616 316 Z",
  // Asia (mainland)
  "M 566 78 L 624 68 L 710 64 L 795 68 L 866 78 L 896 96 L 872 116 L 854 134 L 848 158 L 832 178 L 814 196 L 792 208 L 774 222 L 758 214 L 742 198 L 722 214 L 706 232 L 690 218 L 672 206 L 652 196 L 632 192 L 614 176 L 598 164 L 584 148 L 568 134 Z",
  // Japan
  "M 862 138 L 876 124 L 884 136 L 872 154 L 858 156 Z",
  // Indonesia / Maritime SE Asia
  "M 768 238 L 796 238 L 808 248 L 784 252 L 766 248 Z",
  "M 812 246 L 836 244 L 844 254 L 820 256 Z",
  // Australia
  "M 792 296 L 838 286 L 882 296 L 908 320 L 902 350 L 878 368 L 842 362 L 808 352 L 786 334 L 784 312 Z",
  // New Zealand
  "M 930 356 L 946 346 L 950 364 L 936 376 L 926 372 Z",
];

// Accurate geographic coordinates mapped to 1000x500 viewBox
const PORTS = [
  { name: "Los Angeles", x: 172, y: 156, labelOffset: [0, -10] },
  { name: "New York", x: 294, y: 137, labelOffset: [0, -10] },
  { name: "Santos", x: 371, y: 316, labelOffset: [10, 12] },
  { name: "Rotterdam", x: 512, y: 106, labelOffset: [0, -10] },
  { name: "Hamburg", x: 528, y: 101, labelOffset: [14, -4] },
  { name: "Dubai", x: 653, y: 180, labelOffset: [0, -10] },
  { name: "Singapore", x: 788, y: 246, labelOffset: [-6, 15] },
  { name: "Shanghai", x: 837, y: 163, labelOffset: [0, -10] },
  { name: "Sydney", x: 920, y: 344, labelOffset: [0, 14] },
];

type ShipData = {
  id: string;
  name: string;
  mmsi: string;
  routeId: string;
  corridor: string;
  from: string;
  to: string;
  x: number;
  y: number;
  speed: string;
  heading: string;
  cargo: string;
  eta: string;
  color: string;
};

const ROUTES = [
  {
    id: "trans-pacific",
    label: "Trans-Pacific",
    color: "#38bdf8",
    // Shanghai heading west across Pacific wraps gracefully; show via curved Pacific arcs
    d: "M 837 163 Q 920 128 998 150",
    d2: "M 2 150 Q 88 124 172 156",
  },
  {
    id: "trans-atlantic",
    label: "Trans-Atlantic",
    color: "#7dd3fc",
    d: "M 512 106 Q 402 90 294 137",
  },
  {
    id: "asia-gulf",
    label: "Asia–Gulf",
    color: "#f59e0b",
    d: "M 788 246 Q 716 254 653 180",
  },
  {
    id: "south-atlantic",
    label: "South Atlantic",
    color: "#e8724a",
    d: "M 371 316 Q 436 206 528 101",
  },
  {
    id: "oceania-asia",
    label: "Oceania–Asia",
    color: "#34d399",
    d: "M 920 344 Q 876 286 788 246",
  },
];

const SHIPS: ShipData[] = [
  {
    id: "pacific-star",
    name: "MV Pacific Meridian",
    mmsi: "477812300",
    routeId: "trans-pacific",
    corridor: "Trans-Pacific",
    from: "Shanghai",
    to: "Los Angeles",
    x: 92,
    y: 138,
    speed: "21.8 kn",
    heading: "084° E",
    cargo: "Consumer Electronics",
    eta: "2d 14h",
    color: "#38bdf8",
  },
  {
    id: "atlantic-wave",
    name: "MV Nordic Horizon",
    mmsi: "244615900",
    routeId: "trans-atlantic",
    corridor: "Trans-Atlantic",
    from: "Rotterdam",
    to: "New York",
    x: 404,
    y: 109,
    speed: "18.4 kn",
    heading: "256° W",
    cargo: "Industrial Machinery",
    eta: "3d 06h",
    color: "#7dd3fc",
  },
  {
    id: "gulf-carrier",
    name: "MT Arabian Crest",
    mmsi: "470329100",
    routeId: "asia-gulf",
    corridor: "Asia–Gulf",
    from: "Singapore",
    to: "Dubai",
    x: 716,
    y: 230,
    speed: "17.2 kn",
    heading: "312° NW",
    cargo: "Refined Petrochemicals",
    eta: "4d 02h",
    color: "#f59e0b",
  },
  {
    id: "south-trader",
    name: "MV Atlantic Condor",
    mmsi: "710004820",
    routeId: "south-atlantic",
    corridor: "South Atlantic",
    from: "Santos",
    to: "Hamburg",
    x: 438,
    y: 212,
    speed: "15.6 kn",
    heading: "028° NE",
    cargo: "Agricultural Bulk",
    eta: "5d 18h",
    color: "#e8724a",
  },
  {
    id: "coral-hauler",
    name: "MV Tasman Spirit",
    mmsi: "503048200",
    routeId: "oceania-asia",
    corridor: "Oceania–Asia",
    from: "Sydney",
    to: "Singapore",
    x: 862,
    y: 288,
    speed: "19.1 kn",
    heading: "326° NW",
    cargo: "Liquefied Natural Gas",
    eta: "3d 21h",
    color: "#34d399",
  },
];

export default function LiveMapSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedRoute, setSelectedRoute] = useState<string>("all");
  const [selectedShip, setSelectedShip] = useState<ShipData>(SHIPS[0]);
  const [utcTime, setUtcTime] = useState<string>("--:--:-- UTC");

  useEffect(() => {
    const formatUtc = () => {
      const now = new Date();
      setUtcTime(now.toISOString().slice(11, 19) + " UTC");
    };
    formatUtc();
    const t = window.setInterval(formatUtc, 1000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-map-reveal]", {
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

  const visibleRoutes =
    selectedRoute === "all"
      ? ROUTES
      : ROUTES.filter((r) => r.id === selectedRoute);

  const visibleShips =
    selectedRoute === "all"
      ? SHIPS
      : SHIPS.filter((s) => s.routeId === selectedRoute);

  return (
    <section
      id="live-map"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-sky-200/8 bg-[#040911] px-6 py-24 md:px-10 md:py-32"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-15 blur-[130px]"
        style={{ background: "radial-gradient(circle, #0284c7, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Header Row */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div data-map-reveal className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-sky-400/70" />
              <span className="section-kicker">Global AIS Console</span>
            </div>
            <h2
              data-map-reveal
              className="font-display font-semibold leading-[1.03] tracking-[-0.03em] text-white"
              style={{ fontSize: "clamp(2.2rem, 4vw, 3.5rem)" }}
            >
              Ocean <span className="text-gradient-maritime">Traffic Map</span>
            </h2>
          </div>

          <div
            data-map-reveal
            className="flex items-center gap-3 self-start rounded-full border border-sky-200/15 bg-[#07101d] px-4 py-2 md:self-auto"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-xs tabular-nums tracking-[0.12em] text-slate-100">
              {utcTime}
            </span>
          </div>
        </div>

        {/* Route Filter Chips */}
        <div
          data-map-reveal
          className="mb-5 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedRoute("all")}
            className={`rounded-full border px-3.5 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] transition-all ${
              selectedRoute === "all"
                ? "border-sky-300/50 bg-sky-400/15 text-sky-200"
                : "border-white/10 bg-[#07101d] text-slate-400 hover:border-white/25 hover:text-white"
            }`}
          >
            All Lanes
          </button>
          {ROUTES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                setSelectedRoute(r.id);
                const match = SHIPS.find((s) => s.routeId === r.id);
                if (match) setSelectedShip(match);
              }}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] transition-all ${
                selectedRoute === r.id
                  ? "border-sky-300/45 bg-sky-400/12 text-white"
                  : "border-white/10 bg-[#07101d] text-slate-400 hover:border-white/25 hover:text-white"
              }`}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: r.color }}
              />
              {r.label}
            </button>
          ))}
        </div>

        {/* Map Console Grid */}
        <div
          data-map-reveal
          className="panel overflow-hidden rounded-2xl border-sky-200/15"
        >
          <div className="grid lg:grid-cols-12">
            {/* SVG World Map */}
            <div className="relative bg-[#050c17] lg:col-span-8 xl:col-span-9">
              <svg
                viewBox="0 25 1000 415"
                className="block w-full"
                role="img"
                aria-label="Global maritime traffic lanes and active vessel positions"
              >
                {/* Graticule grid */}
                {[100, 175, 250, 325, 400].map((y) => (
                  <line
                    key={`lat-${y}`}
                    x1="0"
                    y1={y}
                    x2="1000"
                    y2={y}
                    stroke="rgba(148,197,255,0.06)"
                    strokeWidth="0.6"
                    strokeDasharray={y === 250 ? "4 4" : undefined}
                  />
                ))}
                {[125, 250, 375, 500, 625, 750, 875].map((x) => (
                  <line
                    key={`lon-${x}`}
                    x1={x}
                    y1="25"
                    x2={x}
                    y2="440"
                    stroke="rgba(148,197,255,0.05)"
                    strokeWidth="0.6"
                  />
                ))}

                {/* Continents */}
                {LAND_PATHS.map((d, i) => (
                  <path
                    key={i}
                    d={d}
                    fill="#0d1e33"
                    stroke="rgba(125,211,252,0.2)"
                    strokeWidth="0.7"
                    strokeLinejoin="round"
                  />
                ))}

                {/* Animated shipping lanes */}
                {visibleRoutes.map((route) => (
                  <g key={route.id}>
                    <path
                      d={route.d}
                      fill="none"
                      stroke={route.color}
                      strokeWidth="1.6"
                      strokeOpacity="0.3"
                    />
                    <path
                      d={route.d}
                      fill="none"
                      stroke={route.color}
                      strokeWidth="1.6"
                      strokeDasharray="6 6"
                      strokeLinecap="round"
                      style={{ animation: "dash-flow 1.8s linear infinite" }}
                    />
                    {"d2" in route && route.d2 && (
                      <>
                        <path
                          d={route.d2}
                          fill="none"
                          stroke={route.color}
                          strokeWidth="1.6"
                          strokeOpacity="0.3"
                        />
                        <path
                          d={route.d2}
                          fill="none"
                          stroke={route.color}
                          strokeWidth="1.6"
                          strokeDasharray="6 6"
                          strokeLinecap="round"
                          style={{ animation: "dash-flow 1.8s linear infinite" }}
                        />
                      </>
                    )}
                  </g>
                ))}

                {/* Ports */}
                {PORTS.map((port) => (
                  <g key={port.name}>
                    <circle
                      cx={port.x}
                      cy={port.y}
                      r="3"
                      fill="#bae6fd"
                      fillOpacity="0.85"
                    />
                    <text
                      x={port.x + port.labelOffset[0]}
                      y={port.y + port.labelOffset[1]}
                      textAnchor="middle"
                      fill="rgba(226,232,240,0.65)"
                      fontSize="9"
                      fontFamily="var(--font-jetbrains-mono), monospace"
                    >
                      {port.name}
                    </text>
                  </g>
                ))}

                {/* Vessels */}
                {visibleShips.map((ship) => {
                  const isActive = selectedShip.id === ship.id;
                  return (
                    <g
                      key={ship.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedShip(ship)}
                      onMouseEnter={() => setSelectedShip(ship)}
                    >
                      <circle
                        cx={ship.x}
                        cy={ship.y}
                        r={isActive ? "9" : "7"}
                        fill={ship.color}
                        style={{
                          transformOrigin: `${ship.x}px ${ship.y}px`,
                          animation: "radar-pulse 2s ease-out infinite",
                        }}
                      />
                      <circle
                        cx={ship.x}
                        cy={ship.y}
                        r={isActive ? "5.5" : "4"}
                        fill={ship.color}
                        stroke="#040911"
                        strokeWidth="1.5"
                      />
                      <circle cx={ship.x} cy={ship.y} r="1.8" fill="#ffffff" />
                    </g>
                  );
                })}
              </svg>

              {/* Corner coordinate label */}
              <div className="pointer-events-none absolute bottom-3 left-4 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-slate-500">
                Equirectangular · WGS-84 · Sample Telemetry
              </div>
            </div>

            {/* Active Vessel Inspector Sidebar */}
            <div className="flex flex-col justify-between border-t border-sky-200/10 bg-[#07101d] p-6 lg:col-span-4 lg:border-l lg:border-t-0 xl:col-span-3">
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.18em]"
                    style={{ color: selectedShip.color }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: selectedShip.color }}
                    />
                    AIS Locked
                  </span>
                  <span className="font-mono text-[0.62rem] text-slate-500">
                    MMSI {selectedShip.mmsi}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {selectedShip.name}
                </h3>
                <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-slate-400">
                  {selectedShip.from} → {selectedShip.to}
                </p>

                <dl className="mt-6 space-y-3 border-t border-white/8 pt-5 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-400">Corridor</dt>
                    <dd className="font-medium text-slate-100">
                      {selectedShip.corridor}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-400">Speed</dt>
                    <dd className="font-mono text-xs tabular-nums text-white">
                      {selectedShip.speed}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-400">Heading</dt>
                    <dd className="font-mono text-xs tabular-nums text-white">
                      {selectedShip.heading}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-400">Cargo</dt>
                    <dd className="text-right text-slate-200">
                      {selectedShip.cargo}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-400">Est. Arrival</dt>
                    <dd
                      className="font-mono text-xs font-medium tabular-nums"
                      style={{ color: selectedShip.color }}
                    >
                      {selectedShip.eta}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 border-t border-white/8 pt-4">
                <p className="mb-2.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-slate-500">
                  Select Vessel
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SHIPS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSelectedShip(s);
                        if (selectedRoute !== "all" && selectedRoute !== s.routeId) {
                          setSelectedRoute("all");
                        }
                      }}
                      className={`rounded-md border px-2 py-1 font-mono text-[0.6rem] transition-colors ${
                        selectedShip.id === s.id
                          ? "border-sky-300/40 bg-sky-400/15 text-white"
                          : "border-white/10 bg-white/[0.02] text-slate-400 hover:text-white"
                      }`}
                    >
                      {s.from.slice(0, 3).toUpperCase()}→{s.to.slice(0, 3).toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Network Summary Strip */}
        <div
          data-map-reveal
          className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {[
            { label: "Vessels Tracked", value: "50,241", icon: ShipIcon },
            { label: "Active Corridors", value: "1,204", icon: GlobeIcon },
            { label: "Connected Ports", value: "832", icon: AnchorIcon },
            { label: "Coastal Refresh", value: "2.0 s", icon: SatelliteIcon },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="panel flex items-center gap-4 rounded-xl px-5 py-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-300/20 bg-sky-400/10 text-sky-300">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="font-display text-xl font-semibold tabular-nums text-white">
                    {stat.value}
                  </p>
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-slate-400">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
