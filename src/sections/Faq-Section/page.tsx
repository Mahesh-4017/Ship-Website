"use client";

import { useRef, useState } from "react";
import gsap from "gsap";

const faqs = [
  {
    q: "What is AIS and how does it work?",
    a: "AIS (Automatic Identification System) is a tracking technology mandatory on vessels over 300 gross tons. Ships broadcast their position, speed, heading, and identification via VHF radio every 2–10 seconds. Our platform aggregates these signals from a global network of receivers.",
  },
  {
    q: "How accurate is the real-time vessel tracking?",
    a: "AIS position data is accurate to within 10 metres. Our platform refreshes every 2 seconds for coastal vessels and every 6 minutes for satellite AIS (S-AIS) coverage in open ocean, ensuring no vessel is ever truly off the map.",
  },
  {
    q: "What vessel types are tracked on OceanNav?",
    a: "We track all IMO-regulated vessel classes including container ships, bulk carriers, tankers, LNG carriers, passenger vessels, offshore support vessels, and research ships. Any vessel required by SOLAS to carry AIS is visible on our platform.",
  },
  {
    q: "How does OceanNav predict port arrival times (ETA)?",
    a: "We combine historical vessel speed profiles, real-time weather and current data from NOAA and ECMWF, and port congestion metrics to generate ETAs accurate to within ±2 hours for 92% of voyages.",
  },
  {
    q: "Is historical voyage data available?",
    a: "Yes. Our archive goes back 5 years with full track playback, port call history, cargo manifests (where public), and speed-time charts. Enterprise plans include access to our full 10-year historical dataset.",
  },
  {
    q: "Can I integrate OceanNav data with my logistics system?",
    a: "Absolutely. We offer REST and WebSocket APIs with JSON and geoJSON outputs, fully documented on our developer portal. We support industry standards including NMEA 2000, S-100, and custom EDI formats.",
  },
  {
    q: "What is the Plimsoll Line?",
    a: "The Plimsoll Line (or International Load Line) is a mark on a ship's hull indicating the maximum safe loading depth. Introduced in the 1870s by Samuel Plimsoll, it prevents overloading — one of the most important maritime safety standards ever created.",
  },
  {
    q: "How do I report a vessel emergency?",
    a: "In an emergency, contact your nearest MRCC (Maritime Rescue Coordination Centre) via VHF channel 16, or via GMDSS. OceanNav is not an emergency service — please contact the appropriate national coastguard authority immediately.",
  },
];

function FaqItem({ item, index }) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef(null);

  const toggle = () => {
    const el = bodyRef.current;
    if (!el) return;
    if (!open) {
      gsap.fromTo(el, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.4, ease: "power2.out" });
    } else {
      gsap.to(el, { height: 0, opacity: 0, duration: 0.3, ease: "power2.in" });
    }
    setOpen(!open);
  };

  return (
    <div
      className="overflow-hidden rounded-2xl transition-all duration-300"
      style={{
        background: open ? "rgba(14,165,233,0.07)" : "rgba(255,255,255,0.03)",
        border: open ? "1px solid rgba(14,165,233,0.25)" : "1px solid rgba(255,255,255,0.07)",
      }}
    >
      <button
        onClick={toggle}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <div className="flex items-start gap-4">
          <span
            className="mt-0.5 flex-shrink-0 text-[0.65rem] font-black"
            style={{ color: open ? "#38bdf8" : "rgba(255,255,255,0.25)" }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className="text-[0.9rem] font-bold leading-6"
            style={{ color: open ? "#fff" : "rgba(255,255,255,0.7)" }}
          >
            {item.q}
          </span>
        </div>
        <span
          className="flex-shrink-0 text-xl font-light transition-transform duration-300"
          style={{
            color: open ? "#38bdf8" : "rgba(255,255,255,0.3)",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          +
        </span>
      </button>

      <div ref={bodyRef} style={{ height: 0, overflow: "hidden" }}>
        <p className="px-6 pb-5 pt-0 text-[0.88rem] leading-8 text-white/45" style={{ paddingLeft: "calc(1.5rem + 2.5rem)" }}>
          {item.a}
        </p>
      </div>
    </div>
  );
}

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="relative overflow-hidden px-[7vw] py-28"
      style={{ background: "linear-gradient(180deg,#020814 0%,#020c1a 100%)" }}
    >
      {/* Glow orb */}
      <div
        className="pointer-events-none absolute left-0 top-1/2 h-[400px] w-[400px] -translate-y-1/2 opacity-10 blur-[100px]"
        style={{ background: "radial-gradient(circle,#0ea5e9,transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Heading */}
        <div className="mb-14 text-center">
          <span
            className="mb-4 inline-block rounded-full px-4 py-1 text-[0.68rem] font-bold uppercase tracking-[0.3em]"
            style={{
              background: "rgba(14,165,233,0.1)",
              border: "1px solid rgba(14,165,233,0.25)",
              color: "#38bdf8",
            }}
          >
            FAQ
          </span>
          <h2
            className="font-black tracking-tight text-white"
            style={{ fontSize: "clamp(2rem,4vw,3.5rem)" }}
          >
            Questions &{" "}
            <span
              style={{
                backgroundImage: "linear-gradient(90deg,#38bdf8,#fff,#67e8f9)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Answers
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[0.9rem] leading-8 text-white/40">
            Everything you need to know about maritime tracking, vessel data, and OceanNav.
          </p>
        </div>

        {/* FAQ list */}
        <div className="space-y-3">
          {faqs.map((item, i) => (
            <FaqItem key={i} item={item} index={i} />
          ))}
        </div>

        {/* CTA below */}
        <div
          className="mt-12 rounded-3xl p-8 text-center"
          style={{
            background: "rgba(14,165,233,0.06)",
            border: "1px solid rgba(14,165,233,0.2)",
          }}
        >
          <p className="mb-2 text-lg font-black text-white">Still have questions?</p>
          <p className="mb-6 text-[0.88rem] text-white/40">
            Our maritime intelligence team responds within 2 hours.
          </p>
          <button
            className="rounded-full px-8 py-3 text-[0.82rem] font-black uppercase tracking-[0.15em] text-white transition-all duration-200 hover:opacity-90 hover:scale-105"
            style={{
              background: "linear-gradient(90deg,#0ea5e9,#2563eb)",
              boxShadow: "0 0 20px rgba(14,165,233,0.4)",
            }}
          >
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}
