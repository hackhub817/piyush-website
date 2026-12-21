import React, { useState } from "react";
import { workExperience } from "@/utils/data/index";
import { FiCalendar, FiLayers } from "react-icons/fi";

const METRIC_REGEX =
  /(\b\d[\d.,]*[MK]?\+?(?:\s+(?:sellers|buyers|microservices|users|database records|students|participants|student developers|RBAC portals))?|\bINR\s+5L\+\s+Cr\s+GMV|\b\d+%\b)/gi;

const COMPANY_THEME = {
  1: {
    initials: "TC",
    avatarCls: "bg-[#16f2b3]/15 text-[#16f2b3] border-[#16f2b3]/35",
  },
  2: {
    initials: "DO",
    avatarCls: "bg-pink-500/15 text-pink-300 border-pink-500/35",
  },
  3: {
    initials: "KX",
    avatarCls: "bg-violet-500/15 text-violet-300 border-violet-500/35",
  },
  4: {
    initials: "AK",
    avatarCls: "bg-sky-500/15 text-sky-300 border-sky-500/35",
  },
  5: {
    initials: "KI",
    avatarCls: "bg-amber-500/15 text-amber-300 border-amber-500/35",
  },
  6: {
    initials: "KT",
    avatarCls: "bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/35",
  },
};

const STAT_ACCENTS = [
  { text: "text-[#16f2b3]", bar: "from-[#16f2b3]/70 to-emerald-400/20" },
  { text: "text-pink-400", bar: "from-pink-500/70 to-fuchsia-500/20" },
  { text: "text-violet-300", bar: "from-violet-500/70 to-indigo-500/20" },
  { text: "text-amber-300", bar: "from-amber-400/70 to-orange-500/20" },
];

function HighlightedPoint({ text }) {
  const parts = text.split(METRIC_REGEX);
  return (
    <span>
      {parts.map((part, idx) =>
        idx % 2 === 1 ? (
          <strong key={idx} className="text-white font-semibold">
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
  const theme = COMPANY_THEME[exp.id] || {
    initials: "SW",
    avatarCls: "bg-violet-500/15 text-violet-300 border-violet-500/35",
  };

  return (
    <div key={exp.id} className="relative group animate-exp-enter">
      {/* Subtle outer ambient glow */}
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-[#16f2b3]/25 via-violet-500/25 to-pink-500/25 opacity-60 blur-sm pointer-events-none" />

      <div className="relative rounded-2xl border border-white/10 bg-[#0d1224]/90 backdrop-blur-xl shadow-2xl overflow-hidden">
        {/* Top gradient hairline */}
        <div className="h-[2px] w-full bg-gradient-to-r from-[#16f2b3]/80 via-violet-500/80 to-pink-500/80" />

        <div className="p-5 sm:p-6 flex flex-col gap-5">
          {/* Role Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-white/10">
            <div className="flex items-start gap-3.5">
              <div
                className={`w-11 h-11 rounded-xl border flex items-center justify-center font-mono text-sm font-bold shrink-0 shadow-inner ${theme.avatarCls}`}
              >
                {theme.initials}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    {exp.title}
                  </h3>
                  {exp.current && (
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#16f2b3]/10 text-[#16f2b3] border border-[#16f2b3]/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#16f2b3] animate-pulse" />
                      Current Role
                    </span>
                  )}
                </div>
                <p className="text-sm font-semibold bg-gradient-to-r from-[#16f2b3] to-violet-300 bg-clip-text text-transparent mt-0.5">
                  {exp.company}
                </p>
                {exp.context && (
                  <p className="text-xs text-gray-400 mt-1.5 flex items-center gap-1.5">
                    <FiLayers size={12} className="text-violet-400 shrink-0" />
                    <span>{exp.context}</span>
                  </p>
                )}
              </div>
            </div>

            <span className="self-start inline-flex items-center gap-1.5 text-xs font-mono text-gray-200 bg-white/[0.05] border border-white/10 px-3 py-1.5 rounded-full shrink-0">
              <FiCalendar size={12} className="text-pink-400" />
              {exp.duration}
            </span>
          </div>

          {/* Quantified Impact Strip */}
          {exp.highlights?.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {exp.highlights.map((item, idx) => {
                const accent = STAT_ACCENTS[idx % STAT_ACCENTS.length];
                return (
                  <div
                    key={item.label}
                    className="relative overflow-hidden rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2.5 hover:bg-white/[0.05] transition-colors"
                  >
                    <div
                      className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${accent.bar}`}
                    />
                    <p className={`text-sm sm:text-base font-extrabold ${accent.text}`}>
                      {item.value}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-gray-400 mt-0.5">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Impact Bullets */}
          <ul className="space-y-1.5">
            {points.map((point, idx) => (
              <li
                key={idx}
                className="text-xs sm:text-sm text-gray-300 leading-relaxed flex items-start gap-3 px-2.5 py-2 rounded-xl hover:bg-white/[0.03] transition-colors"
              >
                <span className="font-mono text-[10px] font-bold text-violet-300 bg-violet-500/10 border border-violet-500/20 px-1.5 py-0.5 rounded mt-0.5 shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <HighlightedPoint text={point} />
              </li>
            ))}
          </ul>

          {/* Scoped Tech Stack */}
          {exp.techStack?.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-white/10">
              <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 mr-1.5">
                Stack:
              </span>
              {exp.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] font-medium text-gray-200 bg-white/[0.04] border border-white/10 hover:border-[#16f2b3]/40 hover:text-[#16f2b3] px-2.5 py-1 rounded-full transition-colors cursor-default"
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
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#16f2b3]">
            03 / Engineering Experience
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1.5">
            Where I&apos;ve built &amp; scaled production systems
          </h2>
        </div>

        {/* Interactive vs All Roles Toggle */}
        <div className="inline-flex items-center gap-1 self-start sm:self-auto bg-[#0d1224]/80 border border-white/10 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode("focused")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              viewMode === "focused"
                ? "bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Interactive View
          </button>
          <button
            type="button"
            onClick={() => setViewMode("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              viewMode === "all"
                ? "bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow"
                : "text-gray-400 hover:text-white"
            }`}
          >
            All Roles ({workExperience.length})
          </button>
        </div>
      </div>

      {viewMode === "focused" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Connected Timeline Rail */}
          <div className="lg:col-span-4 relative">
            {/* Vertical connector line on desktop */}
            <div className="hidden lg:block absolute left-[19px] top-6 bottom-6 w-[1px] bg-gradient-to-b from-[#16f2b3]/50 via-violet-500/40 to-transparent pointer-events-none" />

            <div
              role="tablist"
              aria-label="Work experience organizations"
              className="flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0"
            >
              {workExperience.map((exp, idx) => {
                const isSelected = exp.id === activeExp.id;
                const theme = COMPANY_THEME[exp.id] || {
                  initials: "SW",
                  avatarCls: "bg-violet-500/15 text-violet-300 border-violet-500/35",
                };

                return (
                  <button
                    key={exp.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(exp.id)}
                    className={`relative text-left shrink-0 lg:shrink lg:pl-11 pr-4 py-3 px-4 rounded-xl border transition-all duration-200 ${
                      isSelected
                        ? "bg-[#0d1224]/95 border-violet-500/50 shadow-lg shadow-violet-950/30"
                        : "bg-white/[0.02] border-white/10 hover:bg-white/[0.05] hover:border-white/20"
                    }`}
                  >
                    {/* Timeline Node Dot (desktop) */}
                    <span
                      className={`hidden lg:flex items-center justify-center absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border transition-all ${
                        isSelected
                          ? "bg-[#16f2b3] border-[#16f2b3] shadow-[0_0_10px_rgba(22,242,179,0.7)] scale-110"
                          : "bg-[#141c36] border-white/30"
                      }`}
                    />

                    <div className="flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-7 h-7 rounded-lg border font-mono text-[10px] font-bold flex items-center justify-center shrink-0 ${theme.avatarCls}`}
                        >
                          {theme.initials}
                        </span>
                        <div className="min-w-0">
                          <span
                            className={`block text-sm font-bold truncate ${
                              isSelected ? "text-white" : "text-gray-300"
                            }`}
                          >
                            {exp.shortName}
                          </span>
                          <span className="block text-[11px] text-gray-400 truncate">
                            {exp.title}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end shrink-0">
                        <span className="text-[10px] font-mono text-gray-500">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        {exp.current && (
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#16f2b3] animate-pulse" />
                        )}
                      </div>
                    </div>

                    <p className="text-[10px] font-mono text-gray-500 mt-2 pl-[38px]">
                      {exp.duration}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Detailed Experience Panel */}
          <div className="lg:col-span-8" role="tabpanel">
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
