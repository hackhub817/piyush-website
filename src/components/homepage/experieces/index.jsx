import React from "react";
import { FaChartLine, FaServer, FaCogs, FaTrophy, FaUsers, FaLaptopCode } from "react-icons/fa";
import { Timeline } from "../../helper/timeline";
import { workExperience } from "@/utils/data/index";

// Auto-extract metrics from strings (e.g. "40%", "100+", "70%") to create the FAANG impact badges
const extractMetrics = (text) => {
  const metrics = [];
  if (!text) return metrics;

  if (text.includes("40%")) metrics.push({ label: "Efficiency", value: "40%", icon: <FaChartLine /> });
  if (text.includes("70%")) metrics.push({ label: "Faster", value: "70%", icon: <FaServer /> });
  if (text.includes("100+")) metrics.push({ label: "Scale", value: "100+ Users", icon: <FaUsers /> });
  if (text.includes("50+")) metrics.push({ label: "Mentored", value: "50+ Students", icon: <FaUsers /> });
  if (text.includes("250+")) metrics.push({ label: "Attendance", value: "250+ People", icon: <FaTrophy /> });

  return metrics;
};

// Guess tech stack based on keywords in description
const extractTechMatches = (text) => {
  const allTech = ["Spring Boot", "Kafka", "Redis", "Microservices", "Node.js", "MongoDB", "React", "JWT", "Nextjs", "TypeScript", "Cron"];
  return allTech.filter(tech => text.toLowerCase().includes(tech.toLowerCase()));
};

const Experiences = () => {
  // Map the user's authentic data from index.ts into the Timeline format
  const timelineData = workExperience.map((exp) => {

    // Combine desc1 & desc2 for keyword scanning
    const fullDesc = `${exp.desc1 || ""} ${exp.desc2 || ""}`;
    const impactMetrics = extractMetrics(fullDesc);
    const techTags = extractTechMatches(fullDesc);

    return {
      title: exp.duration || "Freelancing",
      content: (
        <div className="relative group w-full mb-10 md:mb-0">
          <div className="absolute -inset-[1px] bg-gradient-to-r from-violet-600 via-pink-500 to-fuchsia-600 rounded-2xl opacity-20 group-hover:opacity-60 transition duration-700 blur-sm"></div>
          <div className="relative bg-[#0d1224]/80 backdrop-blur-xl border border-white/10 p-6 sm:p-8 rounded-2xl shadow-xl hover:bg-[#0d1224] transition-colors duration-500">

            {/* Header: Title & Company */}
            <div className="flex flex-col gap-1">
              <h3 className="text-xl sm:text-2xl font-bold text-white bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">{exp.title}</h3>
              {exp.company && <h4 className="text-sm sm:text-base font-semibold text-gray-300">{exp.company}</h4>}
            </div>

            {/* Auto-extracted Impact Metrics */}
            {impactMetrics.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-5">
                {impactMetrics.map((metric, i) => (
                  <div key={i} className="flex items-center gap-2 bg-gradient-to-r from-violet-500/10 to-pink-500/10 border border-violet-500/20 px-3 py-2 rounded-lg shadow-inner">
                    <span className="text-violet-400 text-sm sm:text-lg hidden sm:block">{metric.icon}</span>
                    <div className="flex flex-col leading-tight">
                      <span className="text-white font-bold text-xs sm:text-sm">{metric.value}</span>
                      <span className="text-gray-500 text-[10px] uppercase tracking-wider">{metric.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Actual Descriptions from index.ts */}
            <div className="mt-5 space-y-3">
              {exp.desc1 && (
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed flex items-start gap-2">
                  <span className="text-violet-500 mt-1">▹</span> {exp.desc1}
                </p>
              )}
              {exp.desc2 && (
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed flex items-start gap-2">
                  <span className="text-violet-500 mt-1">▹</span> {exp.desc2}
                </p>
              )}
            </div>

            {/* Inferred Tech Stack */}
            {techTags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-white/5">
                {techTags.map((t, i) => (
                  <span key={i} className="text-[10px] sm:text-[11px] font-bold tracking-wider text-pink-300/80 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors cursor-default">
                    {t}
                  </span>
                ))}
              </div>
            )}

          </div>
        </div>
      )
    };
  });

  return (
    <section id="experience" className="pb-16 px-4 sm:px-6 relative z-10 w-full overflow-hidden">
      <Timeline data={timelineData} />
    </section>
  );
};

export default Experiences;
