"use client";

import Hero from "./mobile/Hero";
import About from "./mobile/About";
import Programs from "./mobile/Programs";
import Connectivity from "./mobile/Connectivity";
import Amenities from "./mobile/Amenities";
import Footer from "./mobile/Footer";

const MOBILE_NAV_H = 56; // px

export default function MobileHomepage({ onScrollTo }: { onScrollTo?: (designY: number) => void }) {
  return (
    <div className="w-full bg-[#fcfcfc] text-[#111] font-sans pb-10" style={{ paddingTop: MOBILE_NAV_H }}>
      <Hero mobileNavHeight={MOBILE_NAV_H} />
      <About />
      <Programs />
      <Connectivity />
      <Amenities />
      <Footer onScrollTo={onScrollTo} />
    </div>
  );
}
