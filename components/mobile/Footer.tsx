"use client";

import svgPaths from "../desktop/svg-xcyw5cyzh7";

const imgSsaLogo1 = "/d03c1e5052c667c957f59cc8ba9244ec11f9a686.png";

function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0l-7.5-4.615a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.622k7.4 3.75a.75.75 0 01.75.75v3.75a.75.75 0 01-.75.75h-3.75a.75.75 0 01-.75-.75V6.622zm10.795 3.036c.264.49.529.98.795 1.47l2.25 4.125a.75.75 0 01.07.525c-.046.223-.165.421-.335.556l-3.238 2.59c-.43.344-.951.52-1.479.52a2.25 2.25 0 01-1.034-.25l-2.05-1.096c-.463-.247-.847-.63-1.094-1.094l-1.096-2.05a2.25 2.25 0 01-.25-1.034c0-.528.176-1.05.52-1.479l2.59-3.238a.75.75 0 011.08-.07l1.042.834z" />
    </svg>
  );
}

export default function Footer({ onScrollTo }: { onScrollTo?: (designY: number) => void }) {
  const tabs = ["About Us", "Coaches", "Vision", "Mission"];

  return (
    <footer className="w-full pt-16 pb-8 px-6 bg-white border-t border-gray-200">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Logo & Brand */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imgSsaLogo1} alt="SSA Logo Footer" className="h-16 w-auto object-contain mb-4" />
        <span className="text-[#99B81B] font-bold text-sm tracking-wider uppercase mb-6">
          Signature Slam Academy
        </span>

        {/* Social Icons */}
        <div className="flex gap-6 mb-8">
          <button onClick={() => alert("Social link coming soon!")} className="p-2.5 rounded-full bg-gray-100 text-gray-600 hover:bg-[#99B81B]/15 hover:text-[#99B81B] transition-colors" aria-label="Facebook">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d={svgPaths.p3a256180} /></svg>
          </button>
          <button onClick={() => alert("Social link coming soon!")} className="p-2.5 rounded-full bg-gray-100 text-gray-600 hover:bg-[#99B81B]/15 hover:text-[#99B81B] transition-colors" aria-label="Twitter">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d={svgPaths.p2bd66200} /></svg>
          </button>
          <button onClick={() => alert("Social link coming soon!")} className="p-2.5 rounded-full bg-gray-100 text-gray-600 hover:bg-[#99B81B]/15 hover:text-[#99B81B] transition-colors" aria-label="Instagram">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </button>
        </div>

        <div className="w-full h-px bg-gray-200 my-6" />

        {/* Quick Links */}
        <div className="grid grid-cols-2 xs:grid-cols-4 gap-y-4 gap-x-8 text-center text-sm mb-10 w-full max-w-lg">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onScrollTo?.(tab === "About Us" ? 900 : tab === "Coaches" ? 7900 : 900)}
              className="text-gray-600 hover:text-[#99B81B] capitalize font-medium transition-colors"
            >
              {tab}
            </button>
          ))}
          {["matches", "programs", "amenities", "events", "blogs"].map((link) => (
            <button
              key={link}
              onClick={() => {
                const targetMap: Record<string, number> = {
                  matches: 6800,
                  programs: 3860,
                  amenities: 6480,
                  events: 7980,
                  blogs: 7900,
                };
                onScrollTo?.(targetMap[link] || 0);
              }}
              className="text-gray-600 hover:text-[#99B81B] capitalize font-medium transition-colors"
            >
              {link}
            </button>
          ))}
        </div>

        {/* Contact Details */}
        <div className="flex flex-col items-center gap-2 text-center text-sm text-gray-500 mb-10">
          <span className="font-semibold text-gray-700">30 Wills Hill Road, Lovedale, NSW</span>
          <span className="flex items-center gap-1.5 justify-center"><PhoneIcon className="w-4 h-4 text-[#99B81B]" /> +91 5642589752</span>
          <span className="flex items-center gap-1.5 justify-center"><MailIcon className="w-4 h-4 text-[#99B81B]" /> info@ssagroup.com</span>
        </div>

        {/* Copyright & Info Links */}
        <div className="w-full text-center text-xs text-gray-400 space-y-2 border-t border-gray-100 pt-6">
          <p>&copy; 2023 All Rights Reserved. www.signatureslamacademy.com</p>
          <div className="flex justify-center gap-4">
            <button onClick={() => alert("Terms & Conditions coming soon!")} className="hover:underline">Terms & Conditions</button>
            <span>&bull;</span>
            <button onClick={() => alert("Privacy Policy coming soon!")} className="hover:underline">Privacy Policy</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
