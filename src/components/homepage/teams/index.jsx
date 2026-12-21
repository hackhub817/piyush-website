import React from "react";
import { FaCloud, FaDatabase, FaLayerGroup } from "react-icons/fa";
import { IoSparklesOutline } from "react-icons/io5";

const TEAMS = [
  {
    name: "Tata Consultancy Services",
    href: "#experience",
    external: false,
    title: "Software Engineer — Government e-Marketplace (GeM)",
    className: "font-sans font-bold text-base sm:text-lg tracking-tight",
  },
  {
    name: "PostCompass",
    href: "https://www.postcompass.cloud/",
    external: true,
    title: "PostCompass — postcompass.cloud",
    className: "font-sans font-semibold text-base sm:text-lg tracking-tight",
  },
  {
    name: "College Aur Corporate",
    href: "https://collegeaurcorporate.com/",
    external: true,
    title: "College Aur Corporate — collegeaurcorporate.com",
    className: "font-serif italic text-lg sm:text-xl tracking-normal",
  },
  {
    name: "LoveBird",
    href: "https://love-bird.onrender.com/",
    external: true,
    title: "LoveBird — love-bird.onrender.com",
    className: "font-sans font-semibold text-base sm:text-lg tracking-wide",
  },
];

const CAPABILITIES = [
  {
    label: "AI & RAG Systems",
    icon: <IoSparklesOutline size={16} className="text-[#16f2b3] shrink-0" />,
  },
  {
    label: "Backend & Microservices",
    icon: <FaLayerGroup size={15} className="text-[#16f2b3] shrink-0" />,
  },
  {
    label: "Distributed Systems",
    icon: <FaDatabase size={14} className="text-[#16f2b3] shrink-0" />,
  },
  {
    label: "Cloud & DevOps",
    icon: <FaCloud size={15} className="text-[#16f2b3] shrink-0" />,
  },
];

function Teams() {
  return (
    <section id="teams" className="relative z-10 px-4 sm:px-6 my-4">
      <div className="max-w-7xl mx-auto border-y border-white/10 bg-white/[0.02] rounded-xl px-4 sm:px-6">
        {/* Row 1: Teams & Organizations */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 py-6">
          <div className="md:col-span-3">
            <p className="text-sm text-gray-400 font-medium">
              Teams I&apos;ve worked with
            </p>
          </div>
          <div className="md:col-span-9 flex flex-wrap items-center gap-x-8 lg:gap-x-12 gap-y-3">
            {TEAMS.map((team) => (
              <a
                key={team.name}
                href={team.href}
                target={team.external ? "_blank" : undefined}
                rel={team.external ? "noreferrer" : undefined}
                title={team.title}
                className={`text-gray-200 hover:text-[#16f2b3] transition-colors no-underline ${team.className}`}
              >
                {team.name}
              </a>
            ))}
          </div>
        </div>

        {/* Thin divider */}
        <div className="border-t border-white/10" />

        {/* Row 2: Engineering Capabilities */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 py-6">
          <div className="md:col-span-3">
            <p className="text-sm text-gray-400 font-medium">
              What I work across
            </p>
          </div>
          <div className="md:col-span-9 flex flex-wrap items-center gap-x-8 lg:gap-x-10 gap-y-3">
            {CAPABILITIES.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2.5 text-sm font-medium text-gray-300"
              >
                {item.icon}
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Teams;
