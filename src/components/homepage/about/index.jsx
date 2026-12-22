// @flow strict

import { useEffect, useState } from "react";
import { personalData } from "@/utils/data/personal-data";
import piyushPhoto from "@/assets/image/piyush-portrait.jpg";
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
      className="relative py-12 sm:py-16 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto"
    >
      {/* Top Eyebrow + Headline Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end mb-8 lg:mb-10">
        <div className="lg:col-span-4 min-w-0 flex flex-col justify-between gap-4">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-700 font-semibold">
            01 / About
          </span>

          {/* Editorial callout + curved arrow */}
          <div className="hidden lg:flex items-center gap-2 pl-2 text-emerald-700">
            <span className="font-display italic text-sm tracking-tight font-medium">
              currently engineering @ TCS (GeM)
            </span>
            <svg
              width="48"
              height="34"
              viewBox="0 0 48 34"
              fill="none"
              className="text-emerald-600 translate-y-2"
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

        <div className="lg:col-span-8 min-w-0">
          <h2 className="text-xl sm:text-3xl lg:text-[2.2rem] font-extrabold leading-[1.2] tracking-tight text-zinc-950">
            I sit where{" "}
            <span className="text-emerald-700">architecture</span>{" "}
            meets scale, and build systems that hold up in production.
          </h2>
        </div>
      </div>

      {/* Main Two-Column Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
        {/* Left Column: Profile Card */}
        <div className="lg:col-span-4 min-w-0 h-full flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 shadow-md">
          <div>
            {/* Portrait with Location/Time Badge */}
            <div className="relative rounded-xl overflow-hidden border border-zinc-200 aspect-[4/3.6] bg-zinc-100">
              <img
                src={piyushPhoto}
                alt={personalData.name}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-zinc-200 text-[11px] font-medium text-zinc-800 shadow-sm">
                <FiMapPin size={11} className="text-emerald-700" />
                <span>Noida</span>
                {istTime && (
                  <>
                    <span className="text-zinc-400">&bull;</span>
                    <span>{istTime} IST</span>
                  </>
                )}
              </div>
            </div>

            {/* Identity & Education */}
            <div className="mt-4">
              <h3 className="text-lg font-bold text-zinc-950">
                {personalData.name}
              </h3>
              <p className="text-sm font-semibold text-emerald-700">
                {personalData.designation}
              </p>
              <div className="mt-3 pt-3 border-t border-zinc-200 text-xs text-zinc-600 space-y-0.5">
                <p className="text-zinc-950 font-medium">
                  B.Tech, KIET Group of Institutions
                </p>
                <p>Ghaziabad &bull; 2020 – 2024</p>
              </div>
            </div>
          </div>

          {/* 2x2 Quick Links Grid */}
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5 mt-4">
            {PROFILE_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="min-w-0 flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 hover:border-emerald-300 hover:bg-emerald-50/50 text-xs font-medium text-zinc-800 transition-all no-underline group"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className="text-zinc-700 group-hover:text-emerald-700 transition-colors shrink-0">
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge ? (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                    {item.badge}
                  </span>
                ) : (
                  <FiArrowUpRight
                    size={13}
                    className="text-zinc-500 group-hover:text-emerald-700 transition-colors shrink-0"
                  />
                )}
              </a>
            ))}
          </div>
        </div>

        {/* Right Column: Narrative, 3 Pillars, Metrics, Now Strip */}
        <div className="lg:col-span-8 min-w-0 h-full flex flex-col justify-between gap-6">
          {/* Narrative Bio */}
          <p className="text-zinc-700 text-sm sm:text-base leading-relaxed">
            Software Engineer with 2.5+ years of experience building scalable
            backend systems and microservices using Java, Spring Boot, and
            Node.js. Skilled in Kafka, Redis, Docker, Kubernetes, and Spring
            AI/RAG, with expertise in high-performance and AI-powered
            applications.
          </p>

          {/* 3-Column Numbered Pillars Card */}
          <div className="rounded-2xl border border-zinc-200 bg-white grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-200 shadow-sm">
            {PILLARS.map((pillar) => (
              <div key={pillar.num} className="p-5 sm:p-6 flex flex-col gap-2.5">
                <span className="text-xs font-mono font-bold text-emerald-700">
                  {pillar.num}
                </span>
                <h3 className="text-base font-bold text-zinc-950">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* 4-Column Impact Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-2">
            {METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
                  {metric.value}
                </span>
                <span className="text-xs text-zinc-600 mt-1">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          {/* Bottom "Now" Status Strip */}
          <div className="pt-4 border-t border-zinc-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-600">
            <span className="font-semibold text-zinc-950">Now</span>
            <span>
              Shipping at{" "}
              <a
                href="#experience"
                className="text-zinc-800 hover:text-emerald-700 underline underline-offset-4 decoration-zinc-300 transition-colors"
              >
                TCS (GeM)
              </a>
            </span>
            <span className="text-zinc-300">/</span>
            <span>
              Collaborating with{" "}
              <a
                href="https://www.postcompass.cloud/"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-800 hover:text-emerald-700 underline underline-offset-4 decoration-zinc-300 transition-colors"
              >
                PostCompass ↗
              </a>
            </span>
            <span className="text-zinc-300">/</span>
            <span>
              Focus:{" "}
              <span className="text-zinc-900 font-medium">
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
