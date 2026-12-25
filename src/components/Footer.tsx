"use client";

import { BrandMark, ArrowUpRightIcon } from "./Icons";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "Hero Overview", href: "#overview" },
      { label: "Operations", href: "#operations" },
      { label: "Fleet Showcase", href: "#fleet-explorer" },
      { label: "Live Traffic Map", href: "#live-map" },
    ],
  },
  {
    title: "Intelligence",
    links: [
      { label: "Cargo Routes", href: "#routes" },
      { label: "Maritime Metrics", href: "#metrics" },
      { label: "History Timeline", href: "#history" },
      { label: "Documentation FAQ", href: "#faq" },
    ],
  },
  {
    title: "Standards",
    links: [
      { label: "SOLAS Convention", href: "#routes" },
      { label: "MARPOL Compliance", href: "#routes" },
      { label: "AIS Telemetry", href: "#live-map" },
      { label: "Plimsoll Load Line", href: "#faq" },
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    const id = href.slice(1);
    if (id === "overview") {
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { duration: 1.1 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -64, duration: 1.1 });
    } else {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 64,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-sky-200/10 bg-[#03070e]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/45 to-transparent" />
      <div className="pointer-events-none absolute inset-0 chart-grid opacity-40" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pb-10 pt-20 md:px-10">
        <div className="mb-16 grid gap-12 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-5">
            <a
              href="#overview"
              onClick={(e) => handleLink(e, "#overview")}
              className="inline-flex items-center gap-3 no-underline"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200/20 bg-sky-500/15 text-sky-300">
                <BrandMark size={20} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-semibold tracking-tight text-white">
                  Ocean<span className="text-sky-300">Nav</span>
                </span>
                <span className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-slate-400">
                  Global Maritime Intelligence
                </span>
              </div>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
              Unified vessel telemetry, predictive ETA modeling, and ocean route
              intelligence monitoring over 50,000 commercial ships across every
              shipping lane.
            </p>

            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-500/8 px-3.5 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-emerald-300">
                S-AIS Network Operational · 99.98%
              </span>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="mb-5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.22em] text-sky-300">
                  {col.title}
                </h4>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={(e) => handleLink(e, link.href)}
                        className="group inline-flex items-center gap-1 text-sm text-slate-400 no-underline transition-colors duration-200 hover:text-white"
                      >
                        {link.label}
                        <ArrowUpRightIcon
                          size={13}
                          className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-70"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {currentYear} OceanNav Maritime Intelligence. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-slate-400">
            <span>AIS · VHF Ch. 87B/88B</span>
            <span>SOLAS / IMO Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
