"use client";

import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import AmenitiesSection from "./sections/AmenitiesSection";
import ProgramsSection from "./sections/ProgramsSection";
import ConnectivitySection from "./sections/ConnectivitySection";
import ProfessionalsSection from "./sections/ProfessionalsSection";
import MatchesFacilitiesSection from "./sections/MatchesFacilitiesSection";
import CoachesEventsSection from "./sections/CoachesEventsSection";
import FooterSection from "./sections/FooterSection";

import svgPaths from "./svg-xcyw5cyzh7";

function Group3() {
  return (
    <div className="absolute h-[6508px] left-[452px] top-[769px] w-[466px]">
      <div className="absolute inset-[0_0_0_-0.11%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 466.5 6508">
          <g id="Group 3">
            <line id="Line 2" stroke="var(--stroke-0, #636363)" strokeOpacity="0.17" strokeWidth="0.5" x1="0.25" x2="0.25" y1="6508" />
            <line id="Line 3" stroke="var(--stroke-0, #636363)" strokeOpacity="0.17" strokeWidth="0.5" x1="238.25" x2="238.25" y1="6508" />
            <line id="Line 4" stroke="var(--stroke-0, #636363)" strokeOpacity="0.17" strokeWidth="0.5" x1="466.25" x2="466.25" y1="6508" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Untitled() {
  return (
    <div className="absolute h-[697px] left-[988px] top-[6835px] w-[666px]" data-name="Untitled-1 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 666 697">
        <g id="Untitled-1 1" opacity="0.25">
          <path d={svgPaths.p79a0900} fill="var(--fill-0, #C1C1C1)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

export default function HomepageRevised({
  onScrollTo,
  activeTab = 0,
}: {
  onScrollTo?: (designY: number) => void;
  activeTab?: number;
}) {
  return (
    <div className="bg-white relative size-full font-['Matter:Regular',sans-serif]" data-name="HOMEPAGE REVISED">
      {/* Page-wide vertical guide lines */}
      <Group3 />

      {/* Hero / Landing Section */}
      <HeroSection onScrollTo={onScrollTo} />

      {/* About Us / Tab Section */}
      <AboutSection activeTab={activeTab} />

      {/* Key Features & Amenities Section */}
      <AmenitiesSection />

      {/* Programs Section */}
      <ProgramsSection />

      {/* Connectivity & Launching Section */}
      <ConnectivitySection />

      {/* Meet our Professionals Section */}
      <ProfessionalsSection />

      {/* Background Gradient for bottom section overlays */}
      <div
        className="-translate-x-1/2 absolute h-[654px] left-1/2 top-[6818px] w-[1366px]"
        style={{
          backgroundImage:
            "linear-gradient(115.989deg, rgb(0, 47, 80) 11.158%, rgb(153, 184, 27) 111.06%)",
        }}
      />
      <Untitled />

      {/* Matches & Facilities Section */}
      <MatchesFacilitiesSection />

      {/* Coaches & Events Section */}
      <CoachesEventsSection />

      {/* Footer Section */}
      <FooterSection />
    </div>
  );
}