"use client";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import SkillPayload from "@/models/skillpayload";
import Image from "next/image";

interface GlowingCardsProps {
  payload: SkillPayload; // Define the type of the payload
}

export function AboutMeGlowingCards({ payload }: GlowingCardsProps) {
  return (
    <div
      className={`relative   w-full md:h-[18rem] rounded-2xl  p-2 md:rounded-2xl md:p-2`}
    >
      <GlowingEffect
        spread={40}
        glow={true}
        disabled={false}
        proximity={64}
        inactiveZone={0.01}
      />
      <div className="border-0.75 relative flex h-full  flex-col justify-between dark:bg-black  overflow-hidden rounded-xl px-5 py-5   dark:shadow-[0px_0px_15px_0px_#A9A9A9]">
        <div className="flex flex-col  items-center  gap-1">
          <div className="w-full h-30 md:h-45 relative  bg-white  rounded-lg  ">
            <Image
              fill
              src={payload.image}
              className="object-contain rounded brightness-95"
              alt="image"
            />
          </div>

          <div className="  flex flex-col pt-3   justify-center ">
            <h3 className="-tracking-4 pt-0.5 font-sans text-xl/[1.375rem] font-semibold text-balance text-black md:text-1xl/[1.875rem]  dark:text-white">
              {payload.title}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}
