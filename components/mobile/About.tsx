"use client";

import { useState, useEffect } from "react";

const imgRectangle45 = "/6553a548ebeb6d51cce0b4e347fcbe09ce08bea8.png";
const imgRectangle46 = "/a364f4f74aaeb0aaf685421620e230e2bed76fe8.png";
const imgRectangle47 = "/2073614e5f8721f1e1f4c6e0e4eb5d45ac0d4dc7.png";

export default function About() {
  const [activeTab, setActiveTab] = useState(0);
  const [counts, setCounts] = useState({ courts: 0, coaches: 0, years: 0, clubs: 0 });

  const finalCounts = {
    0: { courts: 20, coaches: 12, years: 17, clubs: 10, labels: ["courts", "coaches", "years", "clubs"] },
    1: { courts: 15, coaches: 20, years: 50, clubs: 100, labels: ["experts", "years exp", "pro titles", "dedication"] },
    2: { courts: 99, coaches: 99, years: 60, clubs: 99, labels: ["reach", "training", "courts", "facility"] }, // Global / Elite / 60 / Top 1
    3: { courts: 100, coaches: 100, years: 100, clubs: 100, labels: ["mindset", "skills", "results", "guaranteed"] } // Adopt / Nurture / Deliver / Success
  };

  const tabs = ["About Us", "Coaches", "Vision", "Mission"];

  // Tab descriptions
  const tabDescriptions = [
    "To be the first venue in the world to have 60 multi surface courts at one location and establish first one stop tennis academy in the Asia Pacific producing grand slam champions.",
    "Our certified professional coaches bring decades of tour experience to the court. Having trained top ATP & WTA players and junior champions, we build tailored training plans that target technical mastery, physical conditioning, and winning mental strategies.",
    "To establish a premier global tennis destination that integrates world-class instruction, cutting-edge sports science, and high-performance court setups. Our vision is to elevate the standard of tennis coaching in the Asia-Pacific region and develop future legends.",
    "Our mission is to foster tennis development by combining state-of-the-art facilities with professional, high-performance coaching programs. We strive to provide players of all ages and abilities with the skills, values, and environment needed to achieve success."
  ];

  // Specific stat labels & text to replace numerical ones when text is preferred
  const getStatVal = (tabIdx: number, key: keyof typeof counts) => {
    if (tabIdx === 0) {
      if (key === "courts") return counts.courts;
      if (key === "coaches") return counts.coaches;
      if (key === "years") return counts.years;
      return counts.clubs;
    }
    if (tabIdx === 1) {
      if (key === "courts") return "15+";
      if (key === "coaches") return "20+";
      if (key === "years") return "50+";
      return "100%";
    }
    if (tabIdx === 2) {
      if (key === "courts") return "Global";
      if (key === "coaches") return "Elite";
      if (key === "years") return "60";
      return "Top 1";
    }
    // Tab 3
    if (key === "courts") return "Adopt";
    if (key === "coaches") return "Nurture";
    if (key === "years") return "Deliver";
    return "Success";
  };

  useEffect(() => {
    // Reset and trigger stats counter whenever tab 0 is visible or switching tabs
    let step = 0;
    const steps = 30;
    const timer = setInterval(() => {
      step++;
      const p = step / steps;
      setCounts({
        courts: Math.round(20 * p),
        coaches: Math.round(12 * p),
        years: Math.round(17 * p),
        clubs: Math.round(10 * p),
      });
      if (step >= steps) clearInterval(timer);
    }, 25);
    return () => clearInterval(timer);
  }, [activeTab]);

  return (
    <>
      <section id="about-us-section" className="w-full py-16 px-6 max-w-4xl mx-auto">
        <div className="flex flex-col items-center">
          {/* Indicator Dot */}
          <div className="w-2.5 h-2.5 rounded-full bg-[#99B81B] mb-3" />
          <h2 className="text-3xl font-extrabold uppercase tracking-tight text-[#111] mb-8">
            Academy Overview
          </h2>

          {/* Custom Switcher */}
          <div className="w-full overflow-x-auto flex gap-4 pb-3 scrollbar-hide border-b border-gray-200 justify-center">
            {tabs.map((tab, idx) => (
              <button
                key={tab}
                onClick={() => setActiveTab(idx)}
                className={`py-2 px-4 font-bold text-base whitespace-nowrap border-b-2 transition-all duration-200 ${
                  activeTab === idx
                    ? "border-[#99B81B] text-[#111]"
                    : "border-transparent text-gray-400"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content Box */}
          <div className="w-full mt-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 min-h-[160px] flex flex-col justify-between">
            <p className="text-gray-700 text-base leading-relaxed font-light">
              {tabDescriptions[activeTab]}
            </p>

            <div className="mt-6 flex justify-start">
              <button
                onClick={() => alert("Read More clicked!")}
                className="px-6 py-2.5 bg-[#99b81b] text-white rounded-full text-xs font-semibold uppercase hover:bg-[#86a217] transition-colors"
              >
                Read More
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="w-full mt-10 grid grid-cols-2 xs:grid-cols-4 gap-6 text-center">
            {["courts", "coaches", "years", "clubs"].map((key, i) => {
              const label = finalCounts[activeTab as keyof typeof finalCounts].labels[i];
              const val = getStatVal(activeTab, key as keyof typeof counts);
              return (
                <div
                  key={key}
                  className="bg-white p-4 rounded-xl shadow-xs border border-gray-100 flex flex-col items-center justify-center hover:shadow-md transition-shadow"
                >
                  <span className="text-3xl font-bold text-[#99B81B] transition-all duration-300">
                    {val}
                  </span>
                  <span className="text-sm font-light text-gray-600 mt-1 uppercase tracking-wider">
                    {label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* About Gallery Grid */}
          <div className="w-full mt-10 grid grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden shadow-xs h-36">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgRectangle45} alt="Gallery 1" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="rounded-xl overflow-hidden shadow-xs h-36">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgRectangle46} alt="Gallery 2" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="rounded-xl overflow-hidden shadow-xs h-36 col-span-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgRectangle47} alt="Gallery 3" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </section>

      {/* Quote Banner */}
      <section className="w-full py-16 bg-[#002f50] text-center text-white px-6">
        <div className="max-w-xl mx-auto">
          <span className="text-[#99B81B] text-5xl font-serif leading-none block mb-2">“</span>
          <p className="text-lg md:text-xl font-medium leading-relaxed italic mb-6">
            We have created an environment ideal for building craft. Our goal is to be recognized as the best tennis performance centre in the world.
          </p>
          <div className="w-12 h-0.5 bg-[#99B81B] mx-auto mb-4" />
          <p className="text-base font-semibold uppercase tracking-wider text-[#99B81B]">John Doe</p>
          <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">Chairman</p>
        </div>
      </section>
    </>
  );
}
