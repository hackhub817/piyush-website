"use client";

import React, { useState } from "react";
import { FaCheckCircle, FaGithub } from "react-icons/fa";
import { FiArrowRight, FiArrowUpRight, FiLock, FiMaximize2, FiX } from "react-icons/fi";
import { skillsImage } from "@/utils/skill-image";

const FEATURED_PROJECTS = [
  {
    id: "postcompass",
    num: "01",
    eyebrow: "Open Source • 2026 • Creator & Maintainer",
    title: "PostCompass",
    subtitle: "Free, Open-Source Desktop App for PostgreSQL",
    image: "/projects/postcompass.jpg",
    imageAlt: "PostCompass PostgreSQL desktop client UI showing table grid, SQL editor, and EXPLAIN ANALYZE tree",
    description:
      "Free, open-source 3.6 MB native PostgreSQL client where the interface is the product. Built because free Postgres clients felt dated and cluttered while polished ones were paid or heavy before your first query.",
    details: [
      "Runs official PostgreSQL 14–18 locally on 127.0.0.1 in one click (no Docker required) and connects seamlessly to any cloud Postgres instance.",
      "Edit tables like a spreadsheet, write schema-aware SQL, press Ctrl+K to jump anywhere, and inspect EXPLAIN ANALYZE as an execution tree with the slowest step flagged.",
      "Safe by default: EXPLAIN ANALYZE always rolls back, risky queries warn first, credentials stay in the OS keychain, and zero telemetry is collected.",
    ],
    metrics: [
      { value: "130+", label: "Downloads (3 wks)" },
      { value: "3.6 MB", label: "Windows Installer" },
      { value: "$0", label: "MIT Open Source" },
    ],
    pipeline: ["Native App", "Official PG Binaries", "127.0.0.1", "Editor · SQL · EXPLAIN"],
    technologies: ["PostgreSQL", "SQL", "Native Desktop", "EXPLAIN Tree", "OS Keychain"],
    liveUrl: "https://www.postcompass.cloud/",
    liveLabel: "Download / Site",
    githubUrl: "",
    accentBar: "from-sky-400 via-[#16f2b3] to-violet-500",
    eyebrowCls: "text-[#16f2b3]",
    reverse: false,
  },
  {
    id: "buildyai",
    num: "02",
    eyebrow: "Flagship Architecture • Spring Boot & AI",
    title: "BuildyAi SaaS Platform",
    subtitle: "AI Full-Stack Application Generator with RAG & Billing",
    image: "/projects/buildyai.jpg",
    imageAlt: "BuildyAi AI SaaS dashboard showing prompt input, generated architecture, and Stripe billing status",
    description:
      "AI-powered SaaS platform enabling teams and developers to generate full-stack web applications from natural language prompts using Spring AI and RAG pipelines.",
    details: [
      "Supports dual LLM inference via OpenAI and local Ollama models, orchestrating structured prompt-to-code generation across backend and frontend layers.",
      "Secured with Spring Security, stateless JWT authentication, and fine-grained Role-Based Access Control (RBAC) for multi-tenant project collaboration.",
      "Integrated Stripe subscription lifecycle management (plans, webhooks, upgrades) backed by PostgreSQL persistence.",
    ],
    metrics: [
      { value: "OpenAI & Ollama", label: "AI Inference" },
      { value: "JWT + RBAC", label: "Access Control" },
      { value: "PostgreSQL", label: "Data & Stripe" },
    ],
    pipeline: ["Prompt", "Spring AI / RAG", "JWT + RBAC", "Stripe + Postgres"],
    technologies: ["Java", "Spring Boot", "Spring AI", "Spring Security", "Stripe", "PostgreSQL"],
    liveUrl: "",
    githubUrl: "",
    accentBar: "from-[#16f2b3] via-violet-500 to-pink-500",
    eyebrowCls: "text-pink-300",
    reverse: true,
  },
];

const OTHER_PROJECTS = [
  {
    id: "collegeaurcorporate",
    num: "03",
    category: "EdTech • Web Platform",
    title: "College Aur Corporate",
    image: "/projects/collegeaurcorporate.jpg",
    imageAlt: "College Aur Corporate career guidance and placement roadmap platform preview",
    description:
      "Career guidance and placement-preparation platform built to help students and fresh graduates bridge the gap from campus to corporate tech roles.",
    details: [
      "Structured off-campus placement roadmaps, DSA/CS prep tracks, and MNC interview guidance.",
      "Clean, responsive web experience built for fast navigation across hiring resources.",
    ],
    highlight: "Live Production Platform",
    technologies: ["Full-Stack Web", "REST APIs", "Responsive UI"],
    liveUrl: "https://collegeaurcorporate.com/",
    liveLabel: "Visit Site",
    accentBar: "from-violet-500/80 via-indigo-400/50 to-transparent",
  },
  {
    id: "lovebird",
    num: "04",
    category: "Automation • Full-Stack",
    title: "LoveBird Event Platform",
    image: "/projects/11.png",
    imageAlt: "LoveBird personalized event website builder interface",
    description:
      "Dynamic web builder for personalized event sites, automating custom page creation with template injection and shareable hosted links.",
    details: [
      "Turns user inputs and media into live, customized event pages without manual coding.",
      "Built with Express API validation and MongoDB persistence supporting 100+ registered users.",
    ],
    highlight: "100+ Registered Users",
    technologies: ["Node JS", "Express", "React", "MongoDB", "Tailwind"],
    liveUrl: "https://love-bird.onrender.com/",
    liveLabel: "Open App",
    accentBar: "from-[#16f2b3]/80 via-emerald-400/50 to-transparent",
  },
  {
    id: "kyuration",
    num: "05",
    category: "Browser Extension • MV3",
    title: "Kyuration",
    image: "/projects/14.jpg",
    imageAlt: "Kyurations Chrome extension popup for saving lists, summaries, and tags",
    description:
      "TypeScript and React Chrome extension for curating web pages, editing summaries, and tagging resources with cloud-synced lists.",
    details: [
      "Built lightweight Manifest V3 background scripts for fast cross-origin media and content capture.",
      "Streamlined popup UI with instant list selection, summary editing, and tag organization.",
    ],
    highlight: "Chrome MV3 Extension",
    technologies: ["React", "typescript", "Tailwind", "vitejs"],
    liveUrl: "",
    accentBar: "from-amber-400/80 via-orange-400/50 to-transparent",
  },
];

function TechList({ technologies }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {technologies.map((tech) => {
        const iconSrc = skillsImage(tech);
        return (
          <span
            key={tech}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] font-medium text-gray-200"
          >
            {iconSrc ? (
              <img
                loading="lazy"
                src={iconSrc}
                alt=""
                className="w-3.5 h-3.5 object-contain shrink-0"
              />
            ) : (
              <span className="w-1.5 h-1.5 rounded-full bg-[#16f2b3]/80 shrink-0" />
            )}
            <span>{tech}</span>
          </span>
        );
      })}
    </div>
  );
}

function ProjectAction({ liveUrl, liveLabel, githubUrl, title }) {
  if (!liveUrl && !githubUrl) {
    return (
      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-gray-400 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-lg shrink-0">
        <FiLock size={11} />
        Private
      </span>
    );
  }

  return (
    <div className="flex items-center gap-2 shrink-0">
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${title} GitHub`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-gray-200 hover:text-white text-xs font-medium transition-colors no-underline"
        >
          <FaGithub size={13} />
          <span>Code</span>
        </a>
      )}
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${title} website`}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#16f2b3]/10 border border-[#16f2b3]/30 text-[#16f2b3] hover:bg-[#16f2b3]/20 text-xs font-semibold transition-colors no-underline"
        >
          <span>{liveLabel || "Live"}</span>
          <FiArrowUpRight size={13} />
        </a>
      )}
    </div>
  );
}

const Projects = () => {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section
      id="projects"
      className="py-12 lg:py-16 px-4 sm:px-6 relative z-10 max-w-7xl mx-auto"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#16f2b3]">
            04 / Featured Architectures
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1.5">
            Selected products &amp; engineering builds
          </h2>
        </div>

        <span className="self-start sm:self-auto text-xs font-mono text-gray-400 bg-[#0d1224]/80 border border-white/10 px-3 py-1.5 rounded-full">
          2 Flagship &bull; 3 Shipped
        </span>
      </div>

      {/* Flagship Alternating Showcase Cards with Photos + Deep Breakdown */}
      <div className="space-y-6 mb-6">
        {FEATURED_PROJECTS.map((project) => (
          <div key={project.id} className="relative group">
            <div
              className={`absolute -inset-[1px] rounded-2xl bg-gradient-to-r ${project.accentBar} opacity-20 group-hover:opacity-45 blur-sm transition duration-500 pointer-events-none`}
            />

            <div className="relative rounded-2xl border border-white/10 bg-[#0d1224]/90 backdrop-blur-xl overflow-hidden shadow-2xl">
              <div className={`h-[2px] w-full bg-gradient-to-r ${project.accentBar}`} />

              <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                {/* Photo Preview Column */}
                <div
                  className={`lg:col-span-6 ${
                    project.reverse ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: project.image,
                        alt: project.imageAlt,
                        title: project.title,
                      })
                    }
                    className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/10 bg-black/40 group/img block text-left focus:outline-none focus:ring-2 focus:ring-[#16f2b3]"
                    aria-label={`Preview ${project.title} screenshot`}
                  >
                    <img
                      loading="lazy"
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover object-top group-hover/img:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d1224]/70 via-transparent to-transparent opacity-60 group-hover/img:opacity-80 transition-opacity" />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0d1224]/85 backdrop-blur-md border border-white/15 text-[11px] font-medium text-gray-200 opacity-0 group-hover/img:opacity-100 transition-opacity">
                      <FiMaximize2 size={11} className="text-[#16f2b3]" />
                      Expand
                    </span>
                  </button>

                  {/* Pipeline Strip Under Image */}
                  <div className="mt-3 rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-mono text-gray-300">
                    {project.pipeline.map((step, i) => (
                      <React.Fragment key={step}>
                        <span className="text-gray-200">{step}</span>
                        {i < project.pipeline.length - 1 && (
                          <FiArrowRight
                            size={11}
                            className="text-[#16f2b3] shrink-0"
                          />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Detailed Description Column */}
                <div
                  className={`lg:col-span-6 flex flex-col gap-4 ${
                    project.reverse ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span
                        className={`text-[11px] font-mono uppercase tracking-wider font-semibold ${project.eyebrowCls}`}
                      >
                        {project.num} / {project.eyebrow}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-gray-400 mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>

                    <ProjectAction
                      liveUrl={project.liveUrl}
                      liveLabel={project.liveLabel}
                      githubUrl={project.githubUrl}
                      title={project.title}
                    />
                  </div>

                  <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Detailed Engineering Highlights */}
                  <ul className="space-y-2">
                    {project.details.map((point, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-gray-300 leading-relaxed flex items-start gap-2.5"
                      >
                        <FaCheckCircle
                          size={11}
                          className="text-[#16f2b3] shrink-0 mt-1"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl bg-white/[0.03] border border-white/10 px-3 py-2"
                      >
                        <p className="text-sm font-extrabold text-white truncate">
                          {m.value}
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-gray-400 mt-0.5 truncate">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-white/10">
                    <TechList technologies={project.technologies} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Row: 3 Visual Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {OTHER_PROJECTS.map((project) => (
          <div
            key={project.id}
            className="relative group rounded-2xl border border-white/10 bg-[#0d1224]/85 backdrop-blur-xl overflow-hidden shadow-xl hover:border-white/20 transition-all duration-300 flex flex-col"
          >
            <div className={`h-[2px] w-full bg-gradient-to-r ${project.accentBar}`} />

            {/* Card Top Photo */}
            <button
              type="button"
              onClick={() =>
                setLightbox({
                  src: project.image,
                  alt: project.imageAlt,
                  title: project.title,
                })
              }
              className="relative w-full aspect-video overflow-hidden border-b border-white/10 bg-black/40 group/img block text-left"
              aria-label={`Preview ${project.title} screenshot`}
            >
              <img
                loading="lazy"
                src={project.image}
                alt={project.imageAlt}
                className="w-full h-full object-cover object-top group-hover/img:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1224]/80 via-transparent to-transparent" />
              <span className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#0d1224]/85 backdrop-blur-md border border-white/15 text-gray-200">
                <span className="text-pink-400 font-bold mr-1">
                  {project.num}
                </span>
                &bull; {project.category}
              </span>
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#0d1224]/85 border border-white/15 text-[10px] text-gray-200 opacity-0 group-hover/img:opacity-100 transition-opacity">
                <FiMaximize2 size={10} className="text-[#16f2b3]" />
                Zoom
              </span>
            </button>

            <div className="p-5 flex flex-col justify-between gap-4 flex-1">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#16f2b3] transition-colors">
                    {project.title}
                  </h3>
                  <ProjectAction
                    liveUrl={project.liveUrl}
                    liveLabel={project.liveLabel}
                    title={project.title}
                  />
                </div>

                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                  {project.description}
                </p>

                <ul className="space-y-1.5">
                  {project.details.map((d, i) => (
                    <li
                      key={i}
                      className="text-xs text-gray-400 leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-[#16f2b3] mt-0.5">&#9657;</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-3 border-t border-white/10">
                <div className="text-[11px] font-mono text-[#16f2b3]">
                  {project.highlight}
                </div>
                <TechList technologies={project.technologies} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal for Full-Resolution Screenshot Inspection */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.title} screenshot preview`}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full rounded-2xl border border-white/15 bg-[#0d1224] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <span className="text-sm font-semibold text-white">
                {lightbox.title}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close preview"
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <FiX size={18} />
              </button>
            </div>
            <div className="max-h-[80vh] overflow-auto bg-black/40 flex items-center justify-center">
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
