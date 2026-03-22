// @flow strict

import { personalData } from "@/utils/data/personal-data";

function AboutSection() {
  return (
    <div
      id="about"
      className="relative  mx-auto max-w-6xl flex items-center  px-4 lg:px-20"
    >
      {/* Vertical ABOUT ME label (Desktop only) */}
      <div className="hidden lg:flex flex-col items-center absolute top-1/2 -right-8 -translate-y-1/2">
        <span className="bg-[#1a1443] text-white rotate-90 px-6 py-2 text-xl rounded-md tracking-wider">
          ABOUT ME
        </span>
        <span className="h-40 w-[2px] bg-[#1a1443] mt-4"></span>
      </div>

      {/* Content Wrapper */}
      <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-8">
        {/* Text Section */}
        <div className="w-full  bg-slate-900 border border-slate-800 rounded-xl p-8 lg:p-12 shadow-lg">
          <p className="text-gray-300 text-lg lg:text-2xl font-medium leading-relaxed text-center lg:text-left">
            I’m a{" "}
            <span className="text-white font-bold">Software Engineer </span>{" "}
            specializing in{" "}
            <span className="text-indigo-400"> backend development</span> using
            Spring Boot, Node.js, and Microservices.
            <br />
            <br />I focus on building{" "}
            <span className="text-white">scalable systems</span>, designing
            robust APIs, and solving complex problems. I’ve worked on real-world
            projects involving authentication, real-time data, and distributed
            systems.
            <br />
            <br />
            My experience spans backend engineering,
            <span className="text-indigo-400"> DSA problem-solving</span>, and
            production-ready deployments.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutSection;
