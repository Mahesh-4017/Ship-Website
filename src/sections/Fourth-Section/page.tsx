"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  RulerIcon,
  ShieldIcon,
  RadarIcon,
  LeafIcon,
  ArrowRightIcon,
} from "@/components/Icons";

gsap.registerPlugin(ScrollTrigger);

const portSteps = [
  {
    step: "01",
    title: "Cargo Booking",
    desc: "Shippers reserve container slots via freight forwarders or carriers weeks prior to cutoff.",
  },
  {
    step: "02",
    title: "Terminal Gate-In",
    desc: "Intermodal rail and drayage deliver containers for scanning, weighing, and yard placement.",
  },
  {
    step: "03",
    title: "Crane Loading",
    desc: "Ship-to-shore gantry cranes load bays in sequence to preserve vessel trim and stability.",
  },
  {
    step: "04",
    title: "Ocean Passage",
    desc: "Optimized routing tracks weather fronts, currents, and coastal traffic separation schemes.",
  },
  {
    step: "05",
    title: "Discharge & Clear",
    desc: "Destination terminals unload, clear customs manifests, and dispatch inland deliveries.",
  },
];

const regulations = [
  {
    title: "Plimsoll Load Line",
    code: "LL-1966",
    desc: "Hull waterline reference defining safe maximum loading depth across ocean salinity zones.",
    icon: RulerIcon,
  },
  {
    title: "SOLAS Convention",
    code: "IMO-74",
    desc: "International treaty establishing structural, lifesaving, and navigation safety baselines.",
    icon: ShieldIcon,
  },
  {
    title: "AIS Mandate",
    code: "VHF-AIS",
    desc: "Automatic transponder broadcasts sharing live position, MMSI, course, and speed globally.",
    icon: RadarIcon,
  },
  {
    title: "MARPOL Protocol",
    code: "ANNEX I–VI",
    desc: "Global emissions, ballast water, and discharge limits protecting marine ecosystems.",
    icon: LeafIcon,
  },
];

const routes = [
  {
    corridor: "Trans-Pacific",
    from: "Shanghai",
    to: "Los Angeles",
    distance: "10,000 nm",
    transit: "14 days",
    cargo: "Electronics",
    status: "Active",
  },
  {
    corridor: "Trans-Atlantic",
    from: "Rotterdam",
    to: "New York",
    distance: "3,200 nm",
    transit: "7 days",
    cargo: "Machinery",
    status: "Active",
  },
  {
    corridor: "Asia–Gulf",
    from: "Singapore",
    to: "Dubai",
    distance: "3,500 nm",
    transit: "8 days",
    cargo: "Petrochemicals",
    status: "Active",
  },
  {
    corridor: "South Atlantic",
    from: "Santos",
    to: "Hamburg",
    distance: "5,900 nm",
    transit: "12 days",
    cargo: "Agricultural Bulk",
    status: "Scheduled",
  },
  {
    corridor: "Oceania–Asia",
    from: "Sydney",
    to: "Singapore",
    distance: "3,400 nm",
    transit: "9 days",
    cargo: "Minerals & LNG",
    status: "Active",
  },
];

export default function OceanEconomySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-route-reveal]", {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from("[data-step-card]", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "[data-step-grid]",
          start: "top 84%",
          once: true,
        },
      });

      gsap.from("[data-reg-card]", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "[data-reg-grid]",
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#040911] px-6 py-24 md:px-10 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 chart-grid opacity-45" />
      <div
        className="pointer-events-none absolute -right-40 top-20 h-[480px] w-[480px] rounded-full opacity-15 blur-[130px]"
        style={{ background: "radial-gradient(circle, #0ea5e9, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="mb-16 max-w-2xl">
          <div data-route-reveal className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-sky-400/70" />
            <span className="section-kicker">Global Ocean Economy</span>
          </div>
          <h2
            data-route-reveal
            className="font-display font-semibold leading-[1.03] tracking-[-0.03em] text-white"
            style={{ fontSize: "clamp(2.2rem, 4.2vw, 3.75rem)" }}
          >
            From berth to open sea,{" "}
            <span className="text-gradient-maritime">every stage aligned.</span>
          </h2>
          <p
            data-route-reveal
            className="mt-5 text-[0.98rem] leading-8 text-slate-400"
          >
            Global shipping relies on synchronized terminal choreography,
            international safety conventions, and high-frequency ocean trade
            corridors operating around the clock.
          </p>
        </div>

        {/* 5-Stage Horizontal Port Workflow */}
        <div className="mb-24">
          <div className="mb-7 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-white">
              Port Operations Lifecycle
            </h3>
            <span className="hidden font-mono text-[0.66rem] uppercase tracking-[0.2em] text-slate-500 sm:inline">
              5 Sequential Stages
            </span>
          </div>

          <div
            data-step-grid
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
          >
            {portSteps.map((item, idx) => (
              <div
                key={item.step}
                data-step-card
                className="panel panel-hover relative flex flex-col rounded-2xl p-6"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-xs font-medium tracking-[0.14em] text-sky-300">
                    {item.step}
                  </span>
                  {idx < portSteps.length - 1 && (
                    <ArrowRightIcon
                      size={14}
                      className="hidden text-slate-600 lg:block"
                    />
                  )}
                </div>
                <h4 className="font-display text-base font-semibold text-white">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-[0.84rem] leading-6 text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Regulatory Standards */}
        <div className="mb-24">
          <div className="mb-7 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-white">
              Maritime Safety &amp; Governance
            </h3>
            <span className="hidden font-mono text-[0.66rem] uppercase tracking-[0.2em] text-slate-500 sm:inline">
              IMO Framework
            </span>
          </div>

          <div
            data-reg-grid
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {regulations.map((reg) => {
              const Icon = reg.icon;
              return (
                <div
                  key={reg.title}
                  data-reg-card
                  className="panel panel-hover group rounded-2xl p-6"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-300/20 bg-sky-400/10 text-sky-300 transition-colors group-hover:border-sky-300/40">
                      <Icon size={18} />
                    </div>
                    <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[0.62rem] tracking-[0.14em] text-slate-400">
                      {reg.code}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-semibold text-white">
                    {reg.title}
                  </h4>
                  <p className="mt-2 text-[0.84rem] leading-6 text-slate-400">
                    {reg.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Major Cargo Corridors Ledger */}
        <div>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                Primary Ocean Trade Corridors
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                High-volume deep-sea shipping lanes monitored continuously.
              </p>
            </div>
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-slate-500">
              Updated 24/7 UTC
            </span>
          </div>

          <div className="panel overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-sky-200/10 bg-white/[0.02]">
                    <th className="px-6 py-4 font-mono text-[0.66rem] font-medium uppercase tracking-[0.18em] text-slate-400">
                      Corridor
                    </th>
                    <th className="px-6 py-4 font-mono text-[0.66rem] font-medium uppercase tracking-[0.18em] text-slate-400">
                      Origin → Destination
                    </th>
                    <th className="px-6 py-4 font-mono text-[0.66rem] font-medium uppercase tracking-[0.18em] text-slate-400">
                      Distance
                    </th>
                    <th className="px-6 py-4 font-mono text-[0.66rem] font-medium uppercase tracking-[0.18em] text-slate-400">
                      Est. Transit
                    </th>
                    <th className="px-6 py-4 font-mono text-[0.66rem] font-medium uppercase tracking-[0.18em] text-slate-400">
                      Primary Cargo
                    </th>
                    <th className="px-6 py-4 text-right font-mono text-[0.66rem] font-medium uppercase tracking-[0.18em] text-slate-400">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {routes.map((r) => (
                    <tr
                      key={r.corridor}
                      className="transition-colors duration-200 hover:bg-sky-400/[0.04]"
                    >
                      <td className="px-6 py-4 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-sky-300">
                        {r.corridor}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2.5 text-sm font-medium text-white">
                          <span>{r.from}</span>
                          <span className="h-px w-5 bg-sky-400/50" />
                          <span>{r.to}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono text-[0.8rem] tabular-nums text-slate-300">
                        {r.distance}
                      </td>
                      <td className="px-6 py-4 font-mono text-[0.8rem] tabular-nums text-slate-300">
                        {r.transit}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-300">
                        {r.cargo}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.63rem] uppercase tracking-[0.14em] ${
                            r.status === "Active"
                              ? "border border-emerald-400/25 bg-emerald-500/10 text-emerald-300"
                              : "border border-amber-400/25 bg-amber-500/10 text-amber-200"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              r.status === "Active"
                                ? "bg-emerald-400"
                                : "bg-amber-300"
                            }`}
                          />
                          {r.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
