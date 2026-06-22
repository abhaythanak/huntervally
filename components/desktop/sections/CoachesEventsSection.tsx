"use client";

import svgPaths from "../svg-xcyw5cyzh7";
import { imgRectangle34, imgImage1 } from "../images";

function Group7() {
  return (
    <button
      onClick={() => alert("Read blog post...")}
      className="-translate-x-1/2 absolute left-[calc(50%-548px)] top-[8130px] h-[25px] w-[140px] flex items-center gap-[10px] cursor-pointer hover:scale-105 transition-transform bg-transparent border-none text-white text-left"
    >
      <span className="capitalize font-['Matter:Regular',sans-serif] text-[15px] text-white whitespace-nowrap">read more</span>
      <div className="relative h-[8px] w-[27px] shrink-0">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.5185 7.36396">
          <path d={svgPaths.p5487580} fill="var(--stroke-0, white)" id="Arrow 2" />
        </svg>
      </div>
    </button>
  );
}

function Group6() {
  return (
    <button
      onClick={() => alert("Read blog post...")}
      className="-translate-x-1/2 absolute left-[calc(50%+131px)] top-[8132px] h-[25px] w-[140px] flex items-center gap-[10px] cursor-pointer hover:scale-105 transition-transform bg-transparent border-none text-white text-left"
    >
      <span className="capitalize font-['Matter:Regular',sans-serif] text-[15px] text-white whitespace-nowrap">read more</span>
      <div className="relative h-[8px] w-[27px] shrink-0">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.5185 7.36396">
          <path d={svgPaths.p5487580} fill="var(--stroke-0, white)" id="Arrow 2" />
        </svg>
      </div>
    </button>
  );
}

export default function CoachesEventsSection() {
  return (
    <>
      <div className="-translate-x-1/2 absolute h-[278px] left-[calc(50%-338px)] top-[7927px] w-[690px]">
        <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgRectangle34} />
      </div>
      <div className="-translate-x-1/2 absolute bg-[#99b81b] h-[278px] left-[calc(50%+345px)] top-[7927px] w-[676px]" />
      <div className="-translate-x-1/2 absolute left-[calc(50%-329px)] size-[10px] top-[7980px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
          <circle cx="5" cy="5" fill="var(--fill-0, white)" id="Ellipse 7" r="5" />
        </svg>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:Bold',sans-serif] leading-[normal] left-[calc(50%-438.5px)] not-italic text-[36px] text-center text-white top-[7990px] whitespace-nowrap">Our Coaches</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%-548px)] not-italic text-[16px] text-white top-[8052px] w-[334px]">{`Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, `}</p>
      <div className="-translate-x-1/2 absolute left-[calc(50%+256px)] size-[10px] top-[7987px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
          <circle cx="5" cy="5" fill="var(--fill-0, white)" id="Ellipse 7" r="5" />
        </svg>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Matter:Bold',sans-serif] leading-[normal] left-[calc(50%+186px)] not-italic text-[36px] text-center text-white top-[7992px] whitespace-nowrap">Events</p>
      <p className="[word-break:break-word] absolute font-['Matter:Light',sans-serif] leading-[23px] left-[calc(50%+131px)] not-italic text-[16px] text-white top-[8054px] w-[334px]">{`Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, `}</p>
      <Group7 />
      <Group6 />
      <div className="-translate-x-1/2 absolute h-[261px] left-[calc(50%+550.5px)] mix-blend-color-burn opacity-15 top-[7939px] w-[295px]" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
    </>
  );
}
