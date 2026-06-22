"use client";

import { imgImage3, imgRectangle45, imgRectangle46, imgRectangle47, imgRectangle48 } from "../images";

interface AboutSectionProps {
  activeTab: number;
}

function Group12() {
  return (
    <div className="absolute contents left-[2px] top-[1792px]">
      <div className="absolute flex h-[459px] items-center justify-center left-[2px] mix-blend-multiply top-[1792px] w-[1366px]">
        <div className="-rotate-90 flex-none">
          <div className="h-[1366px] relative w-[459px]" data-name="image 3">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute contents left-[132px] top-[1275px]">
      <button
        onClick={() => alert("Read More clicked!")}
        className="-translate-x-1/2 absolute bg-[#99b81b] border-[#99b81b] border-[0.5px] border-solid h-[45px] left-[calc(50%-478px)] rounded-[50px] top-[1565px] w-[140px] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform bg-transparent"
      >
        <span className="capitalize font-['Matter:Regular',sans-serif] text-[13px] text-white">
          Read More
        </span>
      </button>
      <div className="absolute left-[284px] size-[10px] top-[1275px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
          <circle cx="5" cy="5" fill="var(--fill-0, #99B81B)" id="Ellipse 3" r="5" />
        </svg>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:Bold',sans-serif] leading-[normal] left-[calc(50%-474px)] not-italic text-[36px] text-black text-center top-[1285px] whitespace-nowrap">About Us</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-520px)] not-italic text-[#99b81b] text-[36px] text-center top-[1453px] whitespace-nowrap">20</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-376.5px)] not-italic text-[#99b81b] text-[36px] text-center top-[1451px] whitespace-nowrap">12</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-228px)] not-italic text-[#99b81b] text-[36px] text-center top-[1451px] whitespace-nowrap">17</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-90.5px)] not-italic text-[#99b81b] text-[36px] text-center top-[1451px] whitespace-nowrap">10</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-549px)] not-italic text-[16px] text-black top-[1345px] w-[509px]">To be the first venue in the world to have 60 multi surface courts at one location and establish first one stop tennis academy in the Asia Pacific producing grand slam champions.</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-548px)] not-italic text-[20px] text-black top-[1497px] whitespace-nowrap">courts</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-414px)] not-italic text-[20px] text-black top-[1497px] whitespace-nowrap">coaches</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-251px)] not-italic text-[20px] text-black top-[1497px] whitespace-nowrap">years</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-114px)] not-italic text-[20px] text-black top-[1497px] whitespace-nowrap">clubs</p>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute contents left-[743px] top-[1218px]">
      <div className="absolute h-[210px] left-[743px] top-[1218px] w-[373px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle45} />
      </div>
      <div className="absolute h-[210px] left-[743px] top-[1218px] w-[373px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle45} />
      </div>
      <div className="absolute h-[210px] left-[743px] top-[1218px] w-[373px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle45} />
      </div>
      <div className="absolute h-[231px] left-[743px] top-[1441px] w-[257px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle46} />
      </div>
      <div className="absolute h-[231px] left-[1014px] top-[1441px] w-[257px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle47} />
      </div>
      <div className="absolute h-[210px] left-[1127px] top-[1218px] w-[144px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle48} />
      </div>
    </div>
  );
}

function CoachesTabContent() {
  return (
    <div className="absolute contents left-[132px] top-[1275px]">
      <button
        className="-translate-x-1/2 absolute bg-[#99b81b] border-[#99b81b] border-[0.5px] border-solid h-[45px] left-[calc(50%-478px)] rounded-[50px] top-[1565px] w-[140px] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
        onClick={() => alert("Registration coming soon!")}
      >
        <span className="capitalize font-['Matter:Regular',sans-serif] text-[13px] text-white">Read More</span>
      </button>
      <div className="absolute left-[284px] size-[10px] top-[1275px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
          <circle cx="5" cy="5" fill="var(--fill-0, #99B81B)" id="Ellipse 3" r="5" />
        </svg>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:Bold',sans-serif] leading-[normal] left-[calc(50%-474px)] not-italic text-[36px] text-black text-center top-[1285px] whitespace-nowrap">Our Coaches</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-549px)] not-italic text-[16px] text-black top-[1345px] w-[509px]">
        Our certified professional coaches bring decades of tour experience to the court. Having trained top ATP & WTA players and junior champions, we build tailored training plans that target technical mastery, physical conditioning, and winning mental strategies.
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-520px)] not-italic text-[#99b81b] text-[36px] text-center top-[1453px] whitespace-nowrap">15+</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-376.5px)] not-italic text-[#99b81b] text-[36px] text-center top-[1451px] whitespace-nowrap">20+</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-228px)] not-italic text-[#99b81b] text-[36px] text-center top-[1451px] whitespace-nowrap">50+</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-90.5px)] not-italic text-[#99b81b] text-[36px] text-center top-[1451px] whitespace-nowrap">100%</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-548px)] not-italic text-[20px] text-black top-[1497px] whitespace-nowrap">experts</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-414px)] not-italic text-[20px] text-black top-[1497px] whitespace-nowrap">years exp</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-251px)] not-italic text-[20px] text-black top-[1497px] whitespace-nowrap">pro titles</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-114px)] not-italic text-[20px] text-black top-[1497px] whitespace-nowrap">dedication</p>
    </div>
  );
}

function VisionTabContent() {
  return (
    <div className="absolute contents left-[132px] top-[1275px]">
      <button
        className="-translate-x-1/2 absolute bg-[#99b81b] border-[#99b81b] border-[0.5px] border-solid h-[45px] left-[calc(50%-478px)] rounded-[50px] top-[1565px] w-[140px] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
        onClick={() => alert("Registration coming soon!")}
      >
        <span className="capitalize font-['Matter:Regular',sans-serif] text-[13px] text-white">Read More</span>
      </button>
      <div className="absolute left-[284px] size-[10px] top-[1275px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
          <circle cx="5" cy="5" fill="var(--fill-0, #99B81B)" id="Ellipse 3" r="5" />
        </svg>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:Bold',sans-serif] leading-[normal] left-[calc(50%-474px)] not-italic text-[36px] text-black text-center top-[1285px] whitespace-nowrap">Academy Vision</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-549px)] not-italic text-[16px] text-black top-[1345px] w-[509px]">
        To establish a premier global tennis destination that integrates world-class instruction, cutting-edge sports science, and high-performance court setups. Our vision is to elevate the standard of tennis coaching in the Asia-Pacific region and develop future legends.
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-520px)] not-italic text-[#99b81b] text-[36px] text-center top-[1453px] whitespace-nowrap">Global</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-376.5px)] not-italic text-[#99b81b] text-[36px] text-center top-[1451px] whitespace-nowrap">Elite</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-228px)] not-italic text-[#99b81b] text-[36px] text-center top-[1451px] whitespace-nowrap">60</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-90.5px)] not-italic text-[#99b81b] text-[36px] text-center top-[1451px] whitespace-nowrap">Top 1</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-548px)] not-italic text-[20px] text-black top-[1497px] whitespace-nowrap">reach</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-414px)] not-italic text-[20px] text-black top-[1497px] whitespace-nowrap">training</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-251px)] not-italic text-[20px] text-black top-[1497px] whitespace-nowrap">courts</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-114px)] not-italic text-[20px] text-black top-[1497px] whitespace-nowrap">facility</p>
    </div>
  );
}

function MissionTabContent() {
  return (
    <div className="absolute contents left-[132px] top-[1275px]">
      <button
        className="-translate-x-1/2 absolute bg-[#99b81b] border-[#99b81b] border-[0.5px] border-solid h-[45px] left-[calc(50%-478px)] rounded-[50px] top-[1565px] w-[140px] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
        onClick={() => alert("Registration coming soon!")}
      >
        <span className="capitalize font-['Matter:Regular',sans-serif] text-[13px] text-white">Read More</span>
      </button>
      <div className="absolute left-[284px] size-[10px] top-[1275px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
          <circle cx="5" cy="5" fill="var(--fill-0, #99B81B)" id="Ellipse 3" r="5" />
        </svg>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:Bold',sans-serif] leading-[normal] left-[calc(50%-474px)] not-italic text-[36px] text-black text-center top-[1285px] whitespace-nowrap">Our Mission</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-549px)] not-italic text-[16px] text-black top-[1345px] w-[509px]">
        Our mission is to foster tennis development by combining state-of-the-art facilities with professional, high-performance coaching programs. We strive to provide players of all ages and abilities with the skills, values, and environment needed to achieve success.
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-520px)] not-italic text-[#99b81b] text-[36px] text-center top-[1453px] whitespace-nowrap">Adopt</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-376.5px)] not-italic text-[#99b81b] text-[36px] text-center top-[1451px] whitespace-nowrap">Nurture</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-228px)] not-italic text-[#99b81b] text-[36px] text-center top-[1451px] whitespace-nowrap">Deliver</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-90.5px)] not-italic text-[#99b81b] text-[36px] text-center top-[1451px] whitespace-nowrap">Success</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-548px)] not-italic text-[20px] text-black top-[1497px] whitespace-nowrap">mindset</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-414px)] not-italic text-[20px] text-black top-[1497px] whitespace-nowrap">skills</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-251px)] not-italic text-[20px] text-black top-[1497px] whitespace-nowrap">results</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-114px)] not-italic text-[20px] text-black top-[1497px] whitespace-nowrap">guaranteed</p>
    </div>
  );
}

export default function AboutSection({ activeTab }: AboutSectionProps) {
  return (
    <>
      <Group12 />
      <p className="[word-break:break-word] absolute font-['Matter:SemiBold',sans-serif] leading-[normal] left-[calc(50%-414px)] not-italic text-[35px] text-white top-[1906px] w-[801px]">‘’ We have created an environment ideal for building craft. Our goal is to be recognized as the best tennis performance centre in the world. ”</p>
      <div className="absolute h-0 left-[266px] top-[2070.01px] w-[804.003px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 804.003 1">
            <line id="Line 5" stroke="var(--stroke-0, white)" strokeLinejoin="round" x2="804.003" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] absolute capitalize font-['Matter:Medium',sans-serif] leading-[normal] left-[calc(50%-417px)] not-italic text-[20px] text-white top-[2104px] whitespace-nowrap">John Doe</p>
      <p className="[word-break:break-word] absolute capitalize font-['Matter:Regular',sans-serif] leading-[normal] left-[calc(50%-417px)] not-italic text-[16px] text-white top-[2137px] whitespace-nowrap">chairman</p>


      {activeTab === 0 && (
        <>
          <Group10 />
          <Group11 />
        </>
      )}
      {activeTab === 1 && (
        <>
          <CoachesTabContent />
          <Group11 />
        </>
      )}
      {activeTab === 2 && (
        <>
          <VisionTabContent />
          <Group11 />
        </>
      )}
      {activeTab === 3 && (
        <>
          <MissionTabContent />
          <Group11 />
        </>
      )}
      <div className="absolute flex h-0 items-center justify-center left-[421.99px] top-[1127.25px] w-[110.009px]">
        <div className="flex-none rotate-180">
          <div className="h-0 relative w-[110.009px]">
            <div className="absolute inset-[-1.25px_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 110.009 2.5">
                <path d="M0 1.25H110.009" id="Line 17" stroke="var(--stroke-0, #99B81B)" strokeWidth="2.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
