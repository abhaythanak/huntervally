"use client";

const imgRectangle14 = "/568868febb8f7c947f40e33fea7a36f6c80d01d3.png";
const imgRectangle15 = "/70c695df5807aa092122251ac2aa17c77861daea.png";
const imgRectangle16 = "/0ff9d010a158fa5416e340d8671a32bb351414e8.png";

export default function Programs() {
  return (
    <section id="programs-section" className="w-full py-16 px-6 max-w-4xl mx-auto">
      <div className="flex flex-col items-center">
        <div className="w-2.5 h-2.5 rounded-full bg-[#99B81B] mb-3" />
        <h2 className="text-3xl font-extrabold uppercase tracking-tight text-[#111] mb-2">
          Our Programs
        </h2>
        <p className="text-gray-500 text-sm text-center max-w-md mb-12">
          Tailored professional tennis tracks designed for different ages and levels, from absolute beginners to future touring pros.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {/* Card 1: Academy */}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col">
            <div className="h-48 relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgRectangle14} alt="Academy Program" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-bold">Academy</h3>
                <p className="text-xs text-gray-200">Live and train with us</p>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Our comprehensive full-time academy training features high intensity match play, daily technical feedback, and specialized fitness training.
              </p>
              <div className="flex justify-between items-center mt-auto">
                <button
                  onClick={() => alert("Registration coming soon!")}
                  className="px-4 py-2 bg-[#99B81B] text-white text-xs font-bold rounded-full uppercase tracking-wider hover:bg-[#86a217] transition-all"
                >
                  Register
                </button>
                <button
                  onClick={() => alert("Academy Details coming soon!")}
                  className="text-xs font-semibold text-gray-500 hover:text-[#99B81B] uppercase tracking-wider transition-colors"
                >
                  Details &rarr;
                </button>
              </div>
            </div>
          </div>

          {/* Card 2: Camps */}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col">
            <div className="h-48 relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgRectangle15} alt="Camps Program" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-bold">Camps</h3>
                <p className="text-xs text-gray-200">Train like a pro with us</p>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Short-term high performance camps designed to accelerate technical improvement, competitive mental focus, and tactical awareness.
              </p>
              <div className="flex justify-between items-center mt-auto">
                <button
                  onClick={() => alert("Registration coming soon!")}
                  className="px-4 py-2 bg-[#99B81B] text-white text-xs font-bold rounded-full uppercase tracking-wider hover:bg-[#86a217] transition-all"
                >
                  Register
                </button>
                <button
                  onClick={() => alert("Camps Details coming soon!")}
                  className="text-xs font-semibold text-gray-500 hover:text-[#99B81B] uppercase tracking-wider transition-colors"
                >
                  Details &rarr;
                </button>
              </div>
            </div>
          </div>

          {/* Card 3: Performance */}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col">
            <div className="h-48 relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgRectangle16} alt="Performance Program" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-bold">Performance</h3>
                <p className="text-xs text-gray-200">Elevate your game with us</p>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Individual training programs focusing on precision coaching, custom strength routines, and biomechanical feedback.
              </p>
              <div className="flex justify-between items-center mt-auto">
                <button
                  onClick={() => alert("Registration coming soon!")}
                  className="px-4 py-2 bg-[#99B81B] text-white text-xs font-bold rounded-full uppercase tracking-wider hover:bg-[#86a217] transition-all"
                >
                  Register
                </button>
                <button
                  onClick={() => alert("Performance Details coming soon!")}
                  className="text-xs font-semibold text-gray-500 hover:text-[#99B81B] uppercase tracking-wider transition-colors"
                >
                  Details &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
