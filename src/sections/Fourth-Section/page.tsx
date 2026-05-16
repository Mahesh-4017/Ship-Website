"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 90,    suffix: "%",  label: "World trade by sea",       icon: "🌊" },
  { value: 11,    suffix: "B+", label: "Tons of cargo yearly",     icon: "📦" },
  { value: 50000, suffix: "+",  label: "Active vessels globally",  icon: "🚢" },
  { value: 800,   suffix: "+",  label: "Major ports worldwide",    icon: "⚓" },
];

const timeline = [
  {
    step: "01",
    title: "Cargo Booking",
    desc: "Shippers book container space via freight forwarders or directly with shipping lines weeks in advance.",
    icon: "📋",
  },
  {
    step: "02",
    title: "Port Arrival",
    desc: "Trucks and trains deliver cargo to the terminal. Each container is scanned, weighed, and assigned a slot.",
    icon: "🏗️",
  },
  {
    step: "03",
    title: "Loading Operations",
    desc: "Giant Ship-to-Shore cranes lift containers onto the vessel in a precise sequence for weight balance.",
    icon: "🏭",
  },
  {
    step: "04",
    title: "Ocean Transit",
    desc: "The vessel follows optimized routes using GPS, weather data, and AIS tracking across open ocean.",
    icon: "🗺️",
  },
  {
    step: "05",
    title: "Destination Port",
    desc: "Containers are unloaded, inspected by customs, and dispatched to their final destination by road or rail.",
    icon: "✅",
  },
];

const safetyCards = [
  {
    title: "Plimsoll Mark",
    desc: "A legal load line on every hull — shows maximum safe depth in different ocean conditions.",
    icon: "📏",
    color: "from-[#0077b6] to-[#00b4d8]",
  },
  {
    title: "SOLAS Convention",
    desc: "International treaty setting minimum safety standards for ship construction and equipment.",
    icon: "📜",
    color: "from-[#0096c7] to-[#48cae4]",
  },
  {
    title: "AIS Tracking",
    desc: "Automatic Identification System broadcasts real-time vessel position to coast guards worldwide.",
    icon: "📡",
    color: "from-[#023e8a] to-[#0077b6]",
  },
  {
    title: "MARPOL Rules",
    desc: "Strict regulations preventing oil, sewage, and garbage pollution across international waters.",
    icon: "🌿",
    color: "from-[#00b4d8] to-[#90e0ef]",
  },
];

const routes = [
  { from: "Shanghai",    to: "Los Angeles",  distance: "10,000 nm", days: "14 days",  cargo: "Electronics" },
  { from: "Rotterdam",   to: "New York",     distance: "3,200 nm",  days: "7 days",   cargo: "Machinery"   },
  { from: "Singapore",   to: "Dubai",        distance: "3,500 nm",  days: "8 days",   cargo: "Chemicals"   },
  { from: "Santos",      to: "Hamburg",      distance: "5,900 nm",  days: "12 days",  cargo: "Soybeans"    },
];

export default function FourthSection() {
  const sectionRef   = useRef<HTMLElement>(null);
  const headingRef   = useRef<HTMLDivElement>(null);
  const statsRef     = useRef<(HTMLDivElement | null)[]>([]);
  const timelineRef  = useRef<(HTMLDivElement | null)[]>([]);
  const safetyRef    = useRef<(HTMLDivElement | null)[]>([]);
  const routesRef    = useRef<HTMLDivElement>(null);
  const counterRefs  = useRef<(HTMLSpanElement | null)[]>([]);
  const [counted, setCounted]   = useState(false);

  /* ── Counter animation ── */
  function animateCounter(el: HTMLSpanElement, target: number) {
    let start = 0;
    const duration = 2000;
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

  useEffect(() => {
    const ctx = gsap.context(() => {
      const d = { toggleActions: "play none none reverse" };

      /* heading */
      gsap.fromTo(headingRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: headingRef.current, start: "top 85%", ...d } }
      );

      /* stat cards + counters */
      statsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power2.out", delay: i * 0.1,
            scrollTrigger: {
              trigger: el, start: "top 88%", ...d,
              onEnter: () => {
                if (!counted) {
                  setCounted(true);
                  counterRefs.current.forEach((span, j) => {
                    if (span) animateCounter(span, stats[j].value);
                  });
                }
              },
            },
          }
        );
      });

      /* timeline steps */
      timelineRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el,
          { x: i % 2 === 0 ? -80 : 80, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.9, ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 85%", ...d } }
        );
      });

      /* safety cards */
      gsap.fromTo(safetyRef.current,
        { scale: 0.85, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(1.4)", stagger: 0.12,
          scrollTrigger: { trigger: safetyRef.current[0], start: "top 85%", ...d } }
      );

      /* routes table */
      gsap.fromTo(routesRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power2.out",
          scrollTrigger: { trigger: routesRef.current, start: "top 85%", ...d } }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden px-[7vw] py-24 text-[#03045e]"
      style={{
        background: "linear-gradient(180deg,#020c1a 0%,#020814 100%)",
      }}
    >
      {/* dot grid */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: "radial-gradient(rgba(14,165,233,0.15) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          opacity: 0.2,
        }}
      />

      {/* Glow top-right */}
      <div
        className="pointer-events-none absolute -top-32 -right-32 z-0 h-[450px] w-[450px] rounded-full opacity-10"
        style={{ background: "radial-gradient(circle,#0ea5e9 0%,transparent 70%)", filter: "blur(100px)" }}
      />
      {/* Glow bottom-left */}
      <div
        className="pointer-events-none absolute -bottom-32 -left-32 z-0 h-[380px] w-[380px] rounded-full opacity-10"
        style={{ background: "radial-gradient(circle,#2563eb 0%,transparent 70%)", filter: "blur(100px)" }}
      />

      {/* ════════ HEADING ════════ */}
      <div ref={headingRef} className="relative z-10 mb-20 text-center">
        <span
          className="mb-4 inline-block rounded-full px-4 py-1 text-[0.68rem] font-bold uppercase tracking-[0.3em]"
          style={{ background: "rgba(14,165,233,0.1)", border: "1px solid rgba(14,165,233,0.25)", color: "#38bdf8" }}
        >
          Global Maritime
        </span>
        <h2
          className="mb-4 font-black leading-[1.1] tracking-tight text-white"
          style={{ fontSize: "clamp(2.4rem,4vw,4rem)" }}
        >
          The Ocean{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: "linear-gradient(90deg,#38bdf8,#fff,#67e8f9)" }}
          >
            Economy
          </span>
        </h2>
        <p className="mx-auto max-w-[600px] text-[1.05rem] leading-[1.9] text-white/45">
          Over 90% of global trade moves by sea. Here's everything you need to
          know — from cargo routes and port operations to safety standards and
          live tracking tools.
        </p>
      </div>

      {/* ════════ STAT COUNTERS ════════ */}
      <div className="relative z-10 mb-24 grid grid-cols-2 gap-5 sm:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={i}
            ref={el => { statsRef.current[i] = el; }}
            className="rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(16px)",
            }}
          >
            <div className="mb-3 text-3xl">{s.icon}</div>
            <div className="mb-1 flex items-end justify-center gap-0.5">
              <span
                ref={el => { counterRefs.current[i] = el; }}
                className="font-black leading-none"
                style={{
                  fontSize: "clamp(1.8rem,3vw,2.6rem)",
                  backgroundImage: "linear-gradient(90deg,#38bdf8,#fff)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                0
              </span>
              <span
                className="mb-1 font-black text-cyan-300"
                style={{ fontSize: "clamp(1rem,2vw,1.4rem)" }}
              >
                {s.suffix}
              </span>
            </div>
            <p className="text-[0.8rem] font-semibold uppercase tracking-wider text-white/35">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* ════════ TIMELINE ════════ */}
      <div className="relative z-10 mb-24">
        <h3 className="mb-12 text-center text-2xl font-extrabold text-white">
          🏗️ Port Operations — Step by Step
        </h3>

        <div className="relative mx-auto max-w-3xl">
          {/* center line */}
          <div
            className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 hidden md:block"
            style={{ background: "linear-gradient(180deg,#0077b6,#00b4d8)" }}
          />

          <div className="flex flex-col gap-8">
            {timeline.map((item, i) => (
              <div
                key={i}
                ref={el => { timelineRef.current[i] = el; }}
                className={`flex items-center gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* card */}
                <div
                  className="flex-1 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    backdropFilter: "blur(16px)",
                  }}
                >
                  <div className="mb-2 flex items-center gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-xs font-black uppercase tracking-widest text-cyan-400" style={{ opacity: 0.8 }}>
                      Step {item.step}
                    </span>
                  </div>
                  <h4 className="mb-2 text-[1rem] font-extrabold text-white">
                    {item.title}
                  </h4>
                  <p className="text-[0.88rem] leading-[1.75] text-white/45">
                    {item.desc}
                  </p>
                </div>

                {/* center dot */}
                <div
                  className="relative z-10 hidden h-10 w-10 flex-shrink-0 items-center justify-center rounded-full font-black text-white md:flex"
                  style={{
                    background: "linear-gradient(135deg,#0077b6,#00b4d8)",
                    boxShadow: "0 0 0 4px rgba(0,180,216,0.25)",
                    fontSize: "0.75rem",
                  }}
                >
                  {item.step}
                </div>

                {/* spacer for opposite side */}
                <div className="hidden flex-1 md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ════════ SAFETY CARDS ════════ */}
      <div className="relative z-10 mb-24">
        <h3 className="mb-10 text-center text-2xl font-extrabold text-white">
          🛡️ Maritime Safety &amp; Regulations
        </h3>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {safetyCards.map((card, i) => (
            <div
              key={i}
              ref={el => { safetyRef.current[i] = el; }}
              className="group rounded-2xl p-7 transition-all duration-300 hover:-translate-y-2"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(16px)",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 30px rgba(14,165,233,0.15)";
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(14,165,233,0.3)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.08)";
              }}
            >
              <div
                className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl ${card.color}`}
                style={{ boxShadow: "0 4px 14px rgba(14,165,233,0.2)" }}
              >
                {card.icon}
              </div>
              <h4 className="mb-2 text-[1rem] font-extrabold text-white">
                {card.title}
              </h4>
              <p className="text-[0.87rem] leading-[1.75] text-white/45">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ════════ ROUTES TABLE ════════ */}
      <div ref={routesRef} className="relative z-10">
        <h3 className="mb-10 text-center text-2xl font-extrabold text-white">
          🗺️ Major Ocean Cargo Routes
        </h3>

        <div
          className="overflow-hidden rounded-3xl"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(16px)",
          }}
        >
          {/* table header */}
          <div
            className="grid grid-cols-5 px-6 py-4 text-[0.72rem] font-black uppercase tracking-widest text-white"
            style={{ background: "linear-gradient(90deg,#0ea5e9,#2563eb)" }}
          >
            <span>From</span>
            <span>To</span>
            <span>Distance</span>
            <span>Transit</span>
            <span>Cargo</span>
          </div>

          {/* rows */}
          {routes.map((r, i) => (
            <div
              key={i}
              className="grid grid-cols-5 items-center px-6 py-5 text-[0.9rem] transition-colors duration-200"
              style={{
                borderTop: i !== 0 ? "1px solid rgba(255,255,255,0.06)" : "none",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = "rgba(14,165,233,0.05)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}
            >
              <span className="font-bold text-white">{r.from}</span>
              <span className="font-bold text-white">{r.to}</span>
              <span className="text-white/45">{r.distance}</span>
              <span className="text-white/45">{r.days}</span>
              <span
                className="inline-flex w-fit items-center rounded-full px-3 py-1 text-[0.75rem] font-bold text-white"
                style={{ background: "linear-gradient(90deg,#0ea5e9,#2563eb)" }}
              >
                {r.cargo}
              </span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}