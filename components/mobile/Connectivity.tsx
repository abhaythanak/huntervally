"use client";

const imgImage5 = "/27183673b5acccc97c842079638a038041ea0bf1.png";

export default function Connectivity() {
  return (
    <section id="matches-section" className="w-full py-16 bg-[#002f50] text-white px-6">
      <div className="max-w-4xl mx-auto flex flex-col lg:flex-row gap-10 items-center">
        {/* Left Text Column */}
        <div className="w-full lg:w-1/2">
          <span className="text-[#99B81B] text-sm uppercase tracking-widest font-semibold mb-2 block">
            Launching
          </span>
          <h2 className="text-3xl font-extrabold uppercase tracking-tight text-white mb-6">
            Signature Slam Academy <br />
            <span className="text-[#99B81B]">Hunter Valley</span>
          </h2>

          <p className="text-gray-300 text-sm leading-relaxed mb-8">
            A premium flagship sporting venue featuring elite tennis layout, and unmatched accessibility markers to major local landmarks.
          </p>

          <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-2">
            SSA Connectivity & Travel Times
          </h3>

          {/* List */}
          <div className="space-y-4">
            {[
              ["Hunter Valley Golf and Country Club", "220m"],
              ["Rydges Resort Hunter Valley", "550m"],
              ["Cessnock Airport", "1.7km"],
              ["Cessnock CBD", "7km"],
              ["Nulkaba Public School", "4.8km"],
              ["Cessnock Hospital", "7.3km"],
              ["McDonalds, KFC, Oporto", "7km"]
            ].map(([place, dist]) => (
              <div key={place} className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                <span className="text-gray-300 font-light capitalize">{place}</span>
                <span className="font-bold text-[#99B81B]">{dist}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image Column */}
        <div className="w-full lg:w-1/2">
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 max-h-[350px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgImage5} alt="Connectivity Map" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
