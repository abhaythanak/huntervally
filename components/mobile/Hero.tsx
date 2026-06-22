"use client";

const imgSsaLogo031 = "/f5c8217c3c316674c6b581e3db0dfed38363e152.png";
const imgEzgif1 = "/727f7421ce41aac72049d96519892d478b3a004f.png";

export default function Hero({ mobileNavHeight }: { mobileNavHeight: number }) {
  return (
    <section className="relative w-full h-[85vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background image & gradient overlay */}
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imgEzgif1}
          alt="Hero Background"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.35]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-lg px-6 flex flex-col items-center text-center">
        {/* Logo */}
        <div className="mb-6 p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:scale-105 transition-transform duration-300">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgSsaLogo031} alt="SSA Logo" className="h-16 w-auto object-contain" />
        </div>

        <h1 className="text-4xl xs:text-5xl font-bold tracking-tight text-white mb-3 uppercase leading-tight font-['DM_Sans']">
          SSA Hunter Valley
        </h1>
        <p className="text-[#99B81B] text-xs uppercase tracking-[0.25em] font-semibold mb-6">
          Grow Your Game with the Professionals
        </p>

        <p className="text-gray-300 text-sm leading-relaxed mb-8 max-w-sm">
          Adopt. Nurture. Deliver. High performance tennis camps, academy training, and coaching program in the heart of Lovedale, NSW.
        </p>

        {/* CTA Button */}
        <button
          onClick={() => alert("Registration coming soon!")}
          className="px-8 py-3.5 bg-[#99B81B] text-white font-bold rounded-full text-sm uppercase tracking-wider shadow-lg hover:bg-[#86a217] transition-all hover:scale-105 active:scale-95 duration-200"
        >
          Register Now
        </button>
      </div>
    </section>
  );
}
