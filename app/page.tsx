"use client";

import { useState, useEffect } from "react";
import HomepageRevised from "@/components/desktop";
import MobileHomepage from "@/components/MobileHomepage";

import { DESIGN_WIDTH, DESIGN_HEIGHT, MOBILE_NAV_H } from "@/components/constants";
import MobileNav from "@/components/MobileNav";
import DesktopFixedNav from "@/components/DesktopFixedNav";
import ContentOverlays from "@/components/ContentOverlays";

/* ─── Page ───────────────────────────────────────────────────────────────────── */
export default function Home() {
  // scale = viewport_width / design_width (capped at 1 for desktop)
  const [scale, setScale] = useState(1);
  const [activeTab, setActiveTab] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  // Design-space scroll position: accounts for mobile nav offset
  const designScrollY = isMobile
    ? Math.max(0, scrollY - MOBILE_NAV_H) / scale
    : scrollY;

  const scrolled = designScrollY > 60;

  // Scroll to a design-space Y position
  const scrollTo = (designY: number) => {
    const docY = isMobile
      ? designY * scale + MOBILE_NAV_H
      : designY;
    window.scrollTo({ top: docY, behavior: "smooth" });
  };

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      setScale(width / DESIGN_WIDTH);
      setIsMobile(width < 1024);
    };
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── Mobile nav (truly viewport-fixed, outside transform context) ── */}
      {isMobile && <MobileNav onScrollTo={scrollTo} />}

      {/* ── Desktop nav overlay (truly viewport-fixed via CSS class) ── */}
      {!isMobile && (
        <DesktopFixedNav scrolled={scrolled} onScrollTo={scrollTo} scale={scale} />
      )}

      {/* ── Mobile Viewport Layout (Fluid Layout) ── */}
      {isMobile && <MobileHomepage onScrollTo={scrollTo} />}

      {/* ── Desktop/Laptop Viewport Layout (Scaled Canvas) ── */}
      {!isMobile && (
        <div
          id="design-scroll-container"
          style={{
            width: "100%",
            height: DESIGN_HEIGHT * scale,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            id="design-inner"
            className={scrolled ? "is-scrolled" : ""}
            style={{
              width: DESIGN_WIDTH,
              minHeight: DESIGN_HEIGHT,
              position: "absolute",
              top: 0,
              // Center horizontally
              left: "50%",
              marginLeft: -(DESIGN_WIDTH / 2),
              // Scale from the top-center so centering is preserved at all sizes
              transformOrigin: "top center",
              transform: `scale(${scale})`,
              background: "#fff",
            }}
          >
            <HomepageRevised onScrollTo={scrollTo} activeTab={activeTab} />
            {/* Absolute overlays that live inside the scaled design */}
            <ContentOverlays designScrollY={designScrollY} activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
        </div>
      )}
    </>
  );
}
