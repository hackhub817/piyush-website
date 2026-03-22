"use client";

import { useEffect, useState } from "react";
import { personalData } from "@/utils/data/personal-data";
import { SiLeetcode, SiGithub } from "react-icons/si";
import { FaCodeBranch, FaStar, FaTrophy, FaMedal, FaChartLine, FaTags, FaFire, FaSpinner } from "react-icons/fa";

const getUsername = (url) => {
  if (!url) return "";
  return url.split("/").filter(Boolean).pop();
};

const githubUser = getUsername(personalData.github) || "hackhub817";
const leetcodeUser = getUsername(personalData.leetcode) || "CodWin123";

// Skeleton shimmer block
const Skeleton = ({ className = "" }) => (
  <div className={`animate-pulse bg-white/5 rounded-xl ${className}`} />
);

const getBadgeUrl = (url) => {
  if (!url) return "";
  return url.startsWith("/") ? `https://leetcode.com${url}` : url;
};

const CodingProfiles = () => {
  const [lcStats, setLcStats] = useState(null);
  const [lcContest, setLcContest] = useState(null);
  const [lcBadges, setLcBadges] = useState(null);
  const [lcSkills, setLcSkills] = useState(null);
  const [github, setGithub] = useState(null);

  useEffect(() => {
    // ── LeetCode: solved counts
    fetch(`https://alfa-leetcode-api.onrender.com/${leetcodeUser}/solved`)
      .then(r => r.json())
      .then(d => {
        if (d?.solvedProblem !== undefined) {
          setLcStats({
            totalSolved: d.solvedProblem,
            easySolved: d.easySolved,
            mediumSolved: d.mediumSolved,
            hardSolved: d.hardSolved,
            totalEasy: 838,
            totalMedium: 1753,
            totalHard: 749,
          });
        }
      }).catch(() => null);

    // ── LeetCode: contest rating + history
    fetch(`https://alfa-leetcode-api.onrender.com/${leetcodeUser}/contest`)
      .then(r => r.json())
      .then(d => { if (d?.contestRating) setLcContest(d); })
      .catch(() => null);

    // ── LeetCode: badges (real icon URLs from API)
    fetch(`https://alfa-leetcode-api.onrender.com/${leetcodeUser}/badges`)
      .then(r => r.json())
      .then(d => { if (d?.badges) setLcBadges(d); })
      .catch(() => null);

    // ── LeetCode: top topics
    fetch(`https://alfa-leetcode-api.onrender.com/skillStats/${leetcodeUser}`)
      .then(r => r.json())
      .then(d => {
        const counts = d?.data?.matchedUser?.tagProblemCounts;
        if (counts) {
          const all = [...(counts.advanced || []), ...(counts.intermediate || []), ...(counts.fundamental || [])];
          all.sort((a, b) => b.problemsSolved - a.problemsSolved);
          setLcSkills(all.slice(0, 6));
        }
      }).catch(() => null);

    // ── GitHub: profile
    fetch(`https://api.github.com/users/${githubUser}`)
      .then(r => r.json())
      .then(d => { if (d?.login) setGithub(d); })
      .catch(() => null);
  }, []);

  // ── Contest Rating Sparkline
  const renderTrendGraph = () => {
    const data = lcContest?.contestParticipation;
    if (!data?.length) return null;
    const ratings = data.map(d => d.rating);
    const minR = Math.min(...ratings), maxR = Math.max(...ratings), range = maxR - minR || 1;
    const W = 300, H = 55;
    const pts = data.map((d, i) =>
      `${(i / (data.length - 1)) * W},${H - ((d.rating - minR) / range) * H}`
    ).join(" ");

    return (
      <div className="bg-black/30 border border-white/5 p-4 rounded-xl">
        <div className="flex justify-between items-center mb-1">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <FaChartLine className="text-blue-400" /> Rating Trend
          </h4>
          <span className="text-blue-400 text-xs font-bold bg-blue-500/10 px-2 py-0.5 rounded">
            Peak: {Math.round(maxR)}
          </span>
        </div>
        <div className="flex justify-between text-[10px] text-gray-500 mb-1">
          <span>{Math.round(minR)}</span><span>{Math.round(maxR)}</span>
        </div>
        <div className="w-full h-[55px]">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" preserveAspectRatio="none">
            <polyline fill="none" stroke="rgba(59,130,246,0.3)" strokeWidth="8"
              strokeLinecap="round" strokeLinejoin="round" points={pts}
              style={{ filter: "blur(4px)" }} />
            <polyline fill="none" stroke="#3b82f6" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" points={pts} />
          </svg>
        </div>
      </div>
    );
  };

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 relative z-10">
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-center my-8 lg:py-8">
          <div className="flex items-center">
            <span className="w-12 md:w-24 h-[2px] bg-[#1a1443]"></span>
            <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl md:text-2xl rounded-md font-bold uppercase tracking-wide shadow-lg">
              Coding Profiles
            </span>
            <span className="w-12 md:w-24 h-[2px] bg-[#1a1443]"></span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 mt-12">

          {/* ── LEETCODE ────────────────────────────────────── */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
            <div className="relative h-full bg-[#0d1224]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 hover:border-yellow-500/50 transition-all duration-500 shadow-2xl flex flex-col gap-5">

              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl shadow-lg ring-1 ring-white/20">
                    <SiLeetcode className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">LeetCode</h3>
                    <p className="text-yellow-500/70 text-xs mt-0.5">@{leetcodeUser}</p>
                  </div>
                </div>
                <a href={personalData.leetcode} target="_blank" rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-xs font-semibold hover:bg-yellow-500 hover:border-yellow-500 transition-all">
                  Profile →
                </a>
              </div>

              {/* Solved + Rating */}
              {!lcStats || !lcContest ? (
                <div className="grid grid-cols-2 gap-4">
                  <Skeleton className="h-24" />
                  <Skeleton className="h-24" />
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/5 rounded-2xl p-5 flex flex-col justify-center items-center">
                    <h4 className="text-4xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                      {lcStats.totalSolved}
                    </h4>
                    <p className="text-gray-400 text-[10px] uppercase tracking-widest text-center mt-1">
                      Questions Solved
                    </p>
                  </div>
                  <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-5 flex flex-col justify-center items-center shadow-inner">
                    <h4 className="text-4xl font-black text-white flex items-center gap-2">
                      <FaTrophy className="text-yellow-500 w-6 h-6" />
                      {Math.round(lcContest.contestRating)}
                    </h4>
                    <p className="text-yellow-500/80 text-[10px] uppercase font-bold tracking-widest mt-1">
                      Contest Rating
                    </p>
                  </div>
                </div>
              )}


              {/* Top Topics */}


              {/* Rating Trend Graph */}
              {!lcContest ? (
                <Skeleton className="h-12" />
              ) : renderTrendGraph()}

              {/* LeetCode Badges */}
              <div className="bg-black/30 border border-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <FaMedal className="text-orange-400" />
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">LeetCode Badges</h4>
                  {lcBadges?.badgesCount > 0 && (
                    <span className="ml-auto text-[10px] bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded-full font-bold">
                      {lcBadges.badgesCount} Earned
                    </span>
                  )}
                </div>
                {!lcBadges ? (
                  <div className="flex items-center gap-2 text-gray-500 text-xs py-1">
                    <FaSpinner className="animate-spin" /> Loading badges from LeetCode...
                  </div>
                ) : lcBadges.badges?.length > 0 ? (
                  <div className="flex flex-wrap gap-4 items-start">
                    {lcBadges.badges.map((b, i) => (
                      <div key={i} title={b.displayName} className="flex flex-col items-center gap-1 group/b">
                        <img
                          src={getBadgeUrl(b.icon)}
                          alt={b.displayName}
                          className="w-12 h-12 object-contain hover:scale-125 transition-transform flex-shrink-0 drop-shadow-md"
                          onError={(e) => { e.currentTarget.style.display = "none"; }}
                        />
                        <span className="text-[9px] text-gray-500 text-center w-14 truncate group-hover/b:text-gray-300 transition-colors">
                          {b.displayName}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-xs italic">No badges found</p>
                )}
              </div>

            </div>
          </div>

          {/* ── GITHUB ────────────────────────────────────── */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
            <div className="relative h-full bg-[#0d1224]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 hover:border-violet-500/50 transition-all duration-500 shadow-2xl flex flex-col gap-5">

              {/* Header */}
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-violet-500 to-purple-700 rounded-2xl shadow-lg ring-1 ring-white/20">
                    <SiGithub className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">GitHub</h3>
                    {github
                      ? <p className="text-violet-400 text-xs mt-0.5">@{github.login}</p>
                      : <Skeleton className="h-3 w-24 mt-1" />}
                  </div>
                </div>
                <a href={personalData.github} target="_blank" rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-xs font-semibold hover:bg-violet-500 hover:border-violet-500 transition-all">
                  Profile →
                </a>
              </div>

              {/* Repos + Followers */}
              {!github ? (
                <div className="grid grid-cols-2 gap-4"><Skeleton className="h-24" /><Skeleton className="h-24" /></div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/5 rounded-2xl p-5 flex flex-col justify-center items-center">
                    <h4 className="text-4xl font-black text-white">{github.public_repos}</h4>
                    <p className="text-gray-400 text-[10px] uppercase tracking-widest mt-1.5 flex items-center gap-1.5">
                      <FaCodeBranch className="text-violet-400" /> Repositories
                    </p>
                  </div>
                  <div className="bg-white/5 border border-white/5 rounded-2xl p-5 flex flex-col justify-center items-center">
                    <h4 className="text-4xl font-black text-white">{github.followers}</h4>
                    <p className="text-gray-400 text-[10px] uppercase tracking-widest mt-1.5 flex items-center gap-1.5">
                      <FaStar className="text-violet-400" /> Followers
                    </p>
                  </div>
                </div>
              )}



              {/* GitHub Streak */}
              <div className="bg-black/40 rounded-2xl border border-white/5 p-4 flex flex-col">
                <div className="flex items-center gap-2 mb-2">
                  <FaFire className="text-orange-500" />
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Streaks & Contributions</h4>
                </div>
                <img loading="lazy"
                  src={`https://github-readme-streak-stats.herokuapp.com/?user=${githubUser}&theme=transparent&hide_border=true&ring=A855F7&fire=FF6B6B&currStreakLabel=A855F7&sideNums=FFFFFF&currStreakNum=FFFFFF&sideLabels=9CA3AF&dates=6B7280`}
                  alt="GitHub Streak"
                  className="w-full h-auto object-contain hover:scale-[1.02] transition-transform duration-300"
                />
              </div>


            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;