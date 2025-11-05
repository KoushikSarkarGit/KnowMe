"use client";

import { GlowingCards } from "./GlowingCards";
import allskills from "@/helper/skills.json";
import SkillPayload from "@/models/skillpayload";
import { useState, useEffect } from "react";

const SkillList = allskills.skills;
function SkillSection() {
  const [isall, setIsall] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  });

  useEffect(() => {
    // Handler to call on window resize

    //1120 to 1480

    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Call handler right away so state gets updated with initial window size
    handleResize();

    // Remove event listener on cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const tooggleSkills = () => {
    setIsall(!isall);
  };

  return (
    <div className="w-full min-h-[35rem] h-auto p-5 flex-col justify-center">
      <h1 className="text-center mt-2 mb-9 text-3xl leading-8 font-extrabold tracking-normal text-white sm:text-4xl">
        My Core Skills
      </h1>
      <div className=" w-full size-fit   flex flex-row justify-around flex-wrap">
        {SkillList.map((item: SkillPayload, index) => {
          if (item.id === "118") {
            if (windowSize.width >= 1120 && windowSize.width <= 1480) {
              return (
                item.isFeatured && (
                  <GlowingCards key={index * 111} payload={item} />
                )
              );
            } else {
              return null;
            }
          } else {
            return (
              item.isFeatured && (
                <GlowingCards key={index * 111} payload={item} />
              )
            );
          }
        })}

        {isall &&
          SkillList.map((item: SkillPayload, index) => {
            return (
              !item.isFeatured && (
                <GlowingCards key={index * 111} payload={item} />
              )
            );
          })}
      </div>

      <div className=" mt-15 mb-15 w-full flex justify-center">
        <div
          className=" w-28 cursor-pointer text-center  px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200"
          onClick={tooggleSkills}
        >
          {isall ? "See Less" : "View All"}
        </div>
      </div>
    </div>
  );
}

export default SkillSection;
