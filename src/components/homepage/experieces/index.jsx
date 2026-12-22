import React, { useState } from "react";
import { workExperience } from "@/utils/data/index";
import { FiCalendar, FiLayers } from "react-icons/fi";

const METRIC_REGEX =
  /(\b\d[\d.,]*[MK]?\+?(?:\s+(?:sellers|buyers|microservices|users|database records|students|participants|student developers|RBAC portals))?|\bINR\s+5L\+\s+Cr\s+GMV|\b\d+%\b)/gi;

const COMPANY_INITIALS = {
  1: "TC",
  2: "DO",
  3: "KX",
  4: "AK",
  5: "KI",
  6: "KT",
};

function HighlightedPoint({ text }) {
  const parts = text.split(METRIC_REGEX);
  return (
    <span>
      {parts.map((part, idx) =>
        idx % 2 === 1 ? (
          <strong key={idx} className="text-zinc-950 font-semibold">
            {part}
          </strong>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </span>
  );
}

function ExperienceCard({ exp }) {
  const points = exp.points ?? [exp.desc1, exp.desc2].filter(Boolean);
  const initials = COMPANY_INITIALS[exp.id] || "SW";

  return (
    <div key={exp.id} className="relative group animate-exp-enter">
      <div className="relative rounded-2xl border border-zinc-200 bg-white shadow-md overflow-hidden">
        {/* Top gradient hairline */}
        <div className="h-[2px] w-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-transparent" />

        <div className="p-5 sm:p-6 flex flex-col gap-5">
          {/* Role Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-zinc-200">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 flex items-center justify-center font-mono text-sm font-bold shrink-0">
                {initials}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-zinc-950 tracking-tight">
                    {exp.title}
                  </h3>
                  {exp.current && (
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                      Current Role
                    </span>
                  )}
                </div>
                <p className="text-sm font-semibold text-emerald-700 mt-0.5">
                  {exp.company}
                </p>
                {exp.context && (
                  <p className="text-xs text-zinc-600 mt-1.5 flex items-center gap-1.5">
                    <FiLayers size={12} className="text-emerald-700 shrink-0" />
                    <span>{exp.context}</span>
                  </p>
                )}
              </div>
            </div>

            <span className="self-start inline-flex items-center gap-1.5 text-xs font-mono text-zinc-700 bg-zinc-50 border border-zinc-200 px-3 py-1.5 rounded-full shrink-0">
              <FiCalendar size={12} className="text-emerald-700" />
              {exp.duration}
            </span>
          </div>

          {/* Quantified Impact Strip */}
          {exp.highlights?.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {exp.highlights.map((item) => (
                <div
                  key={item.label}
                  className="relative overflow-hidden rounded-xl bg-zinc-50 border border-zinc-200 px-3.5 py-2.5"
                >
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-emerald-600/75" />
                  <p className="font-display text-sm sm:text-base font-bold text-zinc-950">
                    {item.value}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-zinc-600 mt-0.5">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Impact Bullets */}
          <ul className="space-y-1.5">
            {points.map((point, idx) => (
              <li
                key={idx}
                className="text-xs sm:text-sm text-zinc-700 leading-relaxed flex items-start gap-3 px-2.5 py-2 rounded-xl hover:bg-zinc-50 transition-colors"
              >
                <span className="font-mono text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded mt-0.5 shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <HighlightedPoint text={point} />
                </span>
              </li>
            ))}
          </ul>

          {/* Scoped Tech Stack */}
          {exp.techStack?.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-zinc-200">
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-600 mr-1.5">
                Stack:
              </span>
              {exp.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] font-medium text-zinc-700 bg-zinc-50 border border-zinc-200 hover:border-emerald-300 hover:text-emerald-700 px-2.5 py-1 rounded-full transition-colors cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const Experiences = () => {
  const [selectedId, setSelectedId] = useState(workExperience[0]?.id ?? 1);
  const [viewMode, setViewMode] = useState("focused");

  const activeExp =
    workExperience.find((e) => e.id === selectedId) || workExperience[0];

  return (
    <section
      id="experience"
      className="py-12 lg:py-16 px-4 sm:px-6 relative z-10 max-w-7xl mx-auto"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-700 font-semibold">
            02 / Engineering Experience
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 mt-1.5">
            Where I&apos;ve built &amp; scaled production systems
          </h2>
        </div>

        {/* Interactive vs All Roles Toggle */}
        <div className="inline-flex items-center gap-1 self-start sm:self-auto bg-white border border-zinc-200 p-1 rounded-xl shadow-sm">
          <button
            type="button"
            onClick={() => setViewMode("focused")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewMode === "focused"
                ? "bg-emerald-700 text-white shadow-sm"
                : "text-zinc-600 hover:text-zinc-950"
            }`}
          >
            Interactive View
          </button>
          <button
            type="button"
            onClick={() => setViewMode("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewMode === "all"
                ? "bg-emerald-700 text-white shadow-sm"
                : "text-zinc-600 hover:text-zinc-950"
            }`}
          >
            All Roles ({workExperience.length})
          </button>
        </div>
      </div>

      {viewMode === "focused" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Connected Timeline Rail */}
          <div className="lg:col-span-4 min-w-0 relative">
            <div className="hidden lg:block absolute left-[19px] top-6 bottom-6 w-[1px] bg-gradient-to-b from-emerald-600/70 via-zinc-300 to-transparent pointer-events-none" />

            <div
              role="tablist"
              aria-label="Work experience organizations"
              className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-col gap-2.5"
            >
              {workExperience.map((exp, idx) => {
                const isSelected = exp.id === activeExp.id;
                const initials = COMPANY_INITIALS[exp.id] || "SW";

                return (
                  <button
                    key={exp.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(exp.id)}
                    className={`relative text-left min-w-0 w-full lg:pl-11 pr-4 py-3 px-4 rounded-xl border transition-all duration-200 ${
                      isSelected
                        ? "bg-white border-emerald-600 shadow-md"
                        : "bg-white/75 border-zinc-200 hover:bg-white hover:border-zinc-300"
                    }`}
                  >
                    {/* Timeline Node Dot (desktop) */}
                    <span
                      className={`hidden lg:flex items-center justify-center absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border transition-all ${
                        isSelected
                          ? "bg-emerald-600 border-emerald-600 shadow-[0_0_8px_rgba(5,150,105,0.45)] scale-110"
                          : "bg-[#fafafa] border-zinc-400"
                      }`}
                    />

                    <div className="flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-7 h-7 rounded-lg border font-mono text-[10px] font-bold flex items-center justify-center shrink-0 ${
                            isSelected
                              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                              : "bg-zinc-100 border-zinc-200 text-zinc-700"
                          }`}
                        >
                          {initials}
                        </span>
                        <div className="min-w-0">
                          <span
                            className={`block text-sm font-bold truncate ${
                              isSelected ? "text-zinc-950" : "text-zinc-700"
                            }`}
                          >
                            {exp.shortName}
                          </span>
                          <span className="block text-[11px] text-zinc-600 truncate">
                            {exp.title}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end shrink-0">
                        <span className="text-[10px] font-mono text-zinc-600">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        {exp.current && (
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
                        )}
                      </div>
                    </div>

                    <p className="text-[10px] font-mono text-zinc-600 mt-2 pl-[38px]">
                      {exp.duration}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Detailed Experience Panel */}
          <div className="lg:col-span-8 min-w-0" role="tabpanel">
            <ExperienceCard exp={activeExp} />
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {workExperience.map((exp) => (
            <ExperienceCard key={exp.id} exp={exp} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Experiences;
