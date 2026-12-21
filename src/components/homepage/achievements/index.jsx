import React from "react";
import { personalData } from "@/utils/data/personal-data";
import { FaAward, FaChartLine, FaCode, FaMedal, FaTrophy } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

const RATING_TREND = [1518, 1572, 1624, 1605, 1678, 1726, 1774, 1804];

const HONORS_LEDGER = [
  {
    id: 1,
    rank: "GOLD • 1ST",
    title: "EdXR Challenge Hackathon",
    venue: "International Hackathon",
    detail:
      "Secured 1st place (Gold) among competing engineering teams and won a €400 cash prize.",
    outcome: "€400 Prize",
    icon: <FaMedal size={15} />,
    iconCls: "bg-[#16f2b3]/15 border-[#16f2b3]/30 text-[#16f2b3]",
    outcomeCls: "text-[#16f2b3] bg-[#16f2b3]/10 border-[#16f2b3]/25",
  },
  {
    id: 2,
    rank: "FINALIST",
    title: "Smart India Hackathon 2022",
    venue: "KLE College, Karnataka • Team of 6",
    detail:
      "Selected for the national grand finale representing a 6-member engineering team.",
    outcome: "National Finals",
    icon: <FaTrophy size={14} />,
    iconCls: "bg-violet-500/15 border-violet-500/30 text-violet-300",
    outcomeCls: "text-violet-300 bg-violet-500/10 border-violet-500/25",
  },
  {
    id: 3,
    rank: "1ST PRIZE",
    title: "Innovation Competition",
    venue: "College-Level Prototype Pitch",
    detail:
      "Won 1st prize for an original working prototype and earned an initial seed funding offer.",
    outcome: "Seed Offer",
    icon: <FaAward size={15} />,
    iconCls: "bg-pink-500/15 border-pink-500/30 text-pink-300",
    outcomeCls: "text-pink-300 bg-pink-500/10 border-pink-500/25",
  },
];

function RatingSparkline() {
  const minR = Math.min(...RATING_TREND);
  const maxR = Math.max(...RATING_TREND);
  const range = maxR - minR || 1;
  const W = 280;
  const H = 56;
  const padY = 6;
  const usableH = H - padY * 2;

  const coords = RATING_TREND.map((r, i) => ({
    x: (i / (RATING_TREND.length - 1)) * W,
    y: padY + (usableH - ((r - minR) / range) * usableH),
  }));

  const linePts = coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath = `M 0,${H} L ${coords
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" L ")} L ${W},${H} Z`;
  const last = coords[coords.length - 1];

  return (
    <div className="rounded-xl bg-black/30 border border-white/10 p-3.5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
          <FaChartLine className="text-amber-400" size={10} /> Rating Trajectory
        </span>
        <span className="text-[10px] font-mono text-amber-300">
          {minR} &rarr; {maxR}
        </span>
      </div>

      <div className="w-full h-[56px]">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full overflow-visible" preserveAspectRatio="none">
          <defs>
            <linearGradient id="achRatingFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="0" y1={H / 2} x2={W} y2={H / 2} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
          <path d={areaPath} fill="url(#achRatingFill)" />
          <polyline
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={linePts}
          />
          <circle cx={last.x} cy={last.y} r="3.5" fill="#fbbf24" stroke="#0d1224" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}

function Achievements() {
  return (
    <section
      id="achievements"
      className="py-12 lg:py-16 px-4 sm:px-6 relative z-10 max-w-7xl mx-auto"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#16f2b3]">
            05 / Achievements
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1.5">
            Competitive standings &amp; hackathon wins
          </h2>
        </div>

        <span className="self-start sm:self-auto text-xs font-mono text-gray-400 bg-[#0d1224]/80 border border-white/10 px-3 py-1.5 rounded-full">
          Global Top 7.59% &bull; 3 Competition Honors
        </span>
      </div>

      {/* Balanced Spotlight + Ledger Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Data-Rich LeetCode Knight Plaque (no empty vertical gaps) */}
        <div className="lg:col-span-5 relative group flex flex-col">
          <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-amber-400/25 via-orange-500/15 to-transparent opacity-60 blur-sm pointer-events-none" />

          <div className="relative h-full rounded-2xl border border-white/10 bg-[#0d1224]/90 backdrop-blur-xl overflow-hidden shadow-2xl flex flex-col">
            <div className="h-[2px] w-full bg-gradient-to-r from-amber-400 via-orange-400 to-transparent" />

            <div className="p-5 sm:p-6 flex flex-col justify-between gap-4 h-full">
              {/* Top Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-300 flex items-center justify-center shrink-0">
                    <FaCode size={17} />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-semibold">
                      Global Standing
                    </span>
                    <h3 className="text-lg font-bold text-white">
                      LeetCode Knight
                    </h3>
                  </div>
                </div>

                <a
                  href={personalData.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LeetCode profile"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-gray-300 hover:text-amber-300 hover:border-amber-400/40 text-xs font-medium transition-colors no-underline"
                >
                  <span>Verify</span>
                  <FiArrowUpRight size={12} />
                </a>
              </div>

              {/* Dual Metric Tiles */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-black/30 border border-white/10 px-4 py-3">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
                    Contest Rating
                  </p>
                  <p className="text-3xl font-black tracking-tight bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent mt-0.5">
                    1804
                  </p>
                </div>

                <div className="rounded-xl bg-black/30 border border-white/10 px-4 py-3">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
                    Problems Solved
                  </p>
                  <p className="text-3xl font-black tracking-tight text-white mt-0.5">
                    767+
                  </p>
                </div>
              </div>

              {/* Embedded Rating Trend Chart */}
              <RatingSparkline />

              {/* Footer Standing Tags */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10">
                <span className="text-[11px] font-semibold text-amber-300 bg-amber-400/10 border border-amber-400/25 px-2.5 py-1 rounded-full">
                  Top 7.59% Globally
                </span>
                <span className="text-[11px] font-mono text-gray-400">
                  DP &bull; Graphs &bull; Contests
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Structured Honors Ledger */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0d1224]/85 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-white/10 bg-white/[0.02] flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-gray-400">
            <span>Hackathons &amp; Competitions</span>
            <span className="text-[#16f2b3]">Verified Milestones</span>
          </div>

          <div className="divide-y divide-white/10 flex-1 flex flex-col justify-between">
            {HONORS_LEDGER.map((item) => (
              <div
                key={item.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.03] transition-colors flex-1"
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${item.iconCls}`}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono font-bold tracking-wider text-gray-400">
                        {item.rank}
                      </span>
                      <span className="text-gray-600">&bull;</span>
                      <span className="text-xs text-gray-400">{item.venue}</span>
                    </div>
                    <h3 className="text-base font-bold text-white mt-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 mt-1 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>

                <span
                  className={`self-start sm:self-center text-[11px] font-semibold px-3 py-1 rounded-full border shrink-0 whitespace-nowrap ${item.outcomeCls}`}
                >
                  {item.outcome}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Achievements;
