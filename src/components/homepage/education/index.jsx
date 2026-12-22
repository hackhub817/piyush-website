// @flow strict

import { educations } from "@/utils/data/educations";
import { BsPersonWorkspace } from "react-icons/bs";
import AnimationLottie from "../../helper/animation-lottie";
import GlowCard from "../../helper/glow-card";
import lottieFile from "@/assets/lottie/study.json";

function Education() {
  return (
    <div
      id="education"
      className="relative z-50 border-t my-12 lg:my-24 border-zinc-200 px-4 sm:px-6"
    >
      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-12 sm:w-24 h-[2px] bg-zinc-300"></span>
          <span className="font-display bg-zinc-950 w-fit text-white p-2 px-5 text-lg sm:text-xl rounded-md font-semibold">
            Education
          </span>
          <span className="w-12 sm:w-24 h-[2px] bg-zinc-300"></span>
        </div>
      </div>

      <div className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="flex justify-center items-start min-w-0">
            <div className="w-full max-w-[320px] sm:max-w-[380px] lg:w-3/4">
              <AnimationLottie animationPath={lottieFile} />
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex flex-col gap-5 sm:gap-6">
              {educations.map((education) => (
                <GlowCard
                  key={education.id}
                  identifier={`education-${education.id}`}
                >
                  <div className="p-3 relative text-zinc-950">
                    <div className="flex justify-center">
                      <p className="text-xs sm:text-sm font-mono font-semibold text-emerald-700">
                        {education.duration}
                      </p>
                    </div>
                    <div className="flex items-center gap-x-4 sm:gap-x-8 px-2 sm:px-3 py-4 sm:py-5">
                      <div className="text-emerald-700 transition-all duration-300 hover:scale-125 shrink-0">
                        <BsPersonWorkspace size={32} className="sm:w-9 sm:h-9" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-sm sm:text-xl mb-1 font-bold uppercase text-zinc-950">
                          {education.title}
                        </p>
                        <p className="text-xs sm:text-base text-zinc-600">
                          {education.institution}
                        </p>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Education;
