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
- Resume: https://drive.google.com/file/d/1CbkwWPr0bcpifXj1dwmoj1dU2GqCH3xr/view?usp=sharing

SUMMARY:
Piyush is a Software Engineer at TCS with a strong focus on Backend Development. He specializes in 
designing scalable REST APIs, microservices with Spring Boot, and complex database optimizations. 
He is also highly proficient in the MERN stack (Node.js, Express, React, MongoDB). He has solved 
760+ algorithmic problems on LeetCode and is passionate about writing optimized, scalable code.

EXPERIENCE:
1. Software Engineer @ Tata Consultancy Services (TCS) — April 2025 to Present
   - Designed REST APIs in Spring Boot microservices ecosystem
   - Integrated Redis caching, cutting API response times by 70%
   - Optimized complex SQL queries, improving system throughput by 40%
   - Worked with Cloud services and enterprise-scale production loads

2. Full Stack Developer Intern @ DiamondOre Pvt Ltd (Doclabz) — Nov 2024 to March 2025
   - Built and deployed a referral-based e-commerce platform using Node.js and React
   - Scaled platform to support over 100+ active users
   - Implemented secure JWT-based Role-Based Access Control (RBAC) for Vendor, User, Admin roles
   - Restructured MongoDB indexing, reducing database query latency by 40%

3. Full Stack Developer (Freelancing) @ Kuberanix
   - Built a Chrome extension that captures screenshots of URLs and generates reports using OpenAI
   - Working on Kyurations frontend using Next.js and TypeScript in a monorepo

4. Software Developer Intern @ AKS IT Services — March 2024 to August 2024
   - Built cron-scheduled backend automation to generate/export monthly PDF reports from large datasets
   - Created backend services for a compliance management system using Spring Boot

5. Teaching Assistant @ KIET Group of Institutions — October 2023 to March 2024
   - Taught 50+ students Data Structures and Algorithms
   - Organized weekly contests and managed student reports

TECH SKILLS:
- Languages: Java, JavaScript, TypeScript
- Backend: Spring Boot, Node.js, Express.js, REST APIs, Microservices
- Frontend: React, Next.js, Tailwind CSS
- Databases: MySQL, MongoDB, Redis (caching)
- Tools: Docker, Git, GitHub, Postman, Maven
- Cloud: AWS (basic), Cloud integration
- DSA: 760+ LeetCode problems solved, Rating 1774, Top 8.8% globally

PROJECTS:
1. ReferBiz — A multi-dashboard referral platform with Vendor, Admin, and User dashboards. 
   Built with Node.js, WebSockets (real-time sync), and MongoDB. Live at www.referbiz.in

2. Real-time Multiplayer Game — A live multiplayer game using Socket.io for real-time score 
   tracking, live leaderboards, and competitive gameplay. Deployed at deploy-real-time-app.onrender.com

3. Task Management API — A secure JWT-authenticated API with RBAC (Admin, User roles). 
   Built with Node.js, Express, and MongoDB.

4. Kyuration (Chrome Extension) — A browser extension for capturing screenshots of URLs 
   and generating reports, built with TypeScript and React.

5. Valentine Platform — A dynamic event website generator using Node.js and template injection.

COMPETITIVE PROGRAMMING (Coding Profiles):
- LeetCode: 760+ problems solved, Rating: 1774, Contest Rating, Top 8.8% globally
- GeeksForGeeks: Active profile
- HackerRank: Active profile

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

export default function AIChatbot() {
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
      // Changed to Groq API Key
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;

      if (!apiKey) {
        setMessages(prev => [...prev, {
          role: "bot",
          text: "⚠️ Groq API key is not configured. Please add VITE_GROQ_API_KEY to your .env file."
        }]);
        setIsLoading(false);
        return;
      }

      // Using Groq's OpenAI-compatible REST API directly in the browser
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile", // Llama 3.3 is the current supported flagship free model
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: question }
          ],
          temperature: 0.6,
          max_tokens: 150
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData?.error?.message || `HTTP ${response.status}`);
      }

      const data = await response.json();
      const botText = data?.choices?.[0]?.message?.content || "I couldn't generate a response. Please try again.";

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
        <div className="fixed bottom-44 right-6 z-50 animate-fade-in-up">
          <div className="bg-[#0d1224] border border-violet-500/40 text-violet-300 text-xs font-semibold px-3 py-2 rounded-full shadow-lg shadow-violet-900/30 whitespace-nowrap flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse"></span>
            {TOOLTIP_MESSAGES[tooltipIndex]}
          </div>
          {/* Arrow pointing down */}
          <div className="flex justify-end pr-5">
            <div className="w-2 h-2 bg-[#0d1224] border-r border-b border-violet-500/40 rotate-45 -mt-1 mr-1"></div>
          </div>
        </div>
      )}

      {/* Floating Bubble Trigger — placed above scroll-to-top (which is at bottom-8) */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className="fixed bottom-28 right-6 z-50 w-14 h-14 bg-gradient-to-br from-violet-600 to-pink-500 rounded-full shadow-2xl flex items-center justify-center text-white transition-transform duration-300 hover:scale-110 hover:shadow-violet-500/50 animate-bounce-slow"
        title="Chat with Piyush's AI"
        style={{ animation: isOpen ? 'none' : undefined }}
      >
        {isOpen ? <IoClose size={26} /> : <BsRobot size={26} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-44 right-6 z-50 w-[90vw] sm:w-[380px] h-[520px] flex flex-col rounded-3xl overflow-hidden shadow-2xl shadow-violet-900/40 border border-white/10">
          
          {/* Glow border wrapper */}
          <div className="absolute -inset-[1px] bg-gradient-to-r from-violet-600 via-pink-500 to-fuchsia-600 rounded-3xl opacity-40 z-[-1]"></div>

          {/* Header */}
          <div className="bg-gradient-to-r from-violet-600 to-pink-500 px-5 py-4 flex items-center gap-3 flex-shrink-0">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
              <BsRobot size={20} className="text-white" />
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight">Piyush's AI Assistant</p>
              <p className="text-white/70 text-[10px]">Powered by Google Gemini</p>
            </div>
            <div className="ml-auto w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto bg-[#0d1224]/95 backdrop-blur-xl px-4 py-4 space-y-4 scrollbar-thin scrollbar-thumb-violet-500/30">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                {msg.role === "bot" && (
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                    <BsRobot size={14} className="text-white" />
                  </div>
                )}
                <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "bg-gradient-to-br from-violet-600 to-pink-500 text-white rounded-tr-sm"
                    : "bg-white/10 border border-white/10 text-gray-200 rounded-tl-sm"
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Loading dots */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center mr-2 flex-shrink-0">
                  <BsRobot size={14} className="text-white" />
                </div>
                <div className="bg-white/10 border border-white/10 px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1.5 items-center">
                  <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce [animation-delay:0ms]"></span>
                  <span className="w-2 h-2 rounded-full bg-pink-400 animate-bounce [animation-delay:150ms]"></span>
                  <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce [animation-delay:300ms]"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested chips */}
          {messages.length <= 2 && !isLoading && (
            <div className="bg-[#0d1224]/95 px-4 pb-3 flex gap-2 flex-wrap border-t border-white/5">
              {SUGGESTED_QUESTIONS.map((q, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(q)}
                  className="text-[10px] text-pink-300 border border-pink-500/30 bg-pink-500/10 px-3 py-1.5 rounded-full hover:bg-pink-500/20 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div className="bg-[#0d1224]/95 border-t border-white/10 px-4 py-3 flex gap-2 items-center flex-shrink-0">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              disabled={isLoading}
              placeholder="Ask about Piyush..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors disabled:opacity-50"
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || isLoading}
              className="w-10 h-10 flex-shrink-0 bg-gradient-to-br from-violet-600 to-pink-500 rounded-xl flex items-center justify-center text-white hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <IoSend size={16} />
            </button>
          </div>

        </div>
      )}
    </>
  );
}
