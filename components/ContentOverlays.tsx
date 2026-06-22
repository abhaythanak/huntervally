"use client";

import { useState, useEffect } from "react";

interface ContentOverlaysProps {
  designScrollY: number;
  activeTab: number;
  setActiveTab: (tab: number) => void;
}

export default function ContentOverlays({
  designScrollY,
  activeTab,
  setActiveTab,
}: ContentOverlaysProps) {
  const [countersVisible, setCountersVisible] = useState(false);
  const [counts, setCounts] = useState({ courts: 0, coaches: 0, years: 0, clubs: 0 });
  const finalCounts = { courts: 20, coaches: 12, years: 17, clubs: 10 };
  const tabs = ["About Us", "Coaches", "Vision", "Mission"];

  useEffect(() => {
    if (designScrollY > 1100 && !countersVisible) {
      setCountersVisible(true);
      const steps = 40;
      const stepMs = 1200 / steps;
      let step = 0;
      const timer = setInterval(() => {
        step++;
        const p = step / steps;
        setCounts({
          courts: Math.round(finalCounts.courts * p),
          coaches: Math.round(finalCounts.coaches * p),
          years: Math.round(finalCounts.years * p),
          clubs: Math.round(finalCounts.clubs * p),
        });
        if (step >= steps) clearInterval(timer);
      }, stepMs);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [designScrollY, countersVisible]);

  return (
    <>
      {/* About section tab switcher */}
      <div
        style={{
          position: "absolute",
          top: 1080,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 80,
          width: 700,
          justifyContent: "center",
          zIndex: 5,
        }}
      >
        {tabs.map((tab, i) => (
          <button
            key={tab}
            id={`tab-${tab.toLowerCase().replace(/\s/g, "-")}`}
            onClick={() => setActiveTab(i)}
            style={{
              background: "none",
              border: "none",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600,
              fontSize: 25,
              cursor: "pointer",
              color: i === activeTab ? "#111" : "#c1c1c1",
              transition: "color 0.25s",
              position: "relative",
              padding: "4px 0",
            }}
          >
            {tab}
            {i === activeTab && (
              <div
                style={{
                  position: "absolute",
                  bottom: -4,
                  left: 0,
                  right: 0,
                  height: 2.5,
                  background: "#99B81B",
                  borderRadius: 2,
                }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Animated stats counters */}
      {countersVisible && activeTab === 0 && (
        <div
          className="ssa-fade-up"
          style={{
            position: "absolute",
            top: 1440,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 140,
            zIndex: 5,
            pointerEvents: "none",
          }}
        >
          {(
            [
              ["courts", counts.courts],
              ["coaches", counts.coaches],
              ["years", counts.years],
              ["clubs", counts.clubs],
            ] as [string, number][]
          ).map(([label, val]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: 36,
                  color: "#99B81B",
                }}
              >
                {val}
              </div>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 300,
                  fontSize: 20,
                  color: "#111",
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
