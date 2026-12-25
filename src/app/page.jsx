"use client";

import dynamic from "next/dynamic";
import FirstSection from "@/sections/First-Section/page";
import FourthSection from "@/sections/Fourth-Section/page";

// Disable SSR since GSAP + canvas require browser APIs
const ScrollAnimation = dynamic(
  () => import("@/components/ScrollAnimation/ScrollAnimation"),
  { ssr: false }
);
const ThirdSection = dynamic(
  () => import("@/sections/Third-Section/page"),
  { ssr: false }
);
const TimelineSection = dynamic(
  () => import("@/sections/Timeline-Section/page"),
  { ssr: false }
);
const StatsSection = dynamic(
  () => import("@/sections/Stats-Section/page"),
  { ssr: false }
);
const VesselSection = dynamic(
  () => import("@/sections/Vessel-Section/page"),
  { ssr: false }
);
const LiveMapSection = dynamic(
  () => import("@/sections/LiveMap-Section/page"),
  { ssr: false }
);
const FaqSection = dynamic(
  () => import("@/sections/Faq-Section/page"),
  { ssr: false }
);

export default function Home() {
  return (
    <main className="bg-[#040911]">
      {/* Hero — pinned aerial RoRo vessel frame sequence */}
      <div id="overview">
        <ScrollAnimation />
      </div>

      {/* Operations — field photography & core telemetry pillars */}
      <FirstSection />

      {/* Fleet — pinned container ship bow frame sequence */}
      <div id="fleet">
        <ThirdSection />
      </div>

      {/* Economy, port lifecycle, regulations & trade corridors */}
      <div id="routes">
        <FourthSection />
      </div>

      {/* Interactive vessel classification explorer */}
      <VesselSection />

      {/* Interactive global AIS traffic map */}
      <LiveMapSection />

      {/* Industry benchmark KPIs & fleet utilization */}
      <StatsSection />

      {/* Scroll-scrubbed maritime innovation history */}
      <TimelineSection />

      {/* Knowledge base FAQ */}
      <FaqSection />
    </main>
  );
}
