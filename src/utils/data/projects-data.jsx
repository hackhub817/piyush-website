import ayla from "@/assets/image/ayla.jpg";
import crefin from "@/assets/image/crefin.jpg";
import realEstate from "@/assets/image/real-estate.jpg";
import travel from "@/assets/image/travel.jpg";

export const projectsData = [
  {
    id: 1,
    name: "BobnBuilder",
    description: "Created a dynamic website generation engine that processed user inputs to automatically construct and deploy customized landing pages. Developed the backend using Node.js to handle template validation, reliably processing data for an initial cohort of 50+ early users.",
    tools: [
      "Node JS",
      "Express",
      "MongoDB",
      "React",
      "Tailwind",
      "Vite",
      "JWT"
    ],
    role: "Backend & Full Stack Developer",
    code: "",
    demo: "",
    image: crefin, // Using template placeholder image
  },
  {
    id: 2,
    name: "ClickRace Arena",
    description: "Built a real-time competitive multiplayer game featuring dual dashboards for analytics and administrative monitoring. Implemented low-latency state synchronization using Socket.io, allowing concurrent clients to track scores on a live leaderboard with zero noticeable delay.",
    tools: [
      "Node JS",
      "Express",
      "MongoDB",
      "React",
      "Socket.io"
    ],
    role: "Backend Developer",
    code: "",
    demo: "",
    image: travel, // Using template placeholder image
  }
];
