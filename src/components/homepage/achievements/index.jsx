import React from "react";
import Achievecard from "../../helper/achievecard";
import GlowCard from "../../helper/glow-card";

function Achievements() {
  const achievements = [
    {
      id: 1,
      description:
        "Selected for the Smart India Hackathon 2022 Finals, representing a team of 6 at KLE College, Karnataka.",
    },
    {
      id: 2,
      description:
        "Achieved a top rating of 1770 on LeetCode, solving over 600 data structure and algorithmic problems with high accuracy.",
    },
    {
      id: 3,
      description:
        "Secured the Gold position in the EdXR Challenge Hackathon, winning a prize of 400 Euros.",
    },
    {
      id: 4,
      description:
        "Won 1st prize in a college-level innovation competition, securing an initial seed funding offer for a prototype project.",
    },
  ];

  return (
    <div className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-1/2 transform -translate-x-1/2 filter blur-3xl opacity-20"></div>

      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-11/12 lg:w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-12 md:w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-lg md:text-xl rounded-md">
            Achievements
          </span>
          <span className="w-12 md:w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        {achievements.map((achieve) => (
          <div key={achieve.id} className="py-4 px-6">
            <GlowCard identifier={`achieve-${achieve.id}`}>
              <Achievecard description={achieve.description} />
            </GlowCard>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Achievements;
