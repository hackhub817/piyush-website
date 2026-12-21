// @flow strict
import { useState } from "react";
import { personalData } from "@/utils/data/personal-data";
import { BsGithub, BsLinkedin, BsRobot } from "react-icons/bs";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";
import { SiLeetcode, SiGeeksforgeeks, SiHackerrank } from "react-icons/si";
import { HiArrowRight } from "react-icons/hi";
import { FaBolt, FaCogs, FaDatabase, FaServer } from "react-icons/fa";

const SOCIAL_LINKS = [
  {
    label: "GitHub profile",
    href: personalData.github,
    icon: <BsGithub size={20} />,
    hoverCls: "hover:border-white/40 hover:text-white",
  },
  {
    label: "LinkedIn profile",
    href: personalData.linkedIn,
    icon: <BsLinkedin size={20} />,
    hoverCls: "hover:border-blue-400/50 hover:text-blue-400",
  },
  {
    label: "LeetCode profile",
    href: personalData.leetcode,
    icon: <SiLeetcode size={20} />,
    hoverCls: "hover:border-amber-400/50 hover:text-amber-400",
  },
  {
    label: "GeeksforGeeks profile",
    href: "https://auth.geeksforgeeks.org/user/piyushguptaji123/practice",
    icon: <SiGeeksforgeeks size={20} />,
    hoverCls: "hover:border-emerald-400/50 hover:text-emerald-400",
  },
  {
    label: "HackerRank profile",
    href: "https://www.hackerrank.com/profile/sec_L_piyush",
    icon: <SiHackerrank size={20} />,
    hoverCls: "hover:border-green-400/50 hover:text-green-400",
  },
];

const HERO_STATS = [
  { value: "2.5+ Yrs", label: "Backend Experience" },
  { value: "50% Faster", label: "Kafka Latency Cut" },
  { value: "1804", label: "LeetCode Knight" },
];

const ARCHITECTURE_LAYERS = [
  {
    icon: <FaServer className="text-violet-400" size={16} />,
    title: "Core Backend & APIs",
    stack: "Java • Spring Boot • OpenFeign • Resilience4j",
    badge: "10+ Services",
    badgeCls: "text-violet-300 bg-violet-500/15 border-violet-500/30",
  },
  {
    icon: <FaBolt className="text-pink-400" size={16} />,
    title: "Event-Driven Messaging",
    stack: "Apache Kafka • Idempotent Consumers • Node.js",
    badge: "-50% Latency",
    badgeCls: "text-pink-300 bg-pink-500/15 border-pink-500/30",
  },
  {
    icon: <FaDatabase className="text-[#16f2b3]" size={16} />,
    title: "Caching & Localization",
    stack: "Redis • Dynamic Config • Stampede Protection",
    badge: "-40% Latency",
    badgeCls: "text-[#16f2b3] bg-[#16f2b3]/10 border-[#16f2b3]/30",
  },
  {
    icon: <BsRobot className="text-amber-300" size={16} />,
    title: "AI & Cloud Infrastructure",
    stack: "Spring AI / RAG • Docker • Kubernetes • Jenkins",
    badge: "Production",
    badgeCls: "text-amber-300 bg-amber-500/15 border-amber-500/30",
  },
];

function HeroSection() {
  const [activeTab, setActiveTab] = useState("architecture");

  return (
    <section className="relative flex flex-col items-center justify-between py-8 lg:py-16 px-4 sm:px-6">
      <img
        src="/hero.svg"
        alt="Hero background"
        width={1572}
        height={795}
        className="absolute -top-[98px] -z-10 pointer-events-none select-none opacity-80"
      />

      {/* Subtle ambient glow orbs */}
      <div className="pointer-events-none absolute top-10 left-10 w-64 h-64 rounded-full bg-violet-600/15 blur-3xl -z-10" />
      <div className="pointer-events-none absolute bottom-10 right-10 w-64 h-64 rounded-full bg-pink-500/15 blur-3xl -z-10" />

      <div className="w-full grid grid-cols-1 items-center lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left Column: Intro, Value Prop, CTAs, Quick Stats */}
        <div className="lg:col-span-6 flex flex-col items-start justify-center space-y-6">
          {/* Role Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#16f2b3] animate-pulse" />
            <span className="text-xs sm:text-sm font-medium text-gray-300 tracking-wide">
              {personalData.designation} &bull; 2.5+ Years Experience
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-2xl sm:text-3xl lg:text-[2.4rem] font-extrabold leading-[1.2] tracking-tight text-white">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-pink-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
              {personalData.name}
            </span>
            .
            <br />
            I architect{" "}
            <span className="text-[#16f2b3]">scalable backends</span>{" "}
            &amp; AI systems.
          </h1>

          {/* Concise Engineering Tagline */}
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl">
            Software Engineer with 2.5+ years of experience designing fault-tolerant
            microservices, event-driven pipelines, and RAG-powered applications using{" "}
            <span className="text-white font-medium">Java, Spring Boot, Node.js</span>,{" "}
            <span className="text-white font-medium">Kafka, Redis, Docker, Kubernetes</span>, and{" "}
            <span className="text-white font-medium">Spring AI</span>.
          </p>

          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                title={item.label}
                className={`w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 ${item.hoverCls}`}
              >
                {item.icon}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 sm:px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white no-underline shadow-lg shadow-pink-500/20 transition-all duration-300 hover:shadow-violet-500/30 hover:scale-[1.02]"
              target="_blank"
              rel="noreferrer"
              href={personalData.resume}
            >
              <span>Get Resume</span>
              <MdDownload size={17} />
            </a>

            <a
              href="#contact"
              className="bg-gradient-to-r from-violet-600 to-pink-500 p-[1px] rounded-full transition-all duration-300 hover:scale-[1.02] no-underline"
            >
              <span className="px-6 sm:px-7 py-3.5 bg-[#0d1224] hover:bg-[#131a33] rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider text-white transition-colors flex items-center gap-2">
                <span>Contact Me</span>
                <RiContactsFill size={16} />
              </span>
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-gray-300 hover:text-[#16f2b3] transition-colors no-underline group"
            >
              <span>View Projects</span>
              <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Compact Impact Strip */}
          <div className="w-full max-w-lg grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-sm sm:text-base font-bold text-white">
                  {stat.value}
                </span>
                <span className="text-[11px] text-gray-400">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive System Architecture / API Inspector Card */}
        <div className="lg:col-span-6 relative group w-full">
          <div className="absolute -inset-[1px] bg-gradient-to-r from-violet-600 via-pink-500 to-fuchsia-600 rounded-2xl opacity-30 group-hover:opacity-60 transition duration-700 blur-sm" />

          <div className="relative rounded-2xl border border-white/10 bg-[#0d1224]/90 backdrop-blur-xl shadow-2xl overflow-hidden">
            {/* Top accent hairline */}
            <div className="flex flex-row">
              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600" />
              <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent" />
            </div>

            {/* Header with Interactive Tabs */}
            <div className="px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.02]">
              <div className="flex items-center gap-2">
                <FaCogs className="text-[#16f2b3]" size={15} />
                <span className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                  System Blueprint
                </span>
              </div>

              <div className="flex items-center gap-1 bg-black/40 border border-white/10 p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setActiveTab("architecture")}
                  className={`px-3 py-1 rounded-md text-[11px] font-semibold transition-all ${
                    activeTab === "architecture"
                      ? "bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Architecture
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("api")}
                  className={`px-3 py-1 rounded-md text-[11px] font-mono font-semibold transition-all ${
                    activeTab === "api"
                      ? "bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  GET /profile
                </button>
              </div>
            </div>

            {/* Panel Body */}
            {activeTab === "architecture" ? (
              <div className="p-4 sm:p-6 space-y-3">
                {ARCHITECTURE_LAYERS.map((layer) => (
                  <div
                    key={layer.title}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-violet-500/40 hover:bg-white/[0.06] transition-all duration-300"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                        {layer.icon}
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-sm font-semibold text-white truncate">
                          {layer.title}
                        </h2>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {layer.stack}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border shrink-0 ${layer.badgeCls}`}
                    >
                      {layer.badge}
                    </span>
                  </div>
                ))}

                {/* Bottom Production Scale Banner */}
                <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-400">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Currently @ <strong className="text-white">TCS (GeM)</strong>
                  </span>
                  <span className="font-mono text-[#16f2b3]">
                    2.5M+ Sellers &bull; 160K+ Buyers &bull; INR 5L+ Cr GMV
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-4 sm:p-6">
                <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 pb-3 mb-3 border-b border-white/10">
                  <span>GET /api/v1/piyush</span>
                  <span className="text-[#16f2b3] font-semibold">200 OK &bull; 14ms</span>
                </div>
                <pre className="overflow-x-auto font-mono text-xs sm:text-[13px] leading-relaxed text-gray-300">
                  <code>
{`{
  "name": "Piyush Gupta",
  "role": "Software Engineer",
  "experienceYears": 2.5,
  "currentProject": "Government e-Marketplace (GeM)",
  "coreStack": [
    "Java", "Spring Boot", "Node.js",
    "Kafka", "Redis", "Docker",
    "Kubernetes", "Spring AI / RAG"
  ],
  "highlights": {
    "kafkaLatencyReduction": "50%",
    "redisOnboardingCut": "40%",
    "leetcodeKnight": 1804
  }
}`}
                  </code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
