"use client";

import { imgImage6 } from "../svg-6xvd8";
import { imgImage7, imgImage8, imgImage9 } from "../images";

function MaskGroup() {
  return (
    <div className="-translate-x-1/2 absolute contents left-[calc(50%-375.5px)] top-[5909px]" data-name="Mask group">
      <div className="-translate-x-1/2 absolute h-[345px] left-[calc(50%-441px)] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[133px_0px] mask-size-[349px_335px] top-[5909px] w-[484px]" style={{ maskImage: `url("${imgImage6}")` }} data-name="image 6">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage7} />
      </div>
    </div>
  );
}

function MaskGroup1() {
  return (
    <div className="-translate-x-1/2 absolute contents left-[calc(50%+0.5px)] top-[5909px]" data-name="Mask group">
      <div className="-translate-x-1/2 absolute flex h-[416px] items-center justify-center left-[calc(50%+23.5px)] top-[5884px] w-[509px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="h-[416px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[57px_25px] mask-size-[349px_335px] relative w-[509px]" style={{ maskImage: `url("${imgImage6}")` }} data-name="image 7">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage8} />
          </div>
        </div>
      </div>
    </div>
  );
}

function MaskGroup2() {
  return (
    <div className="-translate-x-1/2 absolute contents left-[calc(50%+374.5px)] top-[5909px]" data-name="Mask group">
      <div className="-translate-x-1/2 absolute flex h-[346px] items-center justify-center left-[calc(50%+430px)] top-[5898px] w-[460px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="h-[346px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_11px] mask-size-[349px_335px] relative w-[460px]" style={{ maskImage: `url("${imgImage6}")` }} data-name="image 8">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage9} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProfessionalsSection() {
  return (
    <>
      <div className="-translate-x-1/2 absolute left-[calc(50%-161px)] size-[10px] top-[5755px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
          <circle cx="5" cy="5" fill="var(--fill-0, #99B81B)" id="Ellipse 3" r="5" />
        </svg>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:Bold',sans-serif] leading-[normal] left-[calc(50%-360px)] not-italic text-[36px] text-black text-center top-[5765px] whitespace-nowrap">Meet our professionals</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-550px)] not-italic text-[16px] text-black top-[5823px] w-[418px]">{`Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, `}</p>
      <MaskGroup />
      <MaskGroup1 />
      <MaskGroup2 />
      <button
        onClick={() => alert("View All clicked!")}
        className="-translate-x-1/2 absolute bg-[#99b81b] border-[#99b81b] border-[0.5px] border-solid h-[45px] left-[calc(50%+479px)] rounded-[50px] top-[5817px] w-[140px] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
      >
        <span className="capitalize font-['Matter:Regular',sans-serif] text-[13px] text-white">
          View All
        </span>
      </button>

      {/* Directors Names / Titles */}
      <div className="[word-break:break-word] absolute font-['Matter:Light_Italic',sans-serif] leading-[0] left-[calc(50%-550px)] not-italic text-[16px] text-black top-[6308px] w-[349px] whitespace-pre-wrap">
        <p className="leading-[23px] mb-0">{`CEO Tennis Australia & `}</p>
        <p className="leading-[23px]">Australian Open</p>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:Medium',sans-serif] leading-[normal] left-[calc(50%-489px)] not-italic text-[25px] text-black text-center top-[6266px] whitespace-nowrap">Craig Tiley</p>
      <div className="[word-break:break-word] absolute font-['Matter:Light_Italic',sans-serif] leading-[0] left-[calc(50%-174px)] not-italic text-[16px] text-black top-[6308px] w-[349px] whitespace-pre-wrap">
        <p className="leading-[23px] mb-0">{`Director - Tournament, Players & `}</p>
        <p className="leading-[23px]">International Relations</p>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:Medium',sans-serif] leading-[normal] left-[calc(50%-80px)] not-italic text-[25px] text-black text-center top-[6266px] whitespace-nowrap">Stephen Farrow</p>
      <div className="[word-break:break-word] absolute font-['Matter:Light_Italic',sans-serif] leading-[0] left-[calc(50%+202px)] not-italic text-[16px] text-black top-[6308px] w-[349px] whitespace-pre-wrap">
        <p className="leading-[23px] mb-0">{`Head Major Events - `}</p>
        <p className="leading-[23px]">Tennis Australia</p>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:Medium',sans-serif] leading-[normal] left-[calc(50%+307px)] not-italic text-[25px] text-black text-center top-[6266px] whitespace-nowrap">Cameron Pearson</p>
    </>
  );
}
