"use client";

import { NAV_LINKS } from "./constants";

interface DesktopFixedNavProps {
  scrolled: boolean;
  onScrollTo: (designY: number) => void;
  scale: number;
}

export default function DesktopFixedNav({
  scrolled,
  onScrollTo,
  scale,
}: DesktopFixedNavProps) {
  return (
    <div
      id="desktop-overlay-nav"
      className="ssa-overlay-nav"
      style={{
        background: "rgba(255,255,255,0.97)",
        transition: "opacity 0.3s, background 0.3s",
        opacity: scrolled ? 1 : 0,
        pointerEvents: scrolled ? "all" : "none",
        borderBottom: "1px solid rgba(0,0,0,0.07)",
        backdropFilter: "blur(8px)",
        transform: `translateX(-50%) scale(${scale})`,
        transformOrigin: "top center",
      }}
    >
      <button
        id="contact-btn"
        className="ssa-interact-btn"
        style={{
          right: 50,
          top: 37,
          width: 136,
          height: 37,
          border: "0.5px solid #99B81B",
          color: "#111",
          fontFamily: "'Open Sans', sans-serif",
          fontSize: 12,
          fontWeight: 700,
          textTransform: "capitalize",
          fontVariationSettings: '"wdth" 100',
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          background: "none",
        }}
        onClick={() => onScrollTo(8400)}
        aria-label="Contact us"
      >
        contact us
      </button>
      {/* Nav links */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          top: 34,
          display: "flex",
          gap: 29,
          pointerEvents: "all",
        }}
      >
        {NAV_LINKS.map(([label, target]) => (
          <button
            key={label}
            id={`nav-${label.replace(/\s/g, "-")}`}
            onClick={() => onScrollTo(target)}
            className="ssa-nav-link"
            style={{
              background: "none",
              border: "none",
              fontSize: 13,
              fontFamily: "'DM Sans', sans-serif",
              cursor: "pointer",
              color: "#111",
              padding: "4px 0",
              textTransform: "capitalize",
              transition: "color 0.2s",
            }}
            aria-label={label}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
