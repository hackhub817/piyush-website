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
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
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
    skills: ["Java (8/17/21)", "SQL", "JavaScript", "TypeScript"],
  },
  {
    id: "backend",
    num: "02",
    title: "Backend & Frameworks",
    subtitle: "High-throughput microservices, resilience & web APIs",
    colSpan: "lg:col-span-8",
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
    ],
  },
  {
    id: "frontend",
    num: "03",
    title: "Frontend & UI",
    subtitle: "Modern component architecture, SSR & utility-first styling",
    colSpan: "lg:col-span-6",
    skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "databases",
    num: "04",
    title: "Databases & Caching",
    subtitle: "Relational, NoSQL & distributed in-memory caching",
    colSpan: "lg:col-span-6",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    id: "cloud-ai",
    num: "05",
    title: "Cloud, DevOps & AI",
    subtitle: "Containers, CI/CD pipelines, LLM/RAG workflows & security",
    colSpan: "lg:col-span-12",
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
export const FrontData = skillCategories[2].skills;
export const DatabaseData = skillCategories[3].skills;
export const ExtraData = skillCategories[4].skills;
