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
    icon: <BsGithub size={19} />,
  },
  {
    label: "LinkedIn profile",
    href: personalData.linkedIn,
    icon: <BsLinkedin size={19} />,
  },
  {
    label: "LeetCode profile",
    href: personalData.leetcode,
    icon: <SiLeetcode size={19} />,
  },
  {
    label: "GeeksforGeeks profile",
    href: "https://auth.geeksforgeeks.org/user/piyushguptaji123/practice",
    icon: <SiGeeksforgeeks size={19} />,
  },
  {
    label: "HackerRank profile",
    href: "https://www.hackerrank.com/profile/sec_L_piyush",
    icon: <SiHackerrank size={19} />,
  },
];

const HERO_STATS = [
  { value: "2.5+ Yrs", label: "Backend Experience" },
  { value: "50% Faster", label: "Kafka Latency Cut" },
  { value: "1804", label: "LeetCode Knight" },
];

const ARCHITECTURE_LAYERS = [
  {
    icon: <FaServer className="text-emerald-700" size={15} />,
    title: "Core Backend & APIs",
    stack: "Java • Spring Boot • OpenFeign • Resilience4j",
    badge: "10+ Services",
  },
  {
    icon: <FaBolt className="text-emerald-700" size={15} />,
    title: "Event-Driven Messaging",
    stack: "Apache Kafka • Idempotent Consumers • Node.js",
    badge: "-50% Latency",
  },
  {
    icon: <FaDatabase className="text-emerald-700" size={15} />,
    title: "Caching & Localization",
    stack: "Redis • Dynamic Config • Stampede Protection",
    badge: "-40% Latency",
  },
  {
    icon: <BsRobot className="text-emerald-700" size={15} />,
    title: "AI & Cloud Infrastructure",
    stack: "Spring AI / RAG • Docker • Kubernetes • Jenkins",
    badge: "Production",
  },
];

function HeroSection() {
  const [activeTab, setActiveTab] = useState("architecture");

  return (
    <section className="relative flex flex-col items-center justify-between py-6 sm:py-8 lg:py-16 px-4 sm:px-6">
      <div className="w-full grid grid-cols-1 items-center lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Intro, Value Prop, CTAs, Quick Stats */}
        <div className="lg:col-span-6 min-w-0 flex flex-col items-start justify-center space-y-5 sm:space-y-6">
          {/* Role Status Pill */}
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white border border-zinc-200 shadow-sm max-w-full">
            <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse shrink-0" />
            <span className="text-[11px] sm:text-sm font-medium text-zinc-700 tracking-wide truncate">
              {personalData.designation} &bull; 2.5+ Years Experience
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-[1.7rem] min-[400px]:text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.15] tracking-tight text-zinc-950">
            Hi, I&apos;m{" "}
            <span className="text-emerald-700">{personalData.name}</span>.
            <br />
            I architect{" "}
            <span className="text-emerald-700">scalable backends</span>{" "}
            &amp; AI systems.
          </h1>

          {/* Concise Engineering Tagline */}
          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed max-w-xl">
            Software Engineer with 2.5+ years of experience designing fault-tolerant
            microservices, event-driven pipelines, and RAG-powered applications using{" "}
            <span className="text-zinc-950 font-semibold">Java, Spring Boot, Node.js</span>,{" "}
            <span className="text-zinc-950 font-semibold">Kafka, Redis, Docker, Kubernetes</span>, and{" "}
            <span className="text-zinc-950 font-semibold">Spring AI</span>.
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
                className="w-11 h-11 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-zinc-700 hover:text-emerald-700 hover:border-emerald-300 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                {item.icon}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-3.5 pt-2 w-full">
            <a
              className="flex items-center justify-center gap-2 rounded-full bg-emerald-700 hover:bg-emerald-800 px-5 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white no-underline shadow-md shadow-emerald-700/15 transition-all duration-200 hover:scale-[1.02]"
              target="_blank"
              rel="noreferrer"
              href={personalData.resume}
            >
              <span>Get Resume</span>
              <MdDownload size={17} />
            </a>

            <a
              href="#contact"
              className="px-5 sm:px-7 py-3 sm:py-3.5 bg-white hover:bg-emerald-50 border border-zinc-300 hover:border-emerald-400 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider text-zinc-800 transition-all flex items-center justify-center gap-2 no-underline shadow-sm"
            >
              <span>Contact Me</span>
              <RiContactsFill size={16} className="text-emerald-700" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 px-2 sm:px-3 py-2 text-xs sm:text-sm font-medium text-zinc-700 hover:text-emerald-700 transition-colors no-underline group"
            >
              <span>View Projects</span>
              <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Compact Impact Strip */}
          <div className="w-full max-w-lg grid grid-cols-3 gap-2 sm:gap-3 pt-4 border-t border-zinc-200">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col min-w-0">
                <span className="font-display text-xs min-[380px]:text-sm sm:text-base font-bold text-zinc-950 truncate">
                  {stat.value}
                </span>
                <span className="text-[10px] sm:text-[11px] text-zinc-600 leading-tight">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive System Architecture / API Inspector Card */}
        <div className="lg:col-span-6 min-w-0 relative group w-full">
          <div className="relative rounded-2xl border border-zinc-200 bg-white shadow-xl overflow-hidden">
            {/* Top accent hairline */}
            <div className="h-[2px] w-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-transparent" />

            {/* Header with Interactive Tabs */}
            <div className="px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-2.5 border-b border-zinc-200 bg-zinc-50/80">
              <div className="flex items-center gap-2">
                <FaCogs className="text-emerald-700 shrink-0" size={15} />
                <span className="text-xs sm:text-sm font-semibold text-zinc-950 tracking-wide">
                  System Blueprint
                </span>
              </div>

              <div className="flex items-center gap-1 bg-zinc-100 border border-zinc-200 p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setActiveTab("architecture")}
                  className={`px-2.5 sm:px-3 py-1 rounded-md text-[11px] font-semibold transition-all ${
                    activeTab === "architecture"
                      ? "bg-emerald-700 text-white shadow-sm"
                      : "text-zinc-600 hover:text-zinc-950"
                  }`}
                >
                  Architecture
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("api")}
                  className={`px-2.5 sm:px-3 py-1 rounded-md text-[11px] font-mono font-semibold transition-all ${
                    activeTab === "api"
                      ? "bg-emerald-700 text-white shadow-sm"
                      : "text-zinc-600 hover:text-zinc-950"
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
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 hover:border-emerald-300 transition-all duration-200"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                        {layer.icon}
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-sm font-semibold text-zinc-950">
                          {layer.title}
                        </h2>
                        <p className="text-xs text-zinc-600 mt-0.5 leading-snug">
                          {layer.stack}
                        </p>
                      </div>
                    </div>
                    <span className="self-start sm:self-auto ml-12 sm:ml-0 text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                      {layer.badge}
                    </span>
                  </div>
                ))}

                {/* Bottom Production Scale Banner */}
                <div className="mt-4 pt-3.5 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-600">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-600" />
                    Currently @ <strong className="text-zinc-950">TCS (GeM)</strong>
                  </span>
                  <span className="font-mono text-emerald-700 font-medium">
                    2.5M+ Sellers &bull; 160K+ Buyers &bull; INR 5L+ Cr GMV
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-4 sm:p-6">
                <div className="rounded-xl bg-zinc-950 p-4 sm:p-5 text-zinc-100">
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 pb-3 mb-3 border-b border-zinc-800">
                    <span>GET /api/v1/piyush</span>
                    <span className="text-emerald-400 font-semibold">200 OK &bull; 14ms</span>
                  </div>
                  <pre className="overflow-x-auto font-mono text-xs sm:text-[13px] leading-relaxed text-zinc-200">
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
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
