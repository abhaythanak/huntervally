"use client";

import { useState } from "react";
import { MOBILE_NAV_H, NAV_LINKS } from "./constants";

interface MobileNavProps {
  onScrollTo: (designY: number) => void;
}

export default function MobileNav({ onScrollTo }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <header
      id="mobile-nav"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: MOBILE_NAV_H,
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        background: "rgba(255,255,255,0.97)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        boxShadow: "0 1px 20px rgba(0,0,0,0.08)",
        borderBottom: "1px solid rgba(0,0,0,0.05)",
      }}
    >
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/f5c8217c3c316674c6b581e3db0dfed38363e152.png"
          alt="SSA Logo"
          style={{ height: 30, width: "auto" }}
        />
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: 11,
            letterSpacing: "1.8px",
            textTransform: "uppercase",
            color: "#111",
          }}
        >
          SSA Hunter Valley
        </span>
      </div>

      {/* Hamburger icon */}
      <button
        id="mobile-menu-btn"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu-dropdown"
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "6px",
          display: "flex",
          flexDirection: "column",
          gap: 5,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              display: "block",
              width: 22,
              height: 2,
              background: "#99B81B",
              borderRadius: 2,
              transition: "transform 0.25s ease, opacity 0.2s",
              transform: open
                ? i === 0
                  ? "rotate(45deg) translate(5px, 5px)"
                  : i === 2
                  ? "rotate(-45deg) translate(5px, -5px)"
                  : undefined
                : "none",
              opacity: open && i === 1 ? 0 : 1,
            }}
          />
        ))}
      </button>

      {/* Dropdown */}
      {open && (
        <nav
          id="mobile-menu-dropdown"
          role="menu"
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "#fff",
            boxShadow: "0 16px 48px rgba(0,0,0,0.12)",
            padding: "8px 0 20px",
            animation: "mobileMenuSlide 0.2s ease",
          }}
        >
          {NAV_LINKS.map(([label, y]) => (
            <button
              key={label}
              role="menuitem"
              onClick={() => {
                onScrollTo(y);
                setOpen(false);
              }}
              style={{
                display: "block",
                width: "100%",
                padding: "13px 24px",
                textAlign: "left",
                background: "none",
                border: "none",
                fontSize: 14,
                fontFamily: "'DM Sans', sans-serif",
                color: "#333",
                cursor: "pointer",
                textTransform: "capitalize",
                letterSpacing: "0.3px",
              }}
            >
              {label}
            </button>
          ))}
          <div style={{ padding: "12px 24px 0" }}>
            <button
              role="menuitem"
              onClick={() => {
                alert("Registration coming soon!");
                setOpen(false);
              }}
              style={{
                display: "block",
                width: "100%",
                background: "#99B81B",
                border: "none",
                borderRadius: 50,
                padding: "12px 24px",
                color: "#fff",
                fontSize: 13,
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: "0.5px",
                textTransform: "capitalize",
              }}
            >
              Register Now
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
