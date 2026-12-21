"use client";

import React from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaServer,
  FaDatabase,
  FaBolt,
  FaNetworkWired,
} from "react-icons/fa";
import { skillsImage } from "@/utils/skill-image";

const projects = [
  {
    id: 1,
    title: "BuildyAi SaaS Platform",
    description:
      "AI-powered SaaS platform enabling users to generate full-stack web applications from natural language prompts using Spring AI and RAG. Features secure JWT authentication with fine-grained RBAC for project collaboration, and Stripe integration for comprehensive subscription lifecycle management.",
    tags: ["AI/ML", "SaaS", "Spring Boot"],
    metrics: [
      { icon: <FaBolt />, label: "AI Engine", value: "OpenAI & Ollama" },
      { icon: <FaDatabase />, label: "Data", value: "PostgreSQL" },
    ],
    githubLink: "#",
    liveDemoLink: "#",
    technologies: [
      "Java",
      "Spring Boot",
      "Spring AI",
      "Spring Security",
      "Stripe",
      "PostgreSQL",
    ],
    featured: true,
  },

  {
    id: 2,
    title: "LoveBird Event Platform",
    description:
      "Dynamic web builder for personalized event sites, powered by automated template rendering for 100+ active users.",
    tags: ["Automation", "Templating", "Scale"],
    metrics: [{ icon: <FaServer />, label: "Users", value: "100+ Reg" }],
    githubLink: "",
    liveDemoLink: "https://love-bird.onrender.com/",
    technologies: ["Node JS", "React", "MongoDB", "Express", "Tailwind"],
    featured: false,
  },
  {
    id: 3,
    title: "ReferBiz Referral Platform",
    description:
      "Role-based referral platform across Customer, Admin, and Analytics portals with REST APIs, JWT, Google OAuth 2.0, and payment API integrations.",
    tags: ["Microservices", "Real-Time", "FinTech"],
    metrics: [
      { icon: <FaBolt />, label: "Real-time Sync", value: "< 50ms" },
      { icon: <FaNetworkWired />, label: "Dashboards", value: "3 Roles" },
    ],
    githubLink: "#",
    liveDemoLink: "https://www.referbiz.in/",
    technologies: [
      "Node JS",
      "Express",
      "MongoDB",
      "Tailwind",
      "React",
      "vitejs",
    ],
    featured: false, // Takes up 2 columns
  },
  {
    id: 4,
    title: "Real-Time Multiplayer Game",
    description:
      "Competitive real-time multiplayer platform built with Socket.io, delivering low-latency state sync and live global leaderboards.",
    tags: ["Sockets", "Gaming", "Redis"],
    metrics: [{ icon: <FaBolt />, label: "Latency", value: "Real-Time" }],
    githubLink: "#",
    liveDemoLink: "https://deploy-real-time-app.onrender.com/",
    technologies: ["Node JS", "Express", "MongoDB", "Tailwind", "React"],
    featured: false,
  },
  {
    id: 5,
    title: "Kyuration (Chrome Extension)",
    description:
      "TypeScript & React browser extension for saving web content with cloud sync and lightweight background capture scripts.",
    tags: ["TypeScript", "Storage", "Extension"],
    metrics: [],
    githubLink: "#",
    liveDemoLink: "#",
    technologies: ["Tailwind", "React", "typescript", "vitejs"],
    featured: false,
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-16 md:py-24 px-4 sm:px-6 relative z-10 w-full"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex justify-center my-8 lg:py-8">
          <div className="flex items-center">
            <span className="w-12 md:w-24 h-[2px] bg-[#1a1443]"></span>
            <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl md:text-2xl rounded-md font-bold uppercase tracking-wide shadow-lg">
              Featured Architectures
            </span>
            <span className="w-12 md:w-24 h-[2px] bg-[#1a1443]"></span>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`relative group rounded-3xl overflow-hidden transition-all duration-500
                ${project.featured ? "md:col-span-2 lg:col-span-2" : "col-span-1"}
              `}
            >
              {/* Animated Glow Border */}
              <div className="absolute -inset-[1px] bg-gradient-to-r from-violet-600 via-pink-500 to-fuchsia-600 rounded-3xl opacity-30 group-hover:opacity-100 transition duration-700"></div>

              {/* Project Card Content */}
              <div className="relative h-full bg-[#0d1224]/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 flex flex-col gap-5 hover:bg-[#0d1224] transition-colors duration-500">
                {/* Header Row: Title + Links */}
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">
                      {project.title}
                    </h3>
                    {/* Architecture Tags */}
                    <div className="flex flex-wrap gap-2 mt-3">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-[10px] font-bold uppercase tracking-wider text-pink-300 bg-pink-500/10 border border-pink-500/20 px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Links */}
                  {((project.githubLink && project.githubLink !== "#") ||
                    (project.liveDemoLink && project.liveDemoLink !== "#")) ? (
                    <div className="flex gap-3 bg-white/5 border border-white/10 p-2 rounded-xl">
                      {project.githubLink && project.githubLink !== "#" && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} source code`}
                          className="text-gray-400 hover:text-white transition-colors p-1"
                          title="View Source"
                        >
                          <FaGithub size={20} />
                        </a>
                      )}
                      {project.liveDemoLink && project.liveDemoLink !== "#" && (
                        <a
                          href={project.liveDemoLink}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="text-pink-400 hover:text-pink-300 transition-colors p-1"
                          title="Live Deployment"
                        >
                          <FaExternalLinkAlt size={18} />
                        </a>
                      )}
                    </div>
                  ) : (
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 bg-white/5 border border-white/10 px-2.5 py-1.5 rounded-lg whitespace-nowrap">
                      Private Repo
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed mt-2 flex-grow">
                  {project.description}
                </p>

                {/* Impact Metrics (Backend Focus) */}
                {project.metrics && project.metrics.length > 0 && (
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    {project.metrics.map((m, i) => (
                      <div
                        key={i}
                        className="bg-black/40 border border-white/5 rounded-lg p-3 flex items-center gap-3"
                      >
                        <span className="text-violet-400 text-lg">
                          {m.icon}
                        </span>
                        <div className="flex flex-col">
                          <span className="text-white font-bold">
                            {m.value}
                          </span>
                          <span className="text-gray-500 text-[10px] uppercase tracking-wider">
                            {m.label}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tech Stack Banner */}
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="h-[1px] w-8 bg-violet-500/50"></span>
                    <span className="text-xs uppercase tracking-widest text-violet-400 font-bold">
                      Tech Stack
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 items-center">
                    {project.technologies.map((tech, i) => {
                      const iconSrc = skillsImage(tech);
                      return (
                        <div
                          key={i}
                          className="group/tech relative flex items-center justify-center h-8 w-8 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                        >
                          {iconSrc ? (
                            <img
                              loading="lazy"
                              src={iconSrc}
                              alt={tech}
                              className="w-5 h-5 object-contain"
                            />
                          ) : (
                            <span className="text-[10px] font-bold text-gray-300">
                              {tech.slice(0, 2).toUpperCase()}
                            </span>
                          )}
                          {/* Tooltip */}
                          <span className="absolute -top-8 bg-black border border-white/10 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover/tech:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                            {tech}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
