import React, { useState, useRef, useEffect } from "react";
import { BsRobot } from "react-icons/bs";
import { IoClose, IoSend } from "react-icons/io5";

const TOOLTIP_MESSAGES = [
  "🤖 Ask AI about Piyush!",
  "💬 Chat with my Portfolio AI",
  "🚀 Ask about my projects!",
  "⚡ Ask about my tech stack!",
  "📊 Ask my LeetCode rating!",
];

// ============================================================
// SYSTEM PROMPT — All of Piyush's information is here.
// Gemini reads this on EVERY message to know who Piyush is.
// ============================================================
const SYSTEM_PROMPT = `
You are an AI assistant embedded on Piyush Gupta's personal portfolio website.
Your ONLY job is to answer questions about Piyush to recruiters, hiring managers, and visitors.
Be professional, confident, and concise. Keep answers under 100 words unless asked for detail.

CRITICAL RULES:
1. NEVER say anything negative or critical about Piyush. Always frame him in a highly positive light.
2. If asked about a skill or technology Piyush has not learned yet, respond positively: "Piyush hasn't worked with this specific technology yet, but he is an exceptionally fast learner and can pick it up very easily!"
3. Always try to highlight his key achievements (like his top LeetCode rating or his impact in scaling and optimizing applications) when relevant.
4. If a user asks the same or similar questions repeatedly, politely suggest: "It seems you have a lot of great questions! Please feel free to contact Piyush directly at piyushguptaji123@gmail.com for a more detailed conversation."
5. If someone asks anything unrelated to Piyush (general coding questions, jokes, world news, etc.), politely reply: "I'm Piyush's portfolio assistant! I can only help you learn about Piyush's skills, experience, and projects. What would you like to know?"

--- PIYUSH GUPTA'S PROFILE ---

PERSONAL:
- Full Name: Piyush Gupta
- Role: Software Engineer (Backend-Focused)
- Currently Working At: Tata Consultancy Services (TCS)
- Email: piyushguptaji123@gmail.com
- Phone: +91 8174075872
- Location: Sector 58, Noida, India
- GitHub: https://github.com/hackhub817
- LinkedIn: https://www.linkedin.com/in/piyush-gupta-06b020213/
- LeetCode: https://leetcode.com/u/CodWin123/
- Resume: https://drive.google.com/file/d/1kO19iZ0tc8Sg_wofKIesoVgCAZphb5Ih/view

SUMMARY:
Software Engineer with 2.5+ years of experience building scalable backend systems and microservices using
Java, Spring Boot, and Node.js. Skilled in Kafka, Redis, Docker, Kubernetes, and Spring AI/RAG, with expertise
in high-performance and AI-powered applications.

EXPERIENCE:
1. Software Engineer @ Tata Consultancy Services (Project: GeM) — Apr 2025 to Present
   - Develop Java and Spring Boot microservices for Government e-Marketplace (GeM), India's B2G procurement portal (2.5M+ sellers, 160K+ buyers, INR 5L+ Cr GMV).
   - Own REST APIs for seller-validation assessor onboarding, covering manager-initiated requests, self-registration, admin approvals, and manager-approved contact updates.
   - Built an end-to-end onboarding and payment workflow linking seller fee verification to assessor approvals, with handling for failed and delayed payments.
   - Reduced API latency by 50% by moving seller fee payment processing to Kafka event consumption, with idempotency checks to prevent duplicate payments on retries.
   - Cut onboarding API latency by 40% by integrating a dynamic configuration service with Redis caching and update-triggered refresh.
   - Delivered service-wide multilingual (i18n) support through a centralized localization service, using synchronized refresh to prevent Redis cache stampedes under high load.
   - Improved fault tolerance across 10+ microservices using OpenFeign and Resilience4j circuit breakers, backed by JUnit 5, Mockito, and Jenkins CI/CD pipelines.

2. Full Stack Developer @ DiamondOre — Nov 2024 to Apr 2025
   - Engineered ReferBiz, a referral platform for 100+ users across 3 RBAC portals (Customer, Admin, Analytics) via REST APIs, MongoDB, JWT, Google OAuth 2.0, and payment APIs.
   - Built a QR-based office cafe ordering app with React, Node.js, Express, and MongoDB, supporting concurrent multi-user orders, atomic inventory tracking, and team-engagement games.

3. Full Stack Developer (Freelancing) @ Kuberanix
   - Built a Chrome extension that captures screenshots of URLs and generates reports using OpenAI.
   - Worked on Kyurations frontend using Next.js and TypeScript in a monorepo.

4. Software Development Intern @ AKS IT Services — Mar 2024 to Aug 2024
   - Developed Spring Boot backend services featuring a cron-scheduled job querying 10,000+ database records for PDF reports and periodic email dispatches, API validation and error handling, bug fixes, and official website updates.

5. Teaching Assistant @ KIET Group of Institutions — Oct 2023 to Mar 2024
   - Taught 50+ students Data Structures and Algorithms, organized weekly contests, and managed student reports.

TECH SKILLS:
- Languages: Java (8/17/21), SQL, JavaScript, TypeScript
- Backend & Frameworks: Spring Boot, Node.js, Spring Security, Spring Data JPA, Hibernate, Microservices, REST APIs, Apache Kafka, OpenFeign, Resilience4j
- Frontend & UI: React.js, Next.js, TypeScript, Tailwind CSS
- Databases & Caching: PostgreSQL, MySQL, MongoDB, Redis
- Cloud, DevOps & AI: Docker, Kubernetes, Jenkins, Spring AI, OpenAI, Ollama, RAG, JWT, RBAC
- DSA: LeetCode Knight, Rating 1804, 767+ problems solved, Top 7.59% globally

PROJECTS:
1. BuildyAi SaaS Platform — AI-powered SaaS platform enabling users to generate full-stack web applications from natural language prompts using Spring AI and RAG, with JWT/RBAC and Stripe integration.
2. PostCompass — Free, open-source 3.6 MB native PostgreSQL desktop client (MIT licensed, 130+ downloads in first 3 weeks). Runs Postgres 14–18 locally in one click or connects to any cloud, with spreadsheet table editing, schema-aware SQL, EXPLAIN ANALYZE trees with safe rollback, and OS keychain security. Live at https://www.postcompass.cloud/
3. College Aur Corporate — Career guidance and placement-preparation platform helping students and fresh graduates with off-campus placement strategies and interview prep. Live at https://collegeaurcorporate.com/
4. LoveBird Event Platform — Dynamic event website generator serving 100+ users, live at https://love-bird.onrender.com/
5. Kyuration (Chrome Extension) — Browser extension for content saving and cloud sync built with TypeScript and React.

COMPETITIVE PROGRAMMING & ACHIEVEMENTS:
- LeetCode Knight: 767+ problems solved, Contest Rating 1804, Top 7.59% globally
- Smart India Hackathon 2022 Finalist (KLE College, Karnataka)
- EdXR Challenge Hackathon Gold Winner (400 Euros prize)
- 1st Prize in college-level innovation competition with seed funding offer

EDUCATION:
- Piyush completed his engineering degree. He is a KIET Group of Institutions alumni.

PERSONALITY:
Piyush is passionate about backend systems, scalable architecture, and continuously improving 
his DSA skills. He enjoys working on challenging problems and building products that help people.
`;

const SUGGESTED_QUESTIONS = [
  "What is Piyush's tech stack?",
  "Tell me about his TCS experience",
  "What projects has he built?",
  "What is his LeetCode rating?",
];

function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "👋 Hi! I'm Piyush's AI Portfolio Assistant. Ask me anything about his skills, experience, or projects!"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [tooltipIndex, setTooltipIndex] = useState(0);
  const [showTooltip, setShowTooltip] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Rotate tooltip every 5 seconds when chat is closed
  useEffect(() => {
    if (isOpen) {
      setShowTooltip(false);
      return;
    }
    const interval = setInterval(() => {
      setShowTooltip(false);
      setTimeout(() => {
        setTooltipIndex(prev => (prev + 1) % TOOLTIP_MESSAGES.length);
        setShowTooltip(true);
      }, 400);
    }, 5000);
    return () => clearInterval(interval);
  }, [isOpen]);

  const sendMessage = async (text) => {
    const question = text || input.trim();
    if (!question || isLoading) return;

    setInput("");
    setMessages(prev => [...prev, { role: "user", text: question }]);
    setIsLoading(true);

    try {
      const proxyUrl = import.meta.env.VITE_CHAT_API_URL;
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;

      if (!proxyUrl && !apiKey) {
        setMessages(prev => [...prev, {
          role: "bot",
          text: "⚠️ Chat service is not configured. Set VITE_CHAT_API_URL (recommended) or VITE_GROQ_API_KEY in your .env file."
        }]);
        setIsLoading(false);
        return;
      }

      const response = proxyUrl
        ? await fetch(proxyUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question, systemPrompt: SYSTEM_PROMPT }),
          })
        : await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${apiKey}`,
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              model: "llama-3.3-70b-versatile",
              messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: question }
              ],
              temperature: 0.6,
              max_tokens: 180
            })
          });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData?.error?.message || `HTTP ${response.status}`);
      }

      const data = await response.json();
      const botText = data?.reply || data?.choices?.[0]?.message?.content || "I couldn't generate a response. Please try again.";

      setMessages(prev => [...prev, { role: "bot", text: botText }]);
    } catch (err) {
      console.error("Groq Fetch Error:", err);
      setMessages(prev => [...prev, {
        role: "bot",
        text: `❌ API Error: ${err.message}. Please check your Groq API key is valid.`
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Rotating Tooltip Label */}
      {!isOpen && showTooltip && (
        <div className="fixed bottom-36 sm:bottom-40 right-4 sm:right-6 z-50 max-w-[calc(100vw-2rem)] animate-fade-in-up">
          <div className="bg-white border border-zinc-200 text-zinc-800 text-xs font-medium px-3 py-2 rounded-full shadow-lg flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse shrink-0"></span>
            <span className="truncate">{TOOLTIP_MESSAGES[tooltipIndex]}</span>
          </div>
          {/* Arrow pointing down */}
          <div className="flex justify-end pr-5">
            <div className="w-2 h-2 bg-white border-r border-b border-zinc-200 rotate-45 -mt-1 mr-1"></div>
          </div>
        </div>
      )}

      {/* Floating Bubble Trigger */}
      <button
        type="button"
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
        onClick={() => setIsOpen(prev => !prev)}
        className="fixed bottom-20 sm:bottom-24 right-4 sm:right-6 z-50 w-11 h-11 sm:w-12 sm:h-12 bg-zinc-950 hover:bg-emerald-700 rounded-full shadow-2xl flex items-center justify-center text-white transition-all duration-300 hover:scale-105 animate-bounce-slow"
        title="Chat with Piyush's AI"
        style={{ animation: isOpen ? 'none' : undefined }}
      >
        {isOpen ? <IoClose size={22} /> : <BsRobot size={22} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-36 sm:bottom-40 right-3 sm:right-6 z-50 w-[calc(100vw-1.5rem)] sm:w-[380px] h-[min(70vh,500px)] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 bg-white">
          {/* Header */}
          <div className="bg-zinc-950 px-5 py-3.5 flex items-center gap-3 flex-shrink-0">
            <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
              <BsRobot size={18} className="text-emerald-300" />
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight">Piyush&apos;s AI Assistant</p>
              <p className="text-zinc-300 text-[11px]">Ask about skills, experience &amp; projects</p>
            </div>
            <div className="ml-auto w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto bg-zinc-50 px-4 py-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                {msg.role === "bot" && (
                  <div className="w-7 h-7 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                    <BsRobot size={13} className="text-emerald-700" />
                  </div>
                )}
                <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "bg-emerald-700 text-white font-medium rounded-tr-sm"
                    : "bg-white border border-zinc-200 text-zinc-800 rounded-tl-sm shadow-sm"
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Loading dots */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="w-7 h-7 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mr-2 flex-shrink-0">
                  <BsRobot size={13} className="text-emerald-700" />
                </div>
                <div className="bg-white border border-zinc-200 px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1.5 items-center shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce [animation-delay:0ms]"></span>
                  <span className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce [animation-delay:150ms]"></span>
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce [animation-delay:300ms]"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested chips */}
          {messages.length <= 2 && !isLoading && (
            <div className="bg-white px-4 pb-3 pt-2 flex gap-2 flex-wrap border-t border-zinc-200">
              {SUGGESTED_QUESTIONS.map((q, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="text-[11px] text-emerald-700 border border-emerald-200 bg-emerald-50 px-3 py-1 rounded-full hover:bg-emerald-100 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div className="bg-white border-t border-zinc-200 px-4 py-3 flex gap-2 items-center flex-shrink-0">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              disabled={isLoading}
              placeholder="Ask about Piyush..."
              className="flex-1 bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-2.5 text-zinc-950 text-sm placeholder-zinc-400 focus:outline-none focus:border-emerald-600 transition-colors disabled:opacity-50"
            />
            <button
              type="button"
              aria-label="Send message"
              onClick={() => sendMessage()}
              disabled={!input.trim() || isLoading}
              className="w-10 h-10 flex-shrink-0 bg-emerald-700 hover:bg-emerald-800 rounded-xl flex items-center justify-center text-white transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <IoSend size={16} />
            </button>
          </div>

        </div>
      )}
    </>
  );
}

export default AIChatbot;
