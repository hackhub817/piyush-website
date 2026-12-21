export const skillsData = [
  "Java",
  "Spring Boot",
  "Spring AI",
  "Kafka",
  "Redis",
  "Docker",
  "Kubernetes",
  "Jenkins",
  "Hibernate",
  "Node.js",
  "React.js",
  "PostgreSQL",
  "MongoDB",
  "MySQL",
  "Javascript",
  "Git",
];

export const skillCategories = [
  {
    id: "languages",
    num: "01",
    title: "Languages",
    subtitle: "Core typed, query & scripting languages",
    colSpan: "lg:col-span-4",
    accent: "text-[#16f2b3]",
    bar: "from-[#16f2b3]/80 via-emerald-400/40 to-transparent",
    iconBg: "bg-[#16f2b3]/10 border-[#16f2b3]/30 text-[#16f2b3]",
    skills: ["Java (8/17/21)", "SQL", "JavaScript"],
  },
  {
    id: "backend",
    num: "02",
    title: "Backend & Frameworks",
    subtitle: "High-throughput microservices, resilience & web APIs",
    colSpan: "lg:col-span-8",
    accent: "text-violet-400",
    bar: "from-violet-500/80 via-indigo-400/40 to-transparent",
    iconBg: "bg-violet-500/15 border-violet-500/30 text-violet-300",
    skills: [
      "Spring Boot",
      "Node.js",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "Microservices",
      "REST APIs",
      "Apache Kafka",
      "OpenFeign",
      "Resilience4j",
      "React.js",
    ],
  },
  {
    id: "databases",
    num: "03",
    title: "Databases & Caching",
    subtitle: "Relational, NoSQL & distributed in-memory caching",
    colSpan: "lg:col-span-5",
    accent: "text-pink-400",
    bar: "from-pink-500/80 via-fuchsia-400/40 to-transparent",
    iconBg: "bg-pink-500/15 border-pink-500/30 text-pink-300",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    id: "cloud-ai",
    num: "04",
    title: "Cloud, DevOps & AI",
    subtitle: "Containers, CI/CD pipelines, LLM/RAG workflows & security",
    colSpan: "lg:col-span-7",
    accent: "text-amber-300",
    bar: "from-amber-400/80 via-orange-400/40 to-transparent",
    iconBg: "bg-amber-400/15 border-amber-400/30 text-amber-300",
    skills: [
      "Docker",
      "Kubernetes",
      "Jenkins",
      "Spring AI",
      "OpenAI",
      "Ollama",
      "RAG",
      "JWT",
      "RBAC",
    ],
  },
];

// Legacy exports kept for compatibility
export const ProgrammingData = skillCategories[0].skills;
export const backData = skillCategories[1].skills;
export const DatabaseData = skillCategories[2].skills;
export const ExtraData = skillCategories[3].skills;
export const FrontData = ["React.js", "Next JS", "Tailwind"];
