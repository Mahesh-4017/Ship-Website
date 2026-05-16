"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Ocean route paths (simplified SVG coordinates on a world map viewBox)
const routes = [
  { id: 1, from: "Shanghai",   to: "Los Angeles", d: "M 660 195 Q 720 160 780 195",   color: "#0ea5e9", active: true  },
  { id: 2, from: "Rotterdam",  to: "New York",     d: "M 420 150 Q 380 130 310 155",   color: "#06b6d4", active: false },
  { id: 3, from: "Singapore",  to: "Dubai",        d: "M 620 230 Q 560 200 500 225",   color: "#22d3ee", active: true  },
  { id: 4, from: "Santos",     to: "Hamburg",      d: "M 330 290 Q 370 200 415 148",   color: "#38bdf8", active: false },
  { id: 5, from: "Sydney",     to: "Singapore",    d: "M 700 295 Q 670 255 622 232",   color: "#67e8f9", active: true  },
];

// Ship positions (x, y on map)
const ships = [
  { id: 1, x: 740, y: 186, label: "Pacific Star",  speed: "22 kn", color: "#0ea5e9" },
  { id: 2, x: 365, y: 145, label: "Atlantic Wave",  speed: "18 kn", color: "#06b6d4" },
  { id: 3, x: 558, y: 216, label: "Gulf Carrier",   speed: "20 kn", color: "#22d3ee" },
  { id: 4, x: 355, y: 220, label: "South Trader",   speed: "16 kn", color: "#38bdf8" },
  { id: 5, x: 660, y: 265, label: "Coral Hauler",   speed: "19 kn", color: "#67e8f9" },
];

// Port markers
const ports = [
  { name: "Shanghai",    x: 662, y: 196 },
  { name: "Los Angeles", x: 785, y: 196 },
  { name: "Rotterdam",   x: 420, y: 150 },
  { name: "New York",    x: 308, y: 156 },
  { name: "Singapore",   x: 622, y: 232 },
  { name: "Dubai",       x: 500, y: 226 },
  { name: "Santos",      x: 330, y: 292 },
  { name: "Sydney",      x: 702, y: 297 },
];

export default function LiveMap() {
  const sectionRef  = useRef(null);
  const headingRef  = useRef(null);
  const mapRef      = useRef(null);
  const dotsRef     = useRef([]);
  const [hoveredShip, setHoveredShip] = useState(null);
  const [time, setTime]               = useState(new Date());

  // Live clock
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // GSAP entrance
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

      gsap.fromTo(
        mapRef.current,
        { scale: 0.92, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: mapRef.current, start: "top 80%" },
        }
      );

      // Animate ship ping dots
      dotsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.to(el, {
          scale: 2.5,
          opacity: 0,
          duration: 1.5,
          ease: "power2.out",
          repeat: -1,
          delay: i * 0.3,
        });
      });
    }, sectionRef);

    return () => gsapCtx.revert();
  }, []);

  const utcTime = time.toUTCString().split(" ")[4] + " UTC";

  return (
    <section
      id="live-map"
      ref={sectionRef}
      className="relative overflow-hidden px-[7vw] py-28"
      style={{ background: "linear-gradient(180deg,#020c1a 0%,#020814 100%)" }}
    >
      {/* Heading */}
      <div ref={headingRef} className="relative z-10 mb-12 flex items-end justify-between">
        <div>
          <span
            className="mb-4 inline-block rounded-full px-4 py-1 text-[0.68rem] font-bold uppercase tracking-[0.3em]"
            style={{
              background: "rgba(14,165,233,0.1)",
              border: "1px solid rgba(14,165,233,0.25)",
              color: "#38bdf8",
            }}
          >
            Live Tracking
          </span>
          <h2
            className="font-black tracking-tight text-white"
            style={{ fontSize: "clamp(2rem,4vw,3.5rem)" }}
          >
            Ocean{" "}
            <span
              style={{
                backgroundImage: "linear-gradient(90deg,#38bdf8,#fff,#67e8f9)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Traffic Map
            </span>
          </h2>
        </div>

        {/* Live clock */}
        <div
          className="hidden items-center gap-3 rounded-2xl px-5 py-3 md:flex"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <span
            className="h-2 w-2 rounded-full bg-emerald-400"
            style={{ boxShadow: "0 0 8px rgba(52,211,153,0.8)", animation: "pulse 1s infinite" }}
          />
          <span className="font-mono text-sm font-bold text-white">{utcTime}</span>
        </div>
      </div>

      {/* Map container */}
      <div
        ref={mapRef}
        className="relative z-10 overflow-hidden rounded-3xl"
        style={{
          background: "rgba(2,12,26,0.9)",
          border: "1px solid rgba(14,165,233,0.2)",
          boxShadow: "0 0 60px rgba(14,165,233,0.08), inset 0 0 60px rgba(14,165,233,0.03)",
        }}
      >
        <svg
          viewBox="0 90 1000 350"
          className="w-full"
          style={{ height: "clamp(280px, 45vw, 480px)" }}
        >
          {/* Ocean grid lines */}
          {[...Array(8)].map((_, i) => (
            <line
              key={`h${i}`}
              x1="0" y1={90 + i * 44} x2="1000" y2={90 + i * 44}
              stroke="rgba(14,165,233,0.06)" strokeWidth="0.5"
            />
          ))}
          {[...Array(16)].map((_, i) => (
            <line
              key={`v${i}`}
              x1={i * 62} y1="90" x2={i * 62} y2="440"
              stroke="rgba(14,165,233,0.06)" strokeWidth="0.5"
            />
          ))}

          {/* Continents (simplified filled shapes) */}
          {/* North America */}
          <path
            d="M 240 100 L 320 95 L 350 110 L 360 150 L 340 175 L 310 200 L 280 250 L 260 240 L 240 200 L 220 160 L 225 130 Z"
            fill="rgba(14,165,233,0.12)" stroke="rgba(14,165,233,0.2)" strokeWidth="0.8"
          />
          {/* Europe */}
          <path
            d="M 390 100 L 455 95 L 475 110 L 465 140 L 440 155 L 415 150 L 390 130 Z"
            fill="rgba(14,165,233,0.12)" stroke="rgba(14,165,233,0.2)" strokeWidth="0.8"
          />
          {/* Africa */}
          <path
            d="M 400 165 L 450 160 L 470 185 L 460 260 L 430 290 L 400 270 L 385 230 L 385 190 Z"
            fill="rgba(14,165,233,0.1)" stroke="rgba(14,165,233,0.18)" strokeWidth="0.8"
          />
          {/* Asia */}
          <path
            d="M 490 95 L 680 90 L 700 115 L 680 150 L 640 165 L 590 175 L 540 165 L 510 145 L 490 120 Z"
            fill="rgba(14,165,233,0.12)" stroke="rgba(14,165,233,0.2)" strokeWidth="0.8"
          />
          {/* Australia */}
          <path
            d="M 670 265 L 740 260 L 765 285 L 755 315 L 720 320 L 675 310 L 660 285 Z"
            fill="rgba(14,165,233,0.1)" stroke="rgba(14,165,233,0.18)" strokeWidth="0.8"
          />
          {/* South America */}
          <path
            d="M 280 255 L 340 250 L 365 280 L 355 340 L 320 360 L 290 340 L 275 300 Z"
            fill="rgba(14,165,233,0.1)" stroke="rgba(14,165,233,0.18)" strokeWidth="0.8"
          />

          {/* Route paths */}
          {routes.map(route => (
            <g key={route.id}>
              <path
                d={route.d}
                fill="none"
                stroke={route.color}
                strokeWidth="1.5"
                strokeDasharray={route.active ? "6 4" : "3 6"}
                opacity={route.active ? 0.7 : 0.35}
                strokeLinecap="round"
              >
                {route.active && (
                  <animate
                    attributeName="stroke-dashoffset"
                    from="0" to="-20"
                    dur="1.5s"
                    repeatCount="indefinite"
                  />
                )}
              </path>
            </g>
          ))}

          {/* Port markers */}
          {ports.map(port => (
            <g key={port.name}>
              <circle cx={port.x} cy={port.y} r="3" fill="#0ea5e9" opacity="0.8" />
              <circle cx={port.x} cy={port.y} r="6" fill="none" stroke="#0ea5e9" strokeWidth="0.8" opacity="0.4" />
            </g>
          ))}

          {/* Ship markers */}
          {ships.map((ship, i) => (
            <g
              key={ship.id}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredShip(ship)}
              onMouseLeave={() => setHoveredShip(null)}
            >
              {/* Ping ring */}
              <circle
                ref={el => { dotsRef.current[i] = el; }}
                cx={ship.x} cy={ship.y} r="6"
                fill={ship.color}
                opacity="0.4"
                style={{ transformOrigin: `${ship.x}px ${ship.y}px` }}
              />
              {/* Ship dot */}
              <circle cx={ship.x} cy={ship.y} r="4" fill={ship.color} />
              <circle cx={ship.x} cy={ship.y} r="2" fill="#fff" opacity="0.8" />
            </g>
          ))}
        </svg>

        {/* Hovered ship tooltip */}
        {hoveredShip && (
          <div
            className="pointer-events-none absolute right-6 top-6 rounded-2xl p-4"
            style={{
              background: "rgba(2,12,26,0.95)",
              border: `1px solid ${hoveredShip.color}55`,
              boxShadow: `0 0 20px ${hoveredShip.color}22`,
              minWidth: "180px",
            }}
          >
            <p className="mb-1 text-[0.65rem] font-bold uppercase tracking-widest" style={{ color: hoveredShip.color }}>
              AIS Active
            </p>
            <p className="mb-3 text-base font-black text-white">{hoveredShip.label}</p>
            <div className="flex justify-between text-[0.75rem]">
              <span className="text-white/40">Speed</span>
              <span className="font-bold" style={{ color: hoveredShip.color }}>{hoveredShip.speed}</span>
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="absolute bottom-4 left-4 flex flex-wrap gap-3">
          {routes.map(r => (
            <div key={r.id} className="flex items-center gap-1.5">
              <div
                className="h-0.5 w-5 rounded-full"
                style={{ background: r.color }}
              />
              <span className="text-[0.6rem] font-semibold text-white/35">
                {r.from.substring(0,3)}–{r.to.substring(0,3)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats row under map */}
      <div className="relative z-10 mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Vessels Tracked", value: "50,241", icon: "🚢" },
          { label: "Active Routes",   value: "1,204",  icon: "🗺️" },
          { label: "Ports Online",    value: "832",    icon: "⚓" },
          { label: "Data Refresh",    value: "2s",     icon: "📡" },
        ].map((item, i) => (
          <div
            key={i}
            className="rounded-2xl p-5 text-center"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <div className="mb-2 text-xl">{item.icon}</div>
            <p
              className="mb-1 text-xl font-black"
              style={{
                backgroundImage: "linear-gradient(135deg,#38bdf8,#fff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {item.value}
            </p>
            <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-white/35">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes pulse {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:0.5; transform:scale(1.4); }
        }
      `}</style>
    </section>
  );
}
