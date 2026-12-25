"use client";

import { useState } from "react";
import { PlusIcon, ArrowUpRightIcon, CheckCircleIcon } from "@/components/Icons";

const faqs = [
  {
    q: "What is AIS and how does OceanNav ingest vessel signals?",
    a: "AIS (Automatic Identification System) is a tracking transponder mandatory on vessels over 300 gross tons. Ships broadcast position, speed, heading, and identity via VHF every 2–10 seconds. We fuse terrestrial coastal antennas with low-Earth-orbit satellite S-AIS receivers for uninterrupted global coverage.",
  },
  {
    q: "How accurate is real-time vessel positioning?",
    a: "Coastal AIS telemetry is accurate within roughly 10 meters and refreshes every 2 seconds. Across open ocean beyond VHF range, satellite S-AIS maintains continuous coverage with refresh windows averaging 6 minutes.",
  },
  {
    q: "Which commercial vessel classes are monitored?",
    a: "Every IMO-regulated vessel carrying AIS is indexed — including ultra-large container ships, bulk carriers, crude and product tankers, LNG carriers, RoRo car carriers, offshore support vessels, and oceanographic research ships.",
  },
  {
    q: "How are port arrival estimates (ETA) calculated?",
    a: "ETAs blend historical vessel speed profiles, live meteorological and ocean current models from NOAA and ECMWF, and berth congestion metrics across 800+ major terminals to keep forecasts accurate within ±2 hours for 92% of voyages.",
  },
  {
    q: "Can we integrate OceanNav feeds into internal logistics software?",
    a: "Yes. REST and WebSocket APIs deliver structured JSON and GeoJSON streams compatible with NMEA 2000, S-100, and enterprise ERP/TMS pipelines, backed by up to 10 years of historical voyage archives.",
  },
  {
    q: "What is the purpose of the Plimsoll Load Line?",
    a: "The Plimsoll Line is a hull mark indicating the maximum legal loading depth across varying ocean densities and seasonal conditions, preventing overloading and safeguarding vessel buoyancy.",
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [contactSent, setContactSent] = useState(false);

  return (
    <section
      id="faq"
      className="relative overflow-hidden border-t border-sky-200/8 bg-[#060d18] px-6 py-24 md:px-10 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 chart-grid opacity-30" />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-sky-400/70" />
                <span className="section-kicker">Knowledge Base</span>
              </div>
              <h2
                className="font-display font-semibold leading-[1.03] tracking-[-0.03em] text-white"
                style={{ fontSize: "clamp(2.2rem, 3.8vw, 3.3rem)" }}
              >
                Frequently asked{" "}
                <span className="text-gradient-maritime">questions.</span>
              </h2>
              <p className="mt-5 max-w-md text-[0.95rem] leading-8 text-slate-400">
                Technical details on AIS telemetry, ETA accuracy, API
                integration, and international maritime safety standards.
              </p>

              {/* Compact Support Card */}
              <div className="panel mt-10 rounded-2xl p-6">
                <p className="font-display text-base font-semibold text-white">
                  Need fleet-specific integration details?
                </p>
                <p className="mt-1.5 text-sm leading-6 text-slate-400">
                  Our maritime operations engineers respond within two hours on
                  business days.
                </p>
                {contactSent ? (
                  <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-300">
                    <CheckCircleIcon size={15} />
                    Operations ticket queued — ops@oceannav.io
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setContactSent(true)}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#040911] transition-colors hover:bg-sky-300"
                  >
                    Contact Operations
                    <ArrowUpRightIcon size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="space-y-3 lg:col-span-7">
            {faqs.map((item, i) => {
              const isOpen = openIdx === i;
              const panelId = `faq-panel-${i}`;
              return (
                <div
                  key={item.q}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-sky-300/35 bg-[#0a1628]/90"
                      : "border-white/8 bg-[#07101d]/75 hover:border-white/18"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-400"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`mt-1 font-mono text-[0.66rem] tabular-nums ${
                          isOpen ? "text-sky-300" : "text-slate-500"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-display text-[0.98rem] font-medium leading-6 ${
                          isOpen ? "text-white" : "text-slate-200"
                        }`}
                      >
                        {item.q}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-45 text-sky-300" : "text-slate-400"
                      }`}
                    >
                      <PlusIcon size={18} />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 pl-14 text-sm leading-7 text-slate-400">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
