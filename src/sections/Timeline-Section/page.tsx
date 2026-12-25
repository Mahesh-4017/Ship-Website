"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnchorIcon,
  ContainerIcon,
  SatelliteIcon,
  RadarIcon,
  CpuIcon,
  CompassIcon,
} from "@/components/Icons";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    year: "1950s",
    title: "Steam & Manual Charts",
    desc: "Conventional break-bulk freighters relied on celestial sextants, paper nautical charts, and manual radio logs.",
    icon: AnchorIcon,
  },
  {
    year: "1970s",
    title: "ISO Containerization",
    desc: "Standardized steel containers unified sea, rail, and road transport, dramatically compressing port turnaround.",
    icon: ContainerIcon,
  },
  {
    year: "1990s",
    title: "Satellite GPS Navigation",
    desc: "Global positioning replaced dead reckoning with continuous meter-level routing accuracy across open oceans.",
    icon: SatelliteIcon,
  },
  {
    year: "2000s",
    title: "Global AIS Mandate",
    desc: "SOLAS required commercial vessels over 300 GT to broadcast live position, course, and identity transponders.",
    icon: RadarIcon,
  },
  {
    year: "2010s",
    title: "Predictive Fleet Analytics",
    desc: "IoT engine telemetry, weather modeling, and big-data platforms brought ETA precision and fuel optimization.",
    icon: CpuIcon,
  },
  {
    year: "Today",
    title: "Autonomous Intelligence",
    desc: "AI-assisted bridge systems, zero-emission dual-fuel hulls, and satellite S-AIS mesh coverage span the globe.",
    icon: CompassIcon,
  },
];

export default function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll-scrubbed progress line down the center spine
      if (spineRef.current && trackRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 72%",
              end: "bottom 72%",
              scrub: 0.4,
            },
          }
        );
      }

      const items = gsap.utils.toArray<HTMLElement>("[data-timeline-item]");
      items.forEach((item, i) => {
        gsap.from(item, {
          y: 36,
          x: i % 2 === 0 ? -24 : 24,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 84%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="history"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-sky-200/8 bg-[#040911] px-6 py-24 md:px-10 md:py-32"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-12 blur-[140px]"
        style={{ background: "radial-gradient(circle, #0284c7, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="mx-auto mb-20 max-w-2xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-sky-400/70" />
            <span className="section-kicker">Maritime Evolution</span>
            <span className="h-px w-8 bg-sky-400/70" />
          </div>
          <h2
            className="font-display font-semibold leading-[1.03] tracking-[-0.03em] text-white"
            style={{ fontSize: "clamp(2.2rem, 4vw, 3.5rem)" }}
          >
            Seven decades of{" "}
            <span className="text-gradient-maritime">ocean innovation.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[0.96rem] leading-8 text-slate-400">
            From sextants and paper logs to satellite-linked autonomous routing
            and real-time global visibility.
          </p>
        </div>

        {/* Scroll-linked Spine Timeline */}
        <div ref={trackRef} className="relative mx-auto max-w-4xl">
          {/* Background track */}
          <div className="absolute bottom-0 left-[19px] top-0 w-[2px] bg-white/[0.08] md:left-1/2 md:-translate-x-1/2" />
          {/* Animated progress fill */}
          <div
            ref={spineRef}
            className="absolute bottom-0 left-[19px] top-0 w-[2px] origin-top bg-gradient-to-b from-sky-400 via-sky-300 to-[#e8724a] md:left-1/2 md:-translate-x-1/2"
            style={{ transform: "scaleY(0)" }}
          />

          <div className="flex flex-col gap-10 md:gap-12">
            {milestones.map((item, i) => {
              const Icon = item.icon;
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={item.year}
                  data-timeline-item
                  className={`relative flex items-start gap-6 md:items-center ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Node marker */}
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sky-300/35 bg-[#07101d] text-sky-300 shadow-[0_0_0_6px_rgba(4,9,17,1)] md:order-2">
                    <Icon size={17} />
                  </div>

                  {/* Card */}
                  <div
                    className={`panel panel-hover flex-1 rounded-2xl p-6 md:w-[calc(50%-2.5rem)] ${
                      isLeft ? "md:order-1 md:text-right" : "md:order-3 md:text-left"
                    }`}
                  >
                    <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.2em] text-sky-300">
                      {item.year}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">
                      {item.desc}
                    </p>
                  </div>

                  {/* Opposite spacer on desktop */}
                  <div
                    className={`hidden flex-1 md:block ${
                      isLeft ? "md:order-3" : "md:order-1"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
