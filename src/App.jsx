import React, { Suspense } from "react";
import Navbar from "./components/navbar";
import HeroSection from "./components/homepage/hero-section";
import Teams from "./components/homepage/teams";
import AboutSection from "./components/homepage/about";
// import LeetCode from "./components/homepage/leetcode";
import AIChatbot from "./components/helper/AIChatbot";

const Experiences = React.lazy(() => import("./components/homepage/experieces"));
const Skills = React.lazy(() => import("./components/homepage/skills"));
const Projects = React.lazy(() => import("./components/homepage/projects"));
const Achievements = React.lazy(() => import("./components/homepage/achievements"));
const Education = React.lazy(() => import("./components/homepage/education"));
// const Gallery = React.lazy(() => import("./components/homepage/gallery"));
const ContactSection = React.lazy(() => import("./components/homepage/contact"));

// this is the root file

export default function App() {
  return (
    <>
      <main className="min-h-screen relative mx-auto sm:px-1 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-zinc-950 overflow-x-hidden overflow-y-clip">
        <div className="max-w-7xl w-full mx-auto">
          <Navbar />
          <HeroSection />
          <Teams />
          <AboutSection />
          {/* <LeetCode /> */}
          
          <Suspense fallback={<div className="text-center py-20 text-zinc-600">Loading section...</div>}>
            <Experiences />
            <Skills />
            <Projects />
            <Achievements />
            <Education />
            {/* <Gallery /> */}
            <ContactSection />
          </Suspense>
        </div>
      </main>
      {/* Floating AI chatbot — visible on all sections */}
      <AIChatbot />
    </>
  );
}
