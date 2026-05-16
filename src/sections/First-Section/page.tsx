"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const images = [
  "/images/pexels-dmitry-romanoff-1151933996-35076581.jpg",
  "/images/pexels-izafi-29215510.jpg",
];

const cards = [
  {
    title: "Container Ships",
    desc: "Global cargo transport across oceans at scale.",
    icon: "🚢",
    color: "#0ea5e9",
  },
  {
    title: "Bulk Carriers",
    desc: "Heavy raw material transportation worldwide.",
    icon: "⚓",
    color: "#06b6d4",
  },
  {
    title: "Oil Tankers",
    desc: "Liquid cargo and fuel transport across seas.",
    icon: "🛢️",
    color: "#22d3ee",
  },
];

export default function SecondSection() {
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  /* Auto slider */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="operations"
      ref={sectionRef}
      className="relative overflow-hidden px-6 py-24 md:px-[7vw]"
      style={{ background: "linear-gradient(180deg,#020814 0%,#020c1a 100%)" }}
    >
      {/* Glow orbs */}
      <div
        className="pointer-events-none absolute left-0 top-0 h-[400px] w-[400px] opacity-15 blur-[120px]"
        style={{ background: "radial-gradient(circle,#0ea5e9,transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] opacity-10 blur-[120px]"
        style={{ background: "radial-gradient(circle,#2563eb,transparent 70%)" }}
      />

      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: "radial-gradient(rgba(14,165,233,0.2) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      {/* HERO GRID */}
      <div className="relative z-10 grid items-center gap-14 md:grid-cols-2">

        {/* IMAGE */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl"
          style={{
            border: "1px solid rgba(14,165,233,0.2)",
            boxShadow: "0 0 40px rgba(14,165,233,0.1)",
          }}
        >
          {images.map((img, index) => (
            <Image
              key={index}
              src={img}
              alt="Ship"
              fill
              priority
              className={`absolute object-cover transition-all duration-1000 ${
                current === index ? "scale-100 opacity-100" : "scale-110 opacity-0"
              }`}
            />
          ))}

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

          {/* Dots */}
          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  current === idx ? "w-8 bg-white" : "w-2 bg-white/40"
                }`}
              />
            ))}
          </div>

          {/* Live badge */}
          <div
            className="absolute left-4 top-4 flex items-center gap-2 rounded-full px-3 py-1.5"
            style={{
              background: "rgba(2,8,20,0.7)",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"
              style={{ boxShadow: "0 0 6px rgba(52,211,153,0.8)" }}
            />
            <span className="text-[0.65rem] font-bold uppercase tracking-widest text-white/70">Live AIS</span>
          </div>
        </div>

        {/* TEXT */}
        <div>
          <span
            className="mb-4 inline-block rounded-full px-4 py-1 text-[0.68rem] font-bold uppercase tracking-[0.3em]"
            style={{
              background: "rgba(14,165,233,0.1)",
              border: "1px solid rgba(14,165,233,0.25)",
              color: "#38bdf8",
            }}
          >
            Maritime System
          </span>

          <h2
            className="mt-4 font-black leading-tight text-white"
            style={{ fontSize: "clamp(2rem,4vw,3.8rem)" }}
          >
            Ships Loaded
            <br />
            <span
              style={{
                backgroundImage: "linear-gradient(90deg,#38bdf8,#fff,#67e8f9)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              At Sea
            </span>
          </h2>

          <p className="mt-6 max-w-lg text-[1rem] leading-8 text-white/45">
            Modern ships use advanced maritime systems, live GPS tracking,
            and smart cargo management to transport goods safely across
            the world.
          </p>

          {/* Stats */}
          <div className="mt-10 flex gap-6">
            {[
              { value: "24/7", label: "Tracking" },
              { value: "180+", label: "Countries" },
              { value: "50K+", label: "Ships" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl px-5 py-4 text-center"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <p
                  className="text-2xl font-black"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#38bdf8,#fff)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {stat.value}
                </p>
                <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-white/35">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CARDS */}
      <div className="relative z-10 mt-20">
        <h3
          className="mb-8 text-center text-xl font-extrabold"
          style={{
            backgroundImage: "linear-gradient(90deg,#38bdf8,#fff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Vessel Types
        </h3>

        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((card, i) => (
            <div
              key={i}
              className="rounded-3xl p-7 transition-all duration-300 hover:-translate-y-2"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(12px)",
                boxShadow: `0 0 0 0 ${card.color}`,
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 30px ${card.color}22`;
                (e.currentTarget as HTMLDivElement).style.borderColor = `${card.color}44`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.08)";
              }}
            >
              <div
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl"
                style={{
                  background: `${card.color}18`,
                  border: `1px solid ${card.color}33`,
                }}
              >
                {card.icon}
              </div>

              <h4 className="text-lg font-bold text-white">{card.title}</h4>
              <p className="mt-3 leading-7 text-white/45">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}