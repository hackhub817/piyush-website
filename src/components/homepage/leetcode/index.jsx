"use client";

import { useEffect, useState } from "react";
import { personalData } from "@/utils/data/personal-data";
import { SiLeetcode, SiGithub, SiGeeksforgeeks, SiHackerrank } from "react-icons/si";
import {
  FaCodeBranch,
  FaStar,
  FaTrophy,
  FaMedal,
  FaChartLine,
  FaFire,
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

const getUsername = (url) => {
  if (!url) return "";
  return url.split("/").filter(Boolean).pop();
};

const githubUser = getUsername(personalData.github) || "hackhub817";
const leetcodeUser = getUsername(personalData.leetcode) || "CodWin123";

const Skeleton = ({ className = "" }) => (
  <div className={`animate-pulse bg-white/5 rounded-xl ${className}`} />
);

const getBadgeUrl = (url) => {
  if (!url) return "";
  return url.startsWith("/") ? `https://leetcode.com${url}` : url;
};

const FALLBACK_CONTEST_POINTS = [
  { rating: 1518 },
  { rating: 1572 },
  { rating: 1624 },
  { rating: 1605 },
  { rating: 1678 },
  { rating: 1726 },
  { rating: 1774 },
  { rating: 1804 },
];

const fetchJsonWithTimeout = async (url, timeoutMs = 9000) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
};

const CodingProfiles = () => {
  const [lcStats, setLcStats] = useState(null);
  const [lcContest, setLcContest] = useState(null);
  const [lcBadges, setLcBadges] = useState(null);
  const [github, setGithub] = useState(null);
  const [streakError, setStreakError] = useState(false);

  useEffect(() => {
    let active = true;

    fetchJsonWithTimeout(`https://alfa-leetcode-api.onrender.com/${leetcodeUser}/solved`)
      .then((d) => {
        if (!active) return;
        if (d?.solvedProblem !== undefined) {
          setLcStats({
            totalSolved: d.solvedProblem,
            easySolved: d.easySolved,
            mediumSolved: d.mediumSolved,
            hardSolved: d.hardSolved,
          });
        } else {
          setLcStats({ totalSolved: "767+" });
        }
      })
      .catch(() => {
        if (active) setLcStats({ totalSolved: "767+" });
      });

    fetchJsonWithTimeout(`https://alfa-leetcode-api.onrender.com/${leetcodeUser}/contest`)
      .then((d) => {
        if (!active) return;
        if (d?.contestRating) {
          setLcContest(d);
        } else {
          setLcContest({ contestRating: 1804, contestParticipation: [] });
        }
      })
      .catch(() => {
        if (active) setLcContest({ contestRating: 1804, contestParticipation: [] });
      });

    fetchJsonWithTimeout(`https://alfa-leetcode-api.onrender.com/${leetcodeUser}/badges`)
      .then((d) => {
        if (!active) return;
        setLcBadges(d?.badges ? d : { badges: [], badgesCount: 0 });
      })
      .catch(() => {
        if (active) setLcBadges({ badges: [], badgesCount: 0 });
      });

    fetchJsonWithTimeout(`https://api.github.com/users/${githubUser}`)
      .then((d) => {
        if (!active) return;
        if (d?.login) {
          setGithub(d);
        } else {
          setGithub({ login: githubUser, unavailable: true });
        }
      })
      .catch(() => {
        if (active) setGithub({ login: githubUser, unavailable: true });
      });

    return () => {
      active = false;
    };
  }, []);

  const renderTrendGraph = () => {
    const raw = lcContest?.contestParticipation;
    const attended = Array.isArray(raw)
      ? raw.filter((d) => d?.rating && (d.attended === undefined || d.attended))
      : [];
    const isLive = attended.length >= 2;
    const data = isLive ? attended : FALLBACK_CONTEST_POINTS;

    const ratings = data.map((d) => d.rating);
    const minR = Math.min(...ratings);
    const maxR = Math.max(...ratings);
    const range = maxR - minR || 1;
    const W = 320;
    const H = 68;
    const padY = 8;
    const usableH = H - padY * 2;

    const coords = data.map((d, i) => {
      const x = (i / Math.max(1, data.length - 1)) * W;
      const y = padY + (usableH - ((d.rating - minR) / range) * usableH);
      return { x, y };
    });

    const linePts = coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const areaPath = `M 0,${H} L ${coords
      .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
      .join(" L ")} L ${W},${H} Z`;
    const lastPt = coords[coords.length - 1];

    return (
      <div className="bg-black/25 border border-white/5 px-3.5 py-3 rounded-xl flex-1 flex flex-col justify-between">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[11px] font-semibold text-gray-300 uppercase tracking-wider flex items-center gap-1.5">
            <FaChartLine className="text-amber-400" size={11} />
            Contest Rating Trend
            <span className="text-[9px] font-normal text-gray-500 normal-case">
              ({isLive ? "Live" : "Snapshot"})
            </span>
          </span>
          <span className="text-amber-300 text-[11px] font-semibold bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
            Peak {Math.round(maxR)}
          </span>
        </div>

        <div className="w-full h-[68px]">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="lcRatingArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Subtle horizontal gridlines */}
            <line x1="0" y1={padY} x2={W} y2={padY} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
            <line x1="0" y1={H / 2} x2={W} y2={H / 2} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
            <line x1="0" y1={H - padY} x2={W} y2={H - padY} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />

            {/* Area fill */}
            <path d={areaPath} fill="url(#lcRatingArea)" />

            {/* Soft glow + crisp curve */}
            <polyline
              fill="none"
              stroke="rgba(245,158,11,0.3)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={linePts}
            />
            <polyline
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={linePts}
            />

            {/* Latest rating dot */}
            {lastPt && (
              <circle
                cx={lastPt.x}
                cy={lastPt.y}
                r="3.5"
                fill="#fbbf24"
                stroke="#0d1224"
                strokeWidth="1.5"
              />
            )}
          </svg>
        </div>

        <div className="flex justify-between text-[10px] text-gray-500 mt-1.5 font-mono">
          <span>Min {Math.round(minR)}</span>
          <span>Current {Math.round(ratings[ratings.length - 1])}</span>
        </div>
      </div>
    );
  };

  return (
    <section
      id="coding-profiles"
      className="py-10 lg:py-14 px-4 sm:px-6 relative z-10 max-w-7xl mx-auto"
    >
      {/* Clean Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#16f2b3]">
            02 / Coding Profiles
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1.5">
            Problem Solving &amp; Open Source
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="https://auth.geeksforgeeks.org/user/piyushguptaji123/practice"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-emerald-400/40 text-xs font-medium text-gray-300 hover:text-emerald-300 transition-colors no-underline"
          >
            <SiGeeksforgeeks size={13} />
            <span>GeeksforGeeks</span>
            <FiArrowUpRight size={12} />
          </a>
          <a
            href="https://www.hackerrank.com/profile/sec_L_piyush"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-green-400/40 text-xs font-medium text-gray-300 hover:text-green-300 transition-colors no-underline"
          >
            <SiHackerrank size={13} />
            <span>HackerRank</span>
            <FiArrowUpRight size={12} />
          </a>
        </div>
      </div>

      {/* Compact 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* ── LEETCODE ──────────────────────────────────────── */}
        <div className="rounded-2xl border border-white/10 bg-[#0d1224]/80 backdrop-blur-xl p-5 hover:border-amber-500/40 transition-colors duration-300 shadow-lg flex flex-col gap-4">
          {/* Header */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                <SiLeetcode className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-white">LeetCode</h3>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/25">
                    Knight &bull; Top 7.59%
                  </span>
                </div>
                <p className="text-xs text-gray-400">@{leetcodeUser}</p>
              </div>
            </div>

            <a
              href={personalData.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-200 text-xs font-medium hover:bg-amber-500/20 hover:border-amber-500/40 transition-colors no-underline"
            >
              <span>Profile</span>
              <FiArrowUpRight size={13} />
            </a>
          </div>

          {/* Compact Stats */}
          {!lcStats || !lcContest ? (
            <div className="grid grid-cols-2 gap-3">
              <Skeleton className="h-16" />
              <Skeleton className="h-16" />
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-white/[0.03] border border-white/10 rounded-xl px-3.5 py-3">
                <p className="text-[10px] uppercase tracking-wider text-gray-400">
                  Solved
                </p>
                <p className="text-2xl font-extrabold text-amber-400 mt-0.5">
                  {lcStats.totalSolved}
                </p>
              </div>

              <div className="bg-white/[0.03] border border-white/10 rounded-xl px-3.5 py-3">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 flex items-center gap-1">
                  <FaTrophy className="text-amber-400" size={10} /> Rating
                </p>
                <p className="text-2xl font-extrabold text-white mt-0.5">
                  {Math.round(lcContest.contestRating)}
                </p>
              </div>

              <div className="col-span-2 sm:col-span-1 bg-white/[0.03] border border-white/10 rounded-xl px-3.5 py-3 flex flex-col justify-center">
                <p className="text-[10px] uppercase tracking-wider text-gray-400">
                  Breakdown
                </p>
                {lcStats.easySolved !== undefined ? (
                  <p className="text-xs font-semibold text-gray-200 mt-1 space-x-2">
                    <span className="text-emerald-400">{lcStats.easySolved}E</span>
                    <span className="text-amber-400">{lcStats.mediumSolved}M</span>
                    <span className="text-rose-400">{lcStats.hardSolved}H</span>
                  </p>
                ) : (
                  <p className="text-xs font-semibold text-gray-200 mt-1">
                    DSA &amp; Contests
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Sparkline */}
          {!lcContest ? <Skeleton className="h-14" /> : renderTrendGraph()}

          {/* Compact Badges Strip */}
          {lcBadges?.badges?.length > 0 && (
            <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10">
              <span className="text-[11px] font-medium text-gray-400 flex items-center gap-1.5 shrink-0">
                <FaMedal className="text-amber-400" size={12} />
                {lcBadges.badgesCount} Badges
              </span>
              <div className="flex items-center gap-2 overflow-x-auto">
                {lcBadges.badges.slice(0, 6).map((b, i) => (
                  <img
                    key={i}
                    src={getBadgeUrl(b.icon)}
                    alt={b.displayName}
                    title={b.displayName}
                    className="w-7 h-7 object-contain hover:scale-110 transition-transform shrink-0"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── GITHUB ────────────────────────────────────────── */}
        <div className="rounded-2xl border border-white/10 bg-[#0d1224]/80 backdrop-blur-xl p-5 hover:border-violet-500/40 transition-colors duration-300 shadow-lg flex flex-col gap-4">
          {/* Header */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center shrink-0">
                <SiGithub className="w-5 h-5 text-violet-300" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">GitHub</h3>
                {github ? (
                  <p className="text-xs text-gray-400">@{github.login}</p>
                ) : (
                  <Skeleton className="h-3 w-24 mt-1" />
                )}
              </div>
            </div>

            <a
              href={personalData.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-200 text-xs font-medium hover:bg-violet-500/20 hover:border-violet-500/40 transition-colors no-underline"
            >
              <span>Profile</span>
              <FiArrowUpRight size={13} />
            </a>
          </div>

          {/* Repos + Followers */}
          {!github ? (
            <div className="grid grid-cols-2 gap-3">
              <Skeleton className="h-16" />
              <Skeleton className="h-16" />
            </div>
          ) : github.unavailable ? (
            <div className="bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-xs text-gray-400">
              Live GitHub API stats are temporarily rate-limited. View repositories directly on{" "}
              <a
                href={personalData.github}
                target="_blank"
                rel="noreferrer"
                className="text-violet-300 underline"
              >
                GitHub
              </a>
              .
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/[0.03] border border-white/10 rounded-xl px-3.5 py-3">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                  <FaCodeBranch className="text-violet-400" size={10} /> Repositories
                </p>
                <p className="text-2xl font-extrabold text-white mt-0.5">
                  {github.public_repos}
                </p>
              </div>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl px-3.5 py-3">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                  <FaStar className="text-violet-400" size={10} /> Followers
                </p>
                <p className="text-2xl font-extrabold text-white mt-0.5">
                  {github.followers}
                </p>
              </div>
            </div>
          )}

          {/* Compact GitHub Streak */}
          <div className="bg-black/25 rounded-xl border border-white/5 px-3.5 py-3 flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-1.5 mb-2">
              <FaFire className="text-orange-400" size={12} />
              <span className="text-[11px] font-semibold text-gray-300 uppercase tracking-wider">
                Contributions &amp; Streak
              </span>
            </div>
            {streakError ? (
              <p className="text-xs text-gray-400 py-2">
                View live contribution graph on{" "}
                <a
                  href={personalData.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-violet-300 underline"
                >
                  @{githubUser}
                </a>
                .
              </p>
            ) : (
              <img
                loading="lazy"
                src={`https://github-readme-streak-stats.herokuapp.com/?user=${githubUser}&theme=transparent&hide_border=true&ring=A855F7&fire=FF6B6B&currStreakLabel=A855F7&sideNums=FFFFFF&currStreakNum=FFFFFF&sideLabels=9CA3AF&dates=6B7280`}
                alt="GitHub Streak"
                onError={() => setStreakError(true)}
                className="w-full max-h-28 object-contain"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
