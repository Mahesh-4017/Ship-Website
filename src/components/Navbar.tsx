"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { BrandMark, CloseIcon, ArrowUpRightIcon } from "./Icons";

const navLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Operations", href: "#operations" },
  { label: "Fleet", href: "#fleet" },
  { label: "Routes", href: "#routes" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Overview");
  const [portalOpen, setPortalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);

      let current = navLinks[0].label;
      for (const link of navLinks) {
        const el = document.getElementById(link.href.slice(1));
        if (el && el.getBoundingClientRect().top <= 160) {
          current = link.label;
        }
      }
      setActiveLink(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPortalOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const scrollToHref = useCallback((href: string) => {
    setMenuOpen(false);
    if (href === "#" || href === "#overview") {
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { duration: 1.1 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const el = document.getElementById(href.slice(1));
    if (!el) return;

    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -72, duration: 1.1 });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      scrollToHref(href);
    },
    [scrollToHref]
  );

  const handlePortalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[999] px-4 pt-4 md:px-6 md:pt-5">
        <nav
          aria-label="Primary"
          className={`pointer-events-auto mx-auto flex h-14 max-w-[1160px] items-center justify-between rounded-full border pl-2.5 pr-2 transition-all duration-500 ${
            scrolled
              ? "border-sky-200/18 bg-[#050c18]/88 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-2xl"
              : "border-white/18 bg-[#06101e]/62 shadow-[0_12px_38px_-14px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl"
          }`}
        >
          {/* Logo */}
          <Link
            href="#overview"
            onClick={(e) => handleNavClick(e, "#overview")}
            className="group flex shrink-0 items-center gap-2.5 pl-1.5 pr-3 no-underline"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#040911] transition-transform duration-300 group-hover:scale-105">
              <BrandMark size={16} />
            </span>
            <span className="font-display text-[0.95rem] font-semibold tracking-[-0.02em] text-white">
              Ocean<span className="font-normal text-sky-300">Nav</span>
            </span>
          </Link>

          {/* Center navigation links — clean, unboxed, airy */}
          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => {
              const isActive = activeLink === link.label;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative py-1 text-[0.8rem] font-medium tracking-[0.01em] no-underline transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-slate-300/75 hover:text-white"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-sky-300 transition-all duration-300 ${
                      isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="hidden shrink-0 items-center gap-4 md:flex">
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setEmail("");
                setPortalOpen(true);
              }}
              className="text-[0.78rem] font-medium text-slate-300/85 transition-colors hover:text-white"
            >
              Access
            </button>

            <button
              type="button"
              onClick={() => scrollToHref("#live-map")}
              className="inline-flex h-9 items-center gap-2 rounded-full bg-white px-4 text-[0.76rem] font-semibold tracking-[0.01em] text-[#040911] transition-all duration-200 hover:bg-sky-200"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Live Map
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 md:hidden"
            onClick={() => setMenuOpen((p) => !p)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <div className="flex w-4 flex-col gap-[5px]">
              <span
                className={`block h-[1.5px] w-full rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? "translate-y-[3.25px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-full rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? "-translate-y-[3.25px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </nav>

        {/* Mobile floating glass drawer */}
        <div
          className={`pointer-events-auto mx-auto mt-2.5 max-w-[1160px] overflow-hidden rounded-3xl border border-white/15 bg-[#050c18]/92 shadow-2xl shadow-black/60 backdrop-blur-2xl transition-all duration-300 md:hidden ${
            menuOpen
              ? "max-h-[380px] translate-y-0 opacity-100"
              : "pointer-events-none max-h-0 -translate-y-2 border-transparent opacity-0"
          }`}
        >
          <div className="flex flex-col px-5 pb-5 pt-2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.label;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`flex items-center justify-between border-b border-white/[0.07] py-3.5 text-[0.9rem] font-medium no-underline transition-colors ${
                    isActive ? "text-white" : "text-slate-300/80"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                  )}
                </Link>
              );
            })}

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setSubmitted(false);
                  setEmail("");
                  setPortalOpen(true);
                }}
                className="rounded-full border border-white/15 py-2.5 text-[0.78rem] font-medium text-slate-200 transition-colors hover:bg-white/5"
              >
                Access
              </button>
              <button
                type="button"
                onClick={() => scrollToHref("#live-map")}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white py-2.5 text-[0.78rem] font-semibold text-[#040911]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live Map
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Access request modal */}
      {portalOpen && (
        <div
          className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#02050a]/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="access-modal-title"
          onClick={() => setPortalOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-sky-200/15 bg-[#07101d] p-7 shadow-2xl shadow-black/70"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPortalOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/8 hover:text-white"
            >
              <CloseIcon size={16} />
            </button>

            <span className="section-kicker">Enterprise Portal</span>
            <h3
              id="access-modal-title"
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-white"
            >
              Request Platform Access
            </h3>

            {submitted ? (
              <div className="mt-5 rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-4">
                <p className="text-sm font-medium text-emerald-200">
                  Request logged for {email}.
                </p>
                <p className="mt-1.5 text-xs leading-5 text-slate-300">
                  Our maritime operations desk sends sandbox API keys and live
                  S-AIS preview credentials within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setPortalOpen(false)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-emerald-200"
                >
                  Return to overview <ArrowUpRightIcon size={14} />
                </button>
              </div>
            ) : (
              <form onSubmit={handlePortalSubmit} className="mt-4 space-y-4">
                <p className="text-sm leading-6 text-slate-400">
                  Get API access to live vessel telemetry, port congestion
                  forecasts, and 10-year historical AIS archives.
                </p>
                <div>
                  <label
                    htmlFor="work-email"
                    className="mb-1.5 block font-mono text-[0.68rem] uppercase tracking-[0.16em] text-slate-400"
                  >
                    Work Email
                  </label>
                  <input
                    id="work-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ops@company.com"
                    className="w-full rounded-xl border border-white/12 bg-[#040911] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                  />
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-semibold text-[#040911] transition-colors hover:bg-sky-200"
                >
                  Request Sandbox Key
                  <ArrowUpRightIcon size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
