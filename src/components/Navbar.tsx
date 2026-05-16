"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Overview",   href: "#overview"   },
  { label: "Operations", href: "#operations" },
  { label: "Fleet",      href: "#fleet"      },
  { label: "Routes",     href: "#routes"     },
  { label: "Safety",     href: "#safety"     },
];

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [activeLink, setActiveLink] = useState("Overview");
  const [scrollProgress, setScrollProgress] = useState(0);
  const navRef = useRef<HTMLElement>(null);

  /* ── scroll state ── */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrolled(y > 40);
      setScrollProgress(maxScroll > 0 ? (y / maxScroll) * 100 : 0);

      /* active section detection */
      const sectionIds = navLinks.map(l => l.href.replace("#", ""));
      let current = navLinks[0].label;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 120) current = navLinks.find(l => l.href === `#${id}`)!.label;
        }
      }
      setActiveLink(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── smooth scroll ── */
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setMenuOpen(false);

      if (href === "#") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const id = href.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        const offset = 80; // navbar height
        const top =
          el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    },
    []
  );

  /* ── nav background ── */
  // 70% transparent + 30% ocean color blend based on scroll
  const navBg = scrolled
    ? `rgba(0, 60, 120, 0.30)` // 30% ocean blue tint
    : `rgba(0, 0, 0, 0.0)`;

  return (
    <nav
      ref={navRef}
      className="fixed left-0 right-0 top-0 z-[999] transition-all duration-500"
      style={{
        background: navBg,
        backdropFilter: scrolled ? "blur(20px) saturate(1.8)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px) saturate(1.8)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.10)"
          : "none",
      }}
    >
      {/* ── Scroll progress bar ── */}
      <div
        className="absolute left-0 top-0 h-[2px] transition-all duration-100"
        style={{
          width: `${scrollProgress}%`,
          background: "linear-gradient(90deg, #67e8f9, #0ea5e9, #2563eb)",
          boxShadow: "0 0 8px rgba(14,165,233,0.6)",
          opacity: scrolled ? 1 : 0,
        }}
      />

      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10">

        {/* Logo */}
        <Link
          href="#"
          onClick={e => handleNavClick(e, "#")}
          className="flex items-center gap-3 no-underline"
        >
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl text-lg"
            style={{
              background: "linear-gradient(135deg,#0ea5e9,#2563eb)",
              boxShadow: "0 0 16px rgba(14,165,233,0.4)",
            }}
          >
            ⚓
          </div>
          <span className="text-[1.1rem] font-black tracking-tight text-white">
            Ocean<span style={{ color: "#67e8f9" }}>Nav</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map(link => {
            const isActive = activeLink === link.label;
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={e => handleNavClick(e, link.href)}
                className="relative px-4 py-2 text-[0.78rem] font-bold uppercase tracking-[0.12em] no-underline transition-all duration-200"
                style={{ color: isActive ? "#fff" : "rgba(255,255,255,0.55)" }}
              >
                {/* active pill bg */}
                {isActive && (
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: "rgba(255,255,255,0.12)",
                      border: "1px solid rgba(255,255,255,0.18)",
                    }}
                  />
                )}

                {/* active bottom dot */}
                {isActive && (
                  <span
                    className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full"
                    style={{
                      background: "#67e8f9",
                      boxShadow: "0 0 6px #67e8f9",
                    }}
                  />
                )}

                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </div>

        {/* CTA buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            className="rounded-full px-5 py-2 text-[0.75rem] font-bold uppercase tracking-[0.12em] transition-all duration-200"
            style={{
              color: "rgba(255,255,255,0.65)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.color = "#fff";
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "rgba(255,255,255,0.3)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.color =
                "rgba(255,255,255,0.65)";
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "rgba(255,255,255,0.12)";
            }}
          >
            Sign In
          </button>

          <button
            className="rounded-full px-5 py-2 text-[0.75rem] font-bold uppercase tracking-[0.12em] text-white transition-all duration-200 hover:opacity-90 hover:scale-105"
            style={{
              background: "linear-gradient(90deg,#0ea5e9,#2563eb)",
              boxShadow: "0 0 16px rgba(14,165,233,0.4)",
            }}
          >
            Live Tracker
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMenuOpen(p => !p)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map(i => (
            <span
              key={i}
              className="block h-0.5 w-6 rounded-full bg-white transition-all duration-300"
              style={{
                opacity:   menuOpen && i === 1 ? 0 : 1,
                transform:
                  menuOpen && i === 0
                    ? "rotate(45deg) translate(4px,4px)"
                    : menuOpen && i === 2
                    ? "rotate(-45deg) translate(4px,-4px)"
                    : "none",
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="overflow-hidden transition-all duration-300 md:hidden"
        style={{ maxHeight: menuOpen ? "420px" : "0px" }}
      >
        <div
          className="flex flex-col px-6 pb-6 pt-2"
          style={{
            background: "rgba(0,20,60,0.92)",
            backdropFilter: "blur(20px)",
            borderTop: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {navLinks.map(link => {
            const isActive = activeLink === link.label;
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={e => handleNavClick(e, link.href)}
                className="flex items-center justify-between border-b py-3.5 text-[0.85rem] font-bold uppercase tracking-[0.12em] no-underline transition-colors"
                style={{
                  borderColor: "rgba(255,255,255,0.07)",
                  color: isActive ? "#67e8f9" : "rgba(255,255,255,0.55)",
                }}
              >
                {link.label}
                {isActive && (
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      background: "#67e8f9",
                      boxShadow: "0 0 6px #67e8f9",
                    }}
                  />
                )}
              </Link>
            );
          })}

          <div className="mt-5 flex flex-col gap-3">
            <button
              className="rounded-full border py-3 text-[0.8rem] font-bold uppercase tracking-[0.12em]"
              style={{
                borderColor: "rgba(255,255,255,0.15)",
                color: "rgba(255,255,255,0.65)",
              }}
            >
              Sign In
            </button>
            <button
              className="rounded-full py-3 text-[0.8rem] font-bold uppercase tracking-[0.12em] text-white"
              style={{
                background: "linear-gradient(90deg,#0ea5e9,#2563eb)",
                boxShadow: "0 0 16px rgba(14,165,233,0.3)",
              }}
            >
              Live Tracker
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}