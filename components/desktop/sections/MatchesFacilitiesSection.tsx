"use client";

import svgPaths from "../svg-xcyw5cyzh7";
import {
  imgRectangle21,
  imgRectangle22,
  imgRectangle28,
  imgRectangle29,
} from "../images";

function PlayButton({
  left,
  top,
  path,
}: {
  left: string;
  top: string;
  path: string;
}) {
  return (
    <button
      onClick={() => alert("Playing video...")}
      className={`-translate-x-1/2 absolute ${left} size-[35px] ${top} cursor-pointer hover:scale-110 transition-transform bg-transparent border-none`}
      data-name="gridicons:play"
      type="button"
    >
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 35 35"
      >
        <g id="gridicons:play">
          <path d={path} fill="var(--fill-0, white)" />
        </g>
      </svg>
    </button>
  );
}

export default function MatchesFacilitiesSection() {
  return (
    <>
      <div className="-translate-x-1/2 absolute bg-white h-[26px] left-[calc(50%-496px)] rounded-[50px] top-[7100px] w-[104px]" />
      <div className="-translate-x-1/2 absolute bg-white h-[26px] left-[calc(50%-383.5px)] rounded-[50px] top-[7100px] w-[105px]" />

      <div className="-translate-x-1/2 absolute h-[373px] left-[calc(50%-355px)] rounded-[10px] top-[6642px] w-[386px]">
        <img
          alt="Tennis"
          className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full"
          src={imgRectangle21}
        />
      </div>

      <div className="-translate-x-1/2 absolute h-[373px] left-[calc(50%+96px)] rounded-[10px] top-[6642px] w-[386px]">
        <img
          alt="Accommodation"
          className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full"
          src={imgRectangle22}
        />
      </div>

      <div className="-translate-x-1/2 absolute left-[calc(50%-385px)] size-[10px] top-[6485px]">
        <svg
          className="absolute block inset-0 size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle cx="5" cy="5" r="5" fill="var(--fill-0, #99B81B)" />
        </svg>
      </div>

      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:Bold',sans-serif] leading-[normal] left-[calc(50%-476px)] not-italic text-[36px] text-black text-center top-[6495px] whitespace-nowrap">
        Facilities
      </p>

      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-548px)] not-italic text-[16px] text-black top-[6557px] w-[334px]">
        Lorem Ipsum has been the industry's standard dummy text ever since the
        1500s,
      </p>

      <div className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[0] left-[calc(50%-548px)] not-italic text-[16px] text-white top-[7148px] w-[373px] whitespace-pre-wrap">
        <p className="leading-[23px] mb-0">
          Lorem Ipsum has been the industry's standard
        </p>
        <p className="leading-[23px]">
          dummy text ever since the 1500s,
        </p>
      </div>

      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:Medium',sans-serif] leading-[normal] left-[calc(50%-507px)] not-italic text-[28px] text-center text-white top-[7054px] whitespace-nowrap">
        Tennis
      </p>

      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] h-[17px] leading-[23px] left-[calc(50%-535px)] not-italic text-[13px] text-black top-[7102px] w-[83px]">
        9 Clay Courts
      </p>

      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] h-[16px] leading-[23px] left-[calc(50%-425px)] not-italic text-[13px] text-black top-[7102px] w-[84px]">
        4 Hard Courts
      </p>

      <div className="-translate-x-1/2 absolute bg-white h-[26px] left-[calc(50%-50px)] rounded-[50px] top-[7100px] w-[94px]" />

      <div className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[0] left-[calc(50%-97px)] not-italic text-[16px] text-white top-[7148px] w-[381px] whitespace-pre-wrap">
        <p className="leading-[23px] mb-0">
          Lorem Ipsum has been the industry's standard
        </p>
        <p className="leading-[23px]">
          dummy text ever since the 1500s,
        </p>
      </div>

      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] h-[17px] leading-[23px] left-[calc(50%-84px)] not-italic text-[13px] text-black top-[7102px] w-[70px]">
        5 Star Hotel
      </p>

      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:Medium',sans-serif] leading-[normal] left-[calc(50%+10.5px)] not-italic text-[28px] text-center text-white top-[7047px] whitespace-nowrap">
        Accommodation
      </p>

      <div className="-translate-x-1/2 absolute bg-[#99b81b] h-[26px] left-[calc(50%-257px)] rounded-[50px] top-[7731px] w-[58px]" />
      <div className="-translate-x-1/2 absolute bg-[#99b81b] h-[26px] left-[calc(50%-165.5px)] rounded-[50px] top-[7731px] w-[101px]" />

      <div className="-translate-x-1/2 absolute h-[373px] left-[calc(50%-93px)] rounded-[10px] top-[7281px] w-[386px]">
        <img
          alt="Fitness"
          className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full"
          src={imgRectangle28}
        />
      </div>

      <div className="-translate-x-1/2 absolute h-[373px] left-[calc(50%+358px)] rounded-[10px] top-[7281px] w-[386px]">
        <img
          alt="Recovery"
          className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full"
          src={imgRectangle29}
        />
      </div>

      <div className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[0] left-[calc(50%-286px)] not-italic text-[16px] text-black top-[7779px] w-[373px] whitespace-pre-wrap">
        <p className="leading-[23px] mb-0">
          Lorem Ipsum has been the industry's standard
        </p>
        <p className="leading-[23px]">
          dummy text ever since the 1500s,
        </p>
      </div>

      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:Medium',sans-serif] leading-[normal] left-[calc(50%-240px)] not-italic text-[28px] text-black text-center top-[7685px] whitespace-nowrap">
        Fitness
      </p>

      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] h-[17px] leading-[23px] left-[calc(50%-273px)] not-italic text-[13px] text-white top-[7733px] w-[83px]">
        Gym
      </p>

      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] h-[16px] leading-[23px] left-[calc(50%-205px)] not-italic text-[13px] text-white top-[7733px] w-[84px]">
        Fitness Room
      </p>

      <div className="-translate-x-1/2 absolute bg-[#99b81b] h-[26px] left-[calc(50%+189.5px)] rounded-[50px] top-[7731px] w-[49px]" />
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] h-[17px] leading-[23px] left-[calc(50%+178px)] not-italic text-[13px] text-white top-[7733px] w-[27px]">
        Spa
      </p>

      <div className="-translate-x-1/2 absolute bg-[#99b81b] h-[26px] left-[calc(50%+251px)] rounded-[50px] top-[7731px] w-[52px]" />
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] h-[17px] leading-[23px] left-[calc(50%+238px)] not-italic text-[13px] text-white top-[7733px] w-[27px]">
        Pool
      </p>

      <div className="-translate-x-1/2 absolute bg-[#99b81b] h-[26px] left-[calc(50%+323px)] rounded-[50px] top-[7731px] w-[76px]" />
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] h-[17px] leading-[23px] left-[calc(50%+298px)] not-italic text-[13px] text-white top-[7733px] w-[54px]">
        Massage
      </p>

      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:Medium',sans-serif] leading-[normal] left-[calc(50%+225px)] not-italic text-[28px] text-black text-center top-[7685px] whitespace-nowrap">
        Recovery
      </p>

      <PlayButton
        left="left-[calc(50%-354.5px)]"
        top="top-[6818px]"
        path={svgPaths.p26b5e500}
      />

      <PlayButton
        left="left-[calc(50%+92.5px)]"
        top="top-[6818px]"
        path={svgPaths.p188d3880}
      />

      <PlayButton
        left="left-[calc(50%+357.5px)]"
        top="top-[7450px]"
        path={svgPaths.p26b5e500}
      />

      <PlayButton
        left="left-[calc(50%-84.5px)]"
        top="top-[7460px]"
        path={svgPaths.p26b5e500}
      />
    </>
  );
}