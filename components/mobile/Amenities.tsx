"use client";

const imgRectangle21 = "/c0d2bc365da85d37c2d5e93c19600fbc12138f65.png";
const imgRectangle22 = "/01a5c832b8aa7583462bb0eaf1c94c4de899f443.png";
const imgRectangle28 = "/b500ce474e14d86fe79626edd8e97e338049043f.png";
const imgRectangle29 = "/df56e6cb0efdc04ed026ef5207d1d16c2e769aca.png";

export default function Amenities() {
  return (
    <section id="amenities-section" className="w-full py-16 px-6 max-w-4xl mx-auto">
      <div className="flex flex-col items-center">
        <div className="w-2.5 h-2.5 rounded-full bg-[#99B81B] mb-3" />
        <h2 className="text-3xl font-extrabold uppercase tracking-tight text-[#111] mb-2">
          Amenities & Facilities
        </h2>
        <p className="text-gray-500 text-sm text-center max-w-md mb-12">
          Explore our state-of-the-art tennis courts, premium five-star accommodation, and complete recovery services.
        </p>

        <div className="space-y-8 w-full">
          {/* Facility 1: Tennis Courts */}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xs flex flex-col xs:flex-row hover:shadow-md transition-shadow">
            <div className="w-full xs:w-1/3 h-48 xs:h-auto min-h-[160px] relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgRectangle21} alt="Tennis Courts" className="w-full h-full object-cover absolute inset-0" />
            </div>
            <div className="p-6 w-full xs:w-2/3 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Tennis Facilities</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Featuring a total of 13 professional courts, built to tournament specifications.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">9 Clay Courts</span>
                <span className="px-3 py-1 bg-[#99B81B]/15 text-[#99B81B] rounded-full text-xs font-bold">4 Hard Courts</span>
              </div>
            </div>
          </div>

          {/* Facility 2: Accommodation */}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xs flex flex-col xs:flex-row hover:shadow-md transition-shadow">
            <div className="w-full xs:w-1/3 h-48 xs:h-auto min-h-[160px] relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgRectangle22} alt="Accommodation" className="w-full h-full object-cover absolute inset-0" />
            </div>
            <div className="p-6 w-full xs:w-2/3 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Accommodation</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Five-star luxury rooms and suites designed for athletes, coaches, and families during short-term or long-term training packages.
                </p>
              </div>
              <div>
                <span className="px-3 py-1 bg-[#99B81B]/15 text-[#99B81B] rounded-full text-xs font-bold">5 Star Resort Hotel</span>
              </div>
            </div>
          </div>

          {/* Facility 3: Fitness & Gym */}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xs flex flex-col xs:flex-row hover:shadow-md transition-shadow">
            <div className="w-full xs:w-1/3 h-48 xs:h-auto min-h-[160px] relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgRectangle28} alt="Fitness & Gym" className="w-full h-full object-cover absolute inset-0" />
            </div>
            <div className="p-6 w-full xs:w-2/3 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Fitness & Conditioning</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  State-of-the-art strength training machinery, custom conditioning equipment, and dynamic fitness rooms.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">Olympic Gym</span>
                <span className="px-3 py-1 bg-[#99B81B]/15 text-[#99B81B] rounded-full text-xs font-bold">Fitness Room</span>
              </div>
            </div>
          </div>

          {/* Facility 4: Recovery Services */}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xs flex flex-col xs:flex-row hover:shadow-md transition-shadow">
            <div className="w-full xs:w-1/3 h-48 xs:h-auto min-h-[160px] relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgRectangle29} alt="Recovery Services" className="w-full h-full object-cover absolute inset-0" />
            </div>
            <div className="p-6 w-full xs:w-2/3 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Athlete Recovery</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Full post-training rehabilitation options designed to minimize injury risks and maximize performance consistency.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">Spa</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">Pool</span>
                <span className="px-3 py-1 bg-[#99B81B]/15 text-[#99B81B] rounded-full text-xs font-bold">Therapeutic Massage</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
