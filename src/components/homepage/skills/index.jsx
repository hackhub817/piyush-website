// @flow strict

import { useState } from "react";
import { skillCategories } from "@/utils/data/skills";
import { skillsImage } from "@/utils/skill-image";
import { FaCloud, FaCode, FaDatabase, FaLaptopCode, FaServer } from "react-icons/fa";

const CATEGORY_ICONS = {
  languages: <FaCode size={15} />,
  backend: <FaServer size={15} />,
  frontend: <FaLaptopCode size={15} />,
  databases: <FaDatabase size={14} />,
  "cloud-ai": <FaCloud size={15} />,
};

const CORE_HIGHLIGHTS = new Set([
  "Java (8/17/21)",
  "Spring Boot",
  "Apache Kafka",
  "Redis",
  "React.js",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Docker",
  "Kubernetes",
  "Spring AI",
  "RAG",
]);

function Skills() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleCategories =
    activeFilter === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeFilter);

  const totalSkills = new Set(
    skillCategories.flatMap((c) => c.skills)
  ).size;

  return (
    <section
      id="skills"
      className="py-12 lg:py-16 px-4 sm:px-6 relative z-10 max-w-7xl mx-auto"
    >
      {/* Editorial Section Header + Interactive Category Filter */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-700 font-semibold">
            03 / Technical Skills
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 mt-1.5">
            Production stack across backend, frontend, data, cloud &amp; AI
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-white border border-zinc-200 p-1 rounded-xl w-full lg:w-auto shadow-sm">
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeFilter === "all"
                ? "bg-emerald-700 text-white shadow-sm"
                : "text-zinc-600 hover:text-zinc-950"
            }`}
          >
            All ({totalSkills})
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveFilter(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeFilter === cat.id
                  ? "bg-emerald-700 text-white shadow-sm"
                  : "text-zinc-600 hover:text-zinc-950"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Balanced Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {visibleCategories.map((category) => {
          const spanClass =
            activeFilter === "all" ? category.colSpan : "lg:col-span-12";

          return (
            <div
              key={category.id}
              className={`${spanClass} min-w-0 relative group rounded-2xl border border-zinc-200 bg-white shadow-sm overflow-hidden hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between animate-exp-enter`}
            >
              {/* Unified top accent hairline */}
              <div className="h-[2px] w-full bg-gradient-to-r from-emerald-600 via-emerald-400/50 to-transparent" />

              <div className="p-5 sm:p-6 flex flex-col gap-5 h-full">
                {/* Card Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                      {CATEGORY_ICONS[category.id]}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono font-bold text-emerald-700">
                          {category.num}
                        </span>
                        <h3 className="text-base font-bold text-zinc-950">
                          {category.title}
                        </h3>
                      </div>
                      <p className="text-xs text-zinc-600 mt-0.5">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="text-[11px] font-mono text-zinc-600 bg-zinc-50 border border-zinc-200 px-2.5 py-0.5 rounded-full shrink-0">
                    {category.skills.length}
                  </span>
                </div>

                {/* Skill Chips */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const iconSrc = skillsImage(skill);
                    const isCore = CORE_HIGHLIGHTS.has(skill);
                    return (
                      <span
                        key={skill}
                        className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-all duration-200 cursor-default ${
                          isCore
                            ? "bg-emerald-50/80 border-emerald-200 text-zinc-950 hover:border-emerald-400"
                            : "bg-zinc-50 border-zinc-200 text-zinc-800 hover:border-emerald-300"
                        }`}
                      >
                        {iconSrc ? (
                          <img
                            loading="lazy"
                            src={iconSrc}
                            alt=""
                            className="w-4 h-4 object-contain shrink-0"
                          />
                        ) : (
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                              isCore ? "bg-emerald-600" : "bg-zinc-400"
                            }`}
                          />
                        )}
                        <span>{skill}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Clean Bottom Core Stack Summary Bar */}
      <div className="mt-5 rounded-xl border border-zinc-200 bg-white px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-600 shadow-sm">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-600" />
          <strong className="text-zinc-950">Primary Daily Stack:</strong>
          <span>
            Java (8/17/21) &bull; Spring Boot &bull; Microservices &bull; Apache Kafka &bull; Redis &bull; React / Next.js &bull; TypeScript &bull; Tailwind CSS &bull; Docker &bull; Kubernetes &bull; Spring AI / RAG
          </span>
        </span>
        <span className="font-mono text-[11px] text-zinc-600">
          {totalSkills} Production Technologies
        </span>
      </div>
    </section>
  );
}

export default Skills;
