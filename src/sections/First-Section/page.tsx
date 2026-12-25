"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  RadarIcon,
  LayersIcon,
  CompassIcon,
  ArrowRightIcon,
} from "@/components/Icons";

gsap.registerPlugin(ScrollTrigger);

const slides = [
  {
    src: "/images/pexels-dmitry-romanoff-1151933996-35076581.jpg",
    alt: "Bulk carrier vessel BELMONT Egersund docked during cargo crane operations",
    vessel: "BELMONT · Egersund",
    type: "Bulk Carrier · Port Berth",
    coords: "35.6192° N · 139.7785° E",
  },
  {
    src: "/images/pexels-izafi-29215510.jpg",
    alt: "Cargo vessel ELIF S underway on calm deep blue ocean waters",
    vessel: "ELIF S",
    type: "General Cargo · Underway",
    coords: "40.9614° N · 28.9795° E",
  },
];

const capabilities = [
  {
    icon: RadarIcon,
    title: "Continuous AIS Telemetry",
    desc: "Coastal VHF and satellite S-AIS receivers track heading, speed, and draught in real time across open ocean.",
  },
  {
    icon: LayersIcon,
    title: "Intelligent Cargo Balancing",
    desc: "Stowage sequencing synchronizes crane lifts, container weight distribution, and hull stability margins.",
  },
  {
    icon: CompassIcon,
    title: "Adaptive Weather Routing",
    desc: "Dynamic route guidance ingests wave height, swell, and storm cells to reduce fuel burn and passage risk.",
  },
];

export default function OperationsSection() {
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-ops-reveal]", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeSlide = slides[current];

  return (
    <section
      id="operations"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#040911] px-6 py-24 md:px-10 md:py-32"
    >
      {/* Subtle architectural background */}
      <div className="pointer-events-none absolute inset-0 chart-grid opacity-50" />
      <div
        className="pointer-events-none absolute -left-40 top-16 h-[420px] w-[420px] rounded-full opacity-20 blur-[130px]"
        style={{ background: "radial-gradient(circle, #0284c7, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Editorial Hero Split */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left copy */}
          <div className="lg:col-span-5">
            <div data-ops-reveal className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-sky-400/70" />
              <span className="section-kicker">Maritime Operations</span>
            </div>

            <h2
              data-ops-reveal
              className="font-display font-semibold leading-[1.03] tracking-[-0.03em] text-white"
              style={{ fontSize: "clamp(2.2rem, 4.2vw, 3.75rem)" }}
            >
              Vessels engineered for{" "}
              <span className="text-gradient-maritime">precision at sea.</span>
            </h2>

            <p
              data-ops-reveal
              className="mt-6 max-w-lg text-[0.98rem] leading-8 text-slate-400"
            >
              Modern commercial fleets combine satellite navigation, automated
              stowage telemetry, and live port coordination to move billions of
              tons of freight reliably across every ocean basin.
            </p>

            {/* Clean inline metrics */}
            <div
              data-ops-reveal
              className="mt-10 grid grid-cols-3 gap-6 border-t border-sky-200/12 pt-8"
            >
              {[
                { value: "24/7", label: "Monitoring" },
                { value: "180+", label: "Countries" },
                { value: "99.9%", label: "AIS Uptime" },
              ].map((m) => (
                <div key={m.label}>
                  <p className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                    {m.value}
                  </p>
                  <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-slate-400">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            <div data-ops-reveal className="mt-9">
              <a
                href="#fleet-explorer"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById("fleet-explorer");
                  if (!el) return;
                  if (window.__lenis) {
                    window.__lenis.scrollTo(el, { offset: -64, duration: 1.05 });
                  } else {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="group inline-flex items-center gap-2 text-sm font-medium text-sky-300 no-underline transition-colors hover:text-sky-200"
              >
                Explore vessel classes
                <ArrowRightIcon
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>

          {/* Right photography showcase */}
          <div data-ops-reveal className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-sky-200/15 bg-[#07101d] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                {slides.map((slide, idx) => (
                  <Image
                    key={slide.src}
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className={`object-cover transition-all duration-1000 ease-out ${
                      current === idx
                        ? "scale-100 opacity-100"
                        : "scale-105 opacity-0"
                    }`}
                    priority={idx === 0}
                  />
                ))}

                {/* Subtle bottom gradient for caption */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040911]/90 via-transparent to-[#040911]/25" />

                {/* Live indicator */}
                <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-[#040911]/65 px-3 py-1.5 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  <span className="font-mono text-[0.63rem] uppercase tracking-[0.18em] text-slate-100">
                    Field Capture · AIS Verified
                  </span>
                </div>

                {/* Bottom telemetry bar */}
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 md:p-6">
                  <div>
                    <p className="font-display text-lg font-semibold text-white">
                      {activeSlide.vessel}
                    </p>
                    <p className="mt-0.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-slate-300/85">
                      {activeSlide.type} · {activeSlide.coords}
                    </p>
                  </div>

                  {/* Controls */}
                  <div className="flex items-center gap-2">
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCurrent(idx)}
                        aria-label={`View slide ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          current === idx
                            ? "w-8 bg-sky-300"
                            : "w-2.5 bg-white/35 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core Operational Pillars */}
        <div className="mt-20 grid gap-5 md:grid-cols-3">
          {capabilities.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                data-ops-reveal
                className="panel panel-hover group rounded-2xl p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-300/20 bg-sky-400/10 text-sky-300 transition-colors duration-300 group-hover:border-sky-300/40 group-hover:bg-sky-400/15">
                    <Icon size={20} />
                  </div>
                  <span className="font-mono text-[0.68rem] tracking-[0.16em] text-slate-500">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-slate-400">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
