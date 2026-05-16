"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const columns = [
    {
      title: "Platform",
      links: ["Live Tracker", "Fleet Analytics", "Port Directory", "Route Planner"],
    },
    {
      title: "Intelligence",
      links: ["AIS Data", "Weather Routing", "Cargo Intelligence", "Safety Reports"],
    },
    {
      title: "Company",
      links: ["About Us", "Careers", "Press", "Contact"],
    },
  ];

  const socials = ["𝕏", "in", "📡", "⚓"];

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #020814 0%, #030f1f 100%)" }}
    >
      {/* Top glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2"
        style={{ background: "linear-gradient(90deg, transparent, rgba(14,165,233,0.5), transparent)" }}
      />

      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(rgba(14,165,233,0.15) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 py-20 md:px-10">

        {/* Top row */}
        <div className="mb-16 grid gap-12 md:grid-cols-4">

          {/* Brand */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl text-xl"
                style={{
                  background: "linear-gradient(135deg, #0ea5e9, #2563eb)",
                  boxShadow: "0 0 20px rgba(14,165,233,0.4)",
                }}
              >
                ⚓
              </div>
              <span className="text-[1.1rem] font-black text-white">
                Ocean<span className="text-cyan-400">Nav</span>
              </span>
            </div>
            <p className="mb-6 text-[0.85rem] leading-7 text-white/40">
              The world's most advanced maritime intelligence platform. Tracking
              50,000+ vessels across every ocean, every second.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {socials.map((s, i) => (
                <button
                  key={i}
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-sm text-white/50 transition-all duration-200 hover:text-white"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-5 text-[0.7rem] font-black uppercase tracking-[0.3em] text-cyan-400">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[0.85rem] text-white/40 transition-colors duration-200 hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div
          className="mb-8 h-px w-full"
          style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)" }}
        />

        {/* Bottom row */}
        <div className="flex flex-col items-center justify-between gap-4 text-[0.75rem] text-white/25 md:flex-row">
          <p>© {currentYear} OceanNav. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((item) => (
              <a key={item} href="#" className="transition-colors hover:text-white/50">
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-emerald-400"
              style={{ boxShadow: "0 0 6px rgba(52,211,153,0.8)" }}
            />
            <span>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
