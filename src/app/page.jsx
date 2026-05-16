"use client";

import dynamic from "next/dynamic";
import FirstSection from "@/sections/First-Section/page";
import FourthSection from "@/sections/Fourth-Section/page";

// Disable SSR since GSAP + canvas need browser APIs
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
    <main>
      {/* id="overview" — canvas hero (wrapper since no <section> root) */}
      <div id="overview">
        <ScrollAnimation />
      </div>

      {/* id="operations" is on the <section> tag inside FirstSection */}
      <FirstSection />

      {/* id="fleet" — ezgif-2 canvas (wrapper since no <section> root) */}
      <div id="fleet">
        <ThirdSection />
      </div>

      {/* id="routes" — ocean economy section */}
      <div id="routes">
        <FourthSection />
      </div>

      {/* Vessel showcase — interactive fleet explorer */}
      <VesselSection />

      {/* Live Map — SVG ocean traffic map */}
      <LiveMapSection />

      {/* id="safety" is on the <section> tag inside StatsDashboard */}
      <StatsSection />

      {/* Timeline — maritime history */}
      <TimelineSection />

      {/* FAQ */}
      <FaqSection />
    </main>
  );
}
