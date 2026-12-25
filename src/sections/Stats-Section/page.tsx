"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const metrics = [
  {
    value: 90,
    suffix: "%",
    label: "World trade volume carried by ocean freight",
    tag: "UNCTAD Index",
  },
  {
    value: 11,
    suffix: "B+",
    label: "Metric tons of seaborne cargo moved annually",
    tag: "Annual Tonnage",
  },
  {
    value: 50000,
    suffix: "+",
    label: "Commercial vessels tracked via AIS & S-AIS",
    tag: "Live Fleet",
  },
  {
    value: 800,
    suffix: "+",
    label: "Deep-water terminals monitored continuously",
    tag: "Port Network",
  },
];

const fleetShare = [
  { label: "Container Vessels", value: 82, color: "#38bdf8" },
  { label: "Dry Bulk Carriers", value: 68, color: "#7dd3fc" },
  { label: "Crude & Product Tankers", value: 54, color: "#0ea5e9" },
  { label: "LNG & Gas Carriers", value: 41, color: "#f59e0b" },
  { label: "Ro-Ro & Vehicle Carriers", value: 29, color: "#e8724a" },
];

export default function StatsDashboard() {
  const sectionRef = useRef<HTMLElement>(null);
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hasCountedRef = useRef(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Trigger eased numeric count-ups once
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 78%",
        once: true,
        onEnter: () => {
          if (hasCountedRef.current) return;
          hasCountedRef.current = true;
          metrics.forEach((m, i) => {
            const el = counterRefs.current[i];
            if (!el) return;
            const proxy = { val: 0 };
            gsap.to(proxy, {
              val: m.value,
              duration: 1.6,
              delay: i * 0.08,
              ease: "power3.out",
              onUpdate: () => {
                el.textContent = Math.round(proxy.val).toLocaleString();
              },
            });
          });
        },
      });

      gsap.from("[data-metric-card]", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      barRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: fleetShare[i].value / 100,
            duration: 1.15,
            delay: i * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="metrics"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-sky-200/8 bg-[#060d18] px-6 py-24 md:px-10 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 chart-grid opacity-35" />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="mb-14 max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-sky-400/70" />
            <span className="section-kicker">Industry Benchmarks</span>
          </div>
          <h2
            className="font-display font-semibold leading-[1.03] tracking-[-0.03em] text-white"
            style={{ fontSize: "clamp(2.2rem, 4vw, 3.5rem)" }}
          >
            The numbers behind{" "}
            <span className="text-gradient-maritime">global shipping.</span>
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* 2x2 KPI Bento */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {metrics.map((m, i) => (
              <div
                key={m.tag}
                data-metric-card
                className="panel panel-hover flex flex-col justify-between rounded-2xl p-7"
              >
                <span className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-sky-300/85">
                  {m.tag}
                </span>
                <div className="mt-6">
                  <div className="flex items-baseline gap-1">
                    <span
                      ref={(el) => {
                        counterRefs.current[i] = el;
                      }}
                      className="font-display text-4xl font-semibold tabular-nums tracking-tight text-white md:text-5xl"
                    >
                      0
                    </span>
                    <span className="font-display text-2xl font-semibold text-sky-300">
                      {m.suffix}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {m.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Fleet Composition Card */}
          <div
            data-metric-card
            className="panel flex flex-col justify-between rounded-2xl p-7 md:p-8 lg:col-span-5"
          >
            <div>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-display text-xl font-semibold text-white">
                  Fleet Utilization Index
                </h3>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-slate-500">
                  By Vessel Type
                </span>
              </div>
              <p className="text-sm leading-6 text-slate-400">
                Relative share of global active deadweight capacity monitored
                across commercial corridors.
              </p>

              <div className="mt-8 space-y-6">
                {fleetShare.map((bar, i) => (
                  <div key={bar.label}>
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-200">
                        {bar.label}
                      </span>
                      <span
                        className="font-mono tabular-nums"
                        style={{ color: bar.color }}
                      >
                        {bar.value}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        ref={(el) => {
                          barRefs.current[i] = el;
                        }}
                        className="h-full w-full origin-left rounded-full"
                        style={{
                          transform: "scaleX(0)",
                          background: `linear-gradient(90deg, ${bar.color}, #f8fafc)`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-white/8 pt-4 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-slate-500">
              <span>Global Baseline</span>
              <span>IMO / AIS Aggregate</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
