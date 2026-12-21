// @flow strict

import { useEffect, useState } from "react";
import { personalData } from "@/utils/data/personal-data";
import piyushPhoto from "@/assets/image/Piyush.JPG";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { SiLeetcode } from "react-icons/si";
import { HiOutlineDocumentText } from "react-icons/hi";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";

const PILLARS = [
  {
    num: "01",
    title: "Backend & Microservices",
    description:
      "Fault-tolerant Java, Spring Boot, and Node.js services with OpenFeign, Resilience4j circuit breakers, JUnit 5, and Jenkins CI/CD.",
  },
  {
    num: "02",
    title: "Event & Cache Systems",
    description:
      "Kafka event pipelines with idempotency checks (-50% latency) and Redis dynamic caching with stampede protection (-40%).",
  },
  {
    num: "03",
    title: "AI / RAG & Cloud Infra",
    description:
      "RAG-powered applications with Spring AI, containerized with Docker and Kubernetes to stay fast and reliable under real traffic.",
  },
];

const METRICS = [
  { value: "2.5+", label: "Years shipping" },
  { value: "2.5M+", label: "GeM sellers scaled" },
  { value: "50%", label: "API latency cut" },
  { value: "767+", label: "LeetCode (1804)" },
];

const PROFILE_LINKS = [
  {
    label: "GitHub",
    href: personalData.github,
    icon: <BsGithub size={15} />,
  },
  {
    label: "LinkedIn",
    href: personalData.linkedIn,
    icon: <BsLinkedin size={15} />,
  },
  {
    label: "LeetCode",
    href: personalData.leetcode,
    icon: <SiLeetcode size={15} />,
    badge: "Knight",
  },
  {
    label: "Resume",
    href: personalData.resume,
    icon: <HiOutlineDocumentText size={16} />,
    badge: "PDF",
  },
];

function AboutSection() {
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      setIstTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="about"
      className="relative py-16 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto"
    >
      {/* Top Eyebrow + Headline Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
        <div className="lg:col-span-4 flex flex-col justify-between gap-4">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#16f2b3]">
            01 / About
          </span>

          {/* Handwritten-style callout + curved arrow */}
          <div className="hidden lg:flex items-center gap-2 pl-2 text-pink-300/90">
            <span className="font-serif italic text-sm tracking-wide">
              currently engineering @ TCS (GeM)
            </span>
            <svg
              width="48"
              height="34"
              viewBox="0 0 48 34"
              fill="none"
              className="text-pink-400/80 translate-y-2"
              aria-hidden="true"
            >
              <path
                d="M4 6C20 2 34 10 38 28"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M32 23L38 29L43 22"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className="lg:col-span-8">
          <h2 className="text-xl sm:text-3xl lg:text-[2.2rem] font-extrabold leading-[1.22] tracking-tight text-white">
            I sit where{" "}
            <span className="bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">
              architecture
            </span>{" "}
            meets scale, and build systems that hold up in production.
          </h2>
        </div>
      </div>

      {/* Main Two-Column Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left Column: Profile Card */}
        <div className="lg:col-span-4 h-full flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d1224]/85 backdrop-blur-xl p-4 sm:p-5 shadow-2xl">
          <div>
            {/* Portrait with Location/Time Badge */}
            <div className="relative rounded-xl overflow-hidden border border-white/10 aspect-[4/3.6] bg-[#141c36]">
            <img
              src={piyushPhoto}
              alt={personalData.name}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0d1224]/80 backdrop-blur-md border border-white/15 text-[11px] font-medium text-gray-200 shadow-lg">
              <FiMapPin size={11} className="text-[#16f2b3]" />
              <span>Noida</span>
              {istTime && (
                <>
                  <span className="text-gray-500">&bull;</span>
                  <span>{istTime} IST</span>
                </>
              )}
            </div>
          </div>

            {/* Identity & Education */}
            <div className="mt-4">
              <h3 className="text-lg font-bold text-white">{personalData.name}</h3>
              <p className="text-sm font-medium text-[#16f2b3]">
                {personalData.designation}
              </p>
              <div className="mt-3 pt-3 border-t border-white/10 text-xs text-gray-400 space-y-0.5">
                <p className="text-gray-300 font-medium">
                  B.Tech, KIET Group of Institutions
                </p>
                <p>Ghaziabad &bull; 2020 – 2024</p>
              </div>
            </div>
          </div>

          {/* 2x2 Quick Links Grid */}
          <div className="grid grid-cols-2 gap-2.5 mt-4">
            {PROFILE_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-violet-500/40 hover:bg-white/[0.08] text-xs font-medium text-gray-200 transition-all no-underline group"
              >
                <span className="flex items-center gap-2">
                  <span className="text-gray-300 group-hover:text-[#16f2b3] transition-colors">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </span>
                {item.badge ? (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-pink-500/15 text-pink-300 border border-pink-500/25">
                    {item.badge}
                  </span>
                ) : (
                  <FiArrowUpRight
                    size={13}
                    className="text-gray-500 group-hover:text-white transition-colors"
                  />
                )}
              </a>
            ))}
          </div>
        </div>

        {/* Right Column: Narrative, 3 Pillars, Metrics, Now Strip */}
        <div className="lg:col-span-8 h-full flex flex-col justify-between gap-6">
          {/* Narrative Bio */}
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Software Engineer with 2.5+ years of experience building scalable
            backend systems and microservices using Java, Spring Boot, and
            Node.js. Skilled in Kafka, Redis, Docker, Kubernetes, and Spring
            AI/RAG, with expertise in high-performance and AI-powered
            applications.
          </p>

          {/* 3-Column Numbered Pillars Card */}
          <div className="rounded-2xl border border-white/10 bg-[#0d1224]/75 backdrop-blur-xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 shadow-xl">
            {PILLARS.map((pillar) => (
              <div key={pillar.num} className="p-5 sm:p-6 flex flex-col gap-2.5">
                <span className="text-xs font-mono font-bold text-pink-400">
                  {pillar.num}
                </span>
                <h3 className="text-base font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* 4-Column Impact Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-2">
            {METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  {metric.value}
                </span>
                <span className="text-xs text-gray-400 mt-1">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          {/* Bottom "Now" Status Strip */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-400">
            <span className="font-semibold text-white">Now</span>
            <span>
              Shipping at{" "}
              <a
                href="#experience"
                className="text-gray-200 hover:text-[#16f2b3] underline underline-offset-4 decoration-white/20 transition-colors"
              >
                TCS (GeM)
              </a>
            </span>
            <span className="text-gray-600">/</span>
            <span>
              Collaborating with{" "}
              <a
                href="https://www.postcompass.cloud/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-200 hover:text-[#16f2b3] underline underline-offset-4 decoration-white/20 transition-colors"
              >
                PostCompass ↗
              </a>
            </span>
            <span className="text-gray-600">/</span>
            <span>
              Focus:{" "}
              <span className="text-gray-200">
                Spring AI / RAG &amp; Distributed Systems
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
