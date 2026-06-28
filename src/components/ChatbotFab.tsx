import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { X, Send } from "lucide-react";

const knowledgeBase = [
  {
    id: "company",
    keywords: [
      "company",
      "about",
      "purple hands",
      "purple hands technology",
      "about us",
      "who are you",
      "what is purple hands",
      "who started",
      "founded",
      "founding",
    ],
    answer:
      "Purple Hands Technology was founded in 2024 at Francis Xavier Engineering College in Tamil Nadu. We provide website development, AI/ML solutions, IoT systems, and student final-year project support.",
  },
  {
    id: "services",
    keywords: [
      "services",
      "service",
      "offerings",
      "offerinds",
      "offer",
      "offering",
      "offers",
      "packages",
      "what do you offer",
      "what you offer",
      "what can you do",
      "what do you provide",
      "provide",
      "available",
      "solutions",
      "custom work",
      "custom solutions",
      "build",
      "develop",
      "create",
      "work with you",
      "hire you",
      "collaborate",
      "partner",
    ],
    answer:
      "We offer responsive website development, AI/ML solutions, smart IoT systems, and complete support for engineering final-year projects. We also build custom digital solutions that match your business needs.",
  },
  {
    id: "founder",
    keywords: [
      "founder",
      "ceo",
      "who",
      "maharaja",
      "maharaja m",
      "owner",
      "lead",
      "leader",
    ],
    answer:
      "Our founder and CEO is Maharaja M. He leads a team focused on website development, student project guidance, and intelligent AI/IoT solutions.",
  },
  {
    id: "vision",
    keywords: [
      "vision",
      "goal",
      "future",
      "trusted",
      "purpose",
      "aim",
      "aspiration",
    ],
    answer:
      "Our vision is to become a trusted technology partner by delivering innovative, affordable, and high-quality digital solutions.",
  },
  {
    id: "mission",
    keywords: [
      "mission",
      "transform",
      "ideas",
      "solutions",
      "modern",
      "purpose",
      "why",
      "believe",
    ],
    answer:
      "Our mission is to transform ideas into practical technology solutions using modern software development, AI, machine learning, and IoT.",
  },
  {
    id: "website",
    keywords: [
      "website",
      "websites",
      "web development",
      "responsive",
      "ui",
      "custom web",
      "business website",
      "portfolio website",
      "landing page",
      "web app",
    ],
    answer:
      "We build modern, responsive websites and custom web applications for businesses, portfolios, and digital products. Our work is designed for speed, usability, and mobile devices.",
  },
  {
    id: "student_project",
    keywords: [
      "final year",
      "final-year",
      "student project",
      "student projects",
      "engineering project",
      "project support",
      "project help",
      "college project",
      "capstone",
      "thesis",
      "academic",
      "project idea",
      "project topic",
      "project guide",
      "project mentoring",
      "final year help",
      "college project help",
      "project implementation",
    ],
    answer:
      "We support engineering students through every phase of final-year projects, including idea development, technical implementation, and deployment for AI, ML, data analytics, web, and IoT projects.",
  },
  {
    id: "ai",
    keywords: [
      "ai",
      "artificial intelligence",
      "machine learning",
      "ml",
      "intelligent",
      "automation",
      "chatbot",
      "customer support chatbot",
      "ai solution",
      "smart app",
      "prediction",
      "analysis",
    ],
    answer:
      "We create AI-powered solutions such as intelligent applications, automation systems, customer support chatbots, and predictive analytics.",
  },
  {
    id: "iot",
    keywords: [
      "iot",
      "internet of things",
      "sensors",
      "arduino",
      "esp32",
      "embedded",
      "embedded systems",
      "smart",
      "automation",
      "connected",
      "hardware",
      "device",
    ],
    answer:
      "We deliver IoT solutions using sensors, Arduino, ESP32, and embedded systems. Our projects focus on smart automation, monitoring, and connected device control.",
  },
  {
    id: "technologies",
    keywords: [
      "react",
      "python",
      "fastapi",
      "data analytics",
      "javascript",
      "html",
      "css",
      "arduino",
      "esp32",
      "machine learning",
      "ai",
      "iot",
      "framework",
      "stack",
      "tools",
      "language",
      "platform",
    ],
    answer:
      "Our technology stack includes React.js, HTML, CSS, JavaScript, Python, FastAPI, machine learning, data analytics, AI, Arduino, ESP32, and modern IoT tools.",
  },
  {
    id: "customization",
    keywords: [
      "custom",
      "customize",
      "customization",
      "tailored",
      "tailor",
      "personalized",
      "bespoke",
      "custom-built",
      "made to order",
    ],
    answer:
      "We create tailored technology solutions to meet your specific needs, including custom websites, applications, AI tools, and IoT projects.",
  },
  {
    id: "timeline",
    keywords: [
      "time",
      "timeline",
      "duration",
      "how long",
      "deadline",
      "delivery",
      "schedule",
      "start",
      "launch",
    ],
    answer:
      "Project timelines vary based on scope. After we understand your requirements, we can provide a delivery estimate and work plan that fits your schedule.",
  },
  {
    id: "support",
    keywords: [
      "support",
      "maintenance",
      "help",
      "assistance",
      "after",
      "follow up",
      "after launch",
      "post launch",
      "updates",
      "fix",
      "bug fix",
      "troubleshooting",
      "manage",
      "manage project",
    ],
    answer:
      "We offer ongoing support and maintenance for delivered solutions, including updates, troubleshooting, and feature enhancements.",
  },
  {
    id: "pricing",
    keywords: [
      "price",
      "cost",
      "charge",
      "quotation",
      "quote",
      "estimate",
      "budget",
      "fee",
      "pricing",
      "how much",
      "costs",
    ],
    answer:
      "For pricing and quotes, please contact contact@purplehandstechnology.com. We provide personalized proposals based on project scope and requirements.",
  },
  {
    id: "contact",
    keywords: [
      "contact",
      "email",
      "reach",
      "support",
      "working hours",
      "hours",
      "how to contact",
      "contact info",
      "phone",
      "message",
    ],
    answer:
      "Contact us at contact@purplehandstechnology.com. Our hours are Monday to Saturday, 9:00 AM to 6:00 PM.",
  },
  {
    id: "inquiry_form",
    keywords: [
      "inquiry form",
      "inquiry",
      "send inquiry",
      "submit inquiry",
      "how to send inquiry",
      "how to submit inquiry",
      "contact form",
      "fill inquiry",
      "send form",
      "submit form",
      "how do i send inquiry",
      "how can i send inquiry",
    ],
    answer:
      "To send an inquiry, go to the contact section, fill in your name, email address, project type, and your message, then click Submit Inquiry. After submission, the form clears and shows 'Inquiry submitted.'",
  },
  {
    id: "location",
    keywords: [
      "location",
      "tamil nadu",
      "francis xavier",
      "college",
      "campus",
      "where are you",
      "based",
      "address",
    ],
    answer:
      "We are based at Francis Xavier Engineering College in Tamil Nadu, India, and we serve clients and students through local and remote technology support.",
  },
  {
    id: "projects",
    keywords: [
      "projects",
      "portfolio",
      "case study",
      "examples",
      "past work",
      "sample",
      "showcase",
    ],
    answer:
      "Our work includes AI customer support chatbots, smart IoT automation systems, client website solutions, and student final-year project builds.",
  },
  {
    id: "process",
    keywords: [
      "process",
      "how",
      "steps",
      "approach",
      "method",
      "work",
      "workflow",
    ],
    answer:
      "Our process begins with requirements gathering, followed by planning, development, testing, and delivery. We keep communication open and ensure the final solution matches your goals.",
  },
  {
    id: "quality",
    keywords: [
      "quality",
      "reliable",
      "professional",
      "trusted",
      "affordable",
      "best",
      "standard",
      "experience",
      "experienced",
      "reviews",
      "testimonials",
      "clients",
      "portfolio",
      "trusted partner",
    ],
    answer:
      "We focus on practical, reliable solutions that are affordable and built with modern technologies. Quality, usability, and customer satisfaction are our top priorities.",
  },
  {
    id: "getting_started",
    keywords: [
      "start",
      "get started",
      "begin",
      "how do I start",
      "how to start",
      "next step",
      "step",
      "brief",
      "onsite",
      "available",
      "availability",
      "when can you start",
    ],
    answer:
      "To get started, send your project details or ask for a quote. We will discuss the scope, timeline, and requirements so we can prepare a custom proposal.",
  },
];

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function FloatingRobot() {
  return (
    <svg viewBox="0 0 120 140" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.78 0.18 300)" />
          <stop offset="100%" stopColor="oklch(0.55 0.24 295)" />
        </linearGradient>
        <linearGradient id="headGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.85 0.12 300)" />
          <stop offset="100%" stopColor="oklch(0.62 0.24 295)" />
        </linearGradient>
        <radialGradient id="eyeGlow">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="oklch(0.9 0.15 200)" />
          <stop offset="100%" stopColor="oklch(0.7 0.2 220)" />
        </radialGradient>
      </defs>

      {/* Antenna */}
      <g style={{ transformOrigin: "60px 28px", animation: "antenna-pulse 1.6s ease-in-out infinite" }}>
        <line x1="60" y1="28" x2="60" y2="14" stroke="oklch(0.62 0.24 295)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="60" cy="11" r="4" fill="oklch(0.85 0.18 300)" />
      </g>

      {/* Head */}
      <rect x="28" y="28" width="64" height="50" rx="14" fill="url(#headGrad)" stroke="oklch(0.4 0.15 290)" strokeWidth="1.5" />
      {/* Ear bolts */}
      <circle cx="26" cy="53" r="4" fill="oklch(0.4 0.15 290)" />
      <circle cx="94" cy="53" r="4" fill="oklch(0.4 0.15 290)" />

      {/* Face screen */}
      <rect x="36" y="38" width="48" height="30" rx="8" fill="oklch(0.12 0.04 285)" />

      {/* Eyes */}
      <g style={{ transformOrigin: "48px 53px", animation: "robot-blink 4s ease-in-out infinite" }}>
        <circle cx="48" cy="53" r="5" fill="url(#eyeGlow)" />
      </g>
      <g style={{ transformOrigin: "72px 53px", animation: "robot-blink 4s ease-in-out infinite" }}>
        <circle cx="72" cy="53" r="5" fill="url(#eyeGlow)" />
      </g>

      {/* Smile */}
      <path d="M50 62 Q60 68 70 62" stroke="oklch(0.85 0.18 300)" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Body */}
      <rect x="34" y="80" width="52" height="38" rx="10" fill="url(#bodyGrad)" stroke="oklch(0.4 0.15 290)" strokeWidth="1.5" />
      {/* Chest light */}
      <circle cx="60" cy="99" r="5" fill="oklch(0.9 0.15 200)">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite" />
      </circle>

      {/* Left arm — WAVING */}
      <g style={{ transformOrigin: "26px 88px", animation: "robot-wave-left 3s ease-in-out infinite" }}>
        <rect x="22" y="62" width="8" height="28" rx="4" fill="oklch(0.55 0.24 295)" />
        <circle cx="26" cy="60" r="6" fill="oklch(0.78 0.18 300)" stroke="oklch(0.4 0.15 290)" strokeWidth="1" />
        {/* Tiny fingers */}
        <line x1="23" y1="56" x2="23" y2="52" stroke="oklch(0.4 0.15 290)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="26" y1="55" x2="26" y2="51" stroke="oklch(0.4 0.15 290)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="29" y1="56" x2="29" y2="52" stroke="oklch(0.4 0.15 290)" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Right arm — WAVING */}
      <g style={{ transformOrigin: "94px 88px", animation: "robot-wave 3s ease-in-out infinite" }}>
        <rect x="90" y="62" width="8" height="28" rx="4" fill="oklch(0.55 0.24 295)" />
        <circle cx="94" cy="60" r="6" fill="oklch(0.78 0.18 300)" stroke="oklch(0.4 0.15 290)" strokeWidth="1" />
        {/* Tiny fingers */}
        <line x1="91" y1="56" x2="91" y2="52" stroke="oklch(0.4 0.15 290)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="94" y1="55" x2="94" y2="51" stroke="oklch(0.4 0.15 290)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="97" y1="56" x2="97" y2="52" stroke="oklch(0.4 0.15 290)" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Feet */}
      <rect x="40" y="118" width="14" height="6" rx="3" fill="oklch(0.4 0.15 290)" />
      <rect x="66" y="118" width="14" height="6" rx="3" fill="oklch(0.4 0.15 290)" />
    </svg>
  );
}

function normalizeText(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function scoreMessage(message: string) {
  const normalized = normalizeText(message);
  return knowledgeBase.map((entry) => {
    let score = 0;

    for (const keyword of entry.keywords) {
      const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const pattern = new RegExp(`\\b${escaped}\\b`, "i");
      if (pattern.test(normalized)) {
        score += keyword.split(" ").length > 1 ? 4 : 2;
      }
    }

    if (normalized.includes(entry.id.replace("_", " "))) {
      score += 1;
    }

    return { entry, score };
  });
}

function getBotResponse(message: string) {
  const scored = scoreMessage(message);
  const best = scored.reduce((prev, current) => (current.score > prev.score ? current : prev), scored[0]);

  if (best.score > 0) {
    return best.entry.answer;
  }

  if (/(thank you|thanks|thankyou|thanks a lot|thank u)/i.test(message)) {
    return "You're welcome! If you have more questions about our services, student projects, or pricing, feel free to ask.";
  }

  if (/(bye|goodbye|see you|take care|talk later|later)/i.test(message)) {
    return "Goodbye! If you need help again, feel free to ask anytime.";
  }

  if (/(hello|hi|hey|greetings|good morning|good evening|what's up|whats up)/i.test(message)) {
    return "Hello! I can help with Purple Hands Technology services, AI/ML solutions, IoT products, student project support, and contact details.";
  }

  if (/(price|cost|charge|quotation|quote)/i.test(message)) {
    return "For pricing and quotes, please contact contact@purplehandstechnology.com. We can offer a tailored proposal for your project needs.";
  }

  return (
    "I can answer questions about Purple Hands Technology services, website development, AI/ML, IoT, student project support, and contact information. " +
    "Please ask about one of those topics so I can give you the best answer."
  );
}

export function ChatbotFab() {
  const [open, setOpen] = useState(false);
  const [activating, setActivating] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm Purple Assistant. I can answer questions about Purple Hands Technology, website services, AI/ML solutions, IoT products, student project support, and how to contact the team.",
    },
  ]);
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!activating) return;
    const t = setTimeout(() => setActivating(false), 700);
    return () => clearTimeout(t);
  }, [activating]);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, open]);

  const shownExamples = useMemo(
    () => [
      "Services",
      "AI solutions",
      "Student projects",
      "Contact info",
    ],
    [],
  );

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;

    const newMessages: ChatMessage[] = [...messages, { role: "user", content: trimmed }];
    setMessages(newMessages);
    setInputValue("");
    setThinking(true);

    window.setTimeout(() => {
      const response = getBotResponse(trimmed);
      setMessages((prior) => [...prior, { role: "assistant", content: response }]);
      setThinking(false);
    }, 350);
  };


  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(inputValue);
  };

  const handleExampleClick = (example: string) => {
    sendMessage(example);
  };

  const handleToggle = () => {
    if (!open) {
      setActivating(true);
      setTimeout(() => setOpen(true), 220);
    } else {
      setOpen(false);
    }
  };

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-4 z-100 w-full max-w-[calc(100vw-2rem)] sm:w-[380px] h-[28rem] bg-slate-950/95 border border-slate-800 shadow-2xl backdrop-blur-xl animate-panel-in overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-slate-800 bg-slate-900/95 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-9 border border-slate-700 grid place-items-center rounded-2xl bg-slate-800 text-xl text-sky-400">P</div>
              <div>
                <div className="serif text-lg leading-none text-white">Purple Assistant</div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-slate-400 flex items-center gap-2 mt-1">
                  <span className="size-1.5 rounded-full bg-sky-500 animate-pulse" /> Online
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="size-8 grid place-items-center text-slate-300 hover:text-white transition-colors" aria-label="Close chat">
              <X className="size-4" />
            </button>
          </div>

          <div ref={scrollRef} className="p-4 space-y-3 overflow-y-auto bg-slate-950 flex-1 min-h-0">
            {messages.map((message, index) => (
              <div key={index} className={`flex w-full ${message.role === "assistant" ? "justify-start" : "justify-end"}`}>
                <div
                  className={`max-w-[80%] min-w-[28%] rounded-[26px] px-4 py-3 text-sm leading-6 shadow-lg font-sans break-words whitespace-pre-wrap ${
                    message.role === "assistant"
                      ? "rounded-tr-[26px] rounded-bl-[8px] bg-slate-900 text-slate-100 border border-slate-800"
                      : "rounded-tl-[26px] rounded-br-[8px] bg-sky-500 text-slate-950"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}
            {thinking && (
              <div className="flex w-full justify-start">
                <div className="max-w-[60%] rounded-[26px] bg-slate-900 border border-slate-800 px-4 py-3 text-sm leading-6 shadow-lg animate-pulse">
                  Typing...
                </div>
              </div>
            )}
          </div>

          <div className="px-5 pb-4 pt-3 border-t border-slate-800 bg-slate-900/95 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {shownExamples.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => handleExampleClick(example)}
                  className="min-w-0 rounded-full border border-slate-700 bg-slate-800 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-slate-300 transition-colors hover:bg-slate-700 hover:text-white font-sans"
                >
                  {example}
                </button>
              ))}
            </div>
            <form onSubmit={onSubmit} className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
                placeholder="Ask anything..."
                className="flex-1 bg-slate-900 border border-slate-700 px-4 py-2.5 text-sm text-slate-100 font-sans outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors placeholder:text-slate-500"
                aria-label="Ask Purple Assistant a question"
              />
              <button
                type="submit"
                className="size-10 grid place-items-center rounded-full bg-sky-500 text-slate-950 hover:bg-sky-400 transition-colors"
                aria-label="Send message"
              >
                <Send className="size-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        onClick={handleToggle}
        className="fixed bottom-6 right-6 z-100 group"
        aria-label={open ? "Close chatbot" : "Open chatbot"}
        aria-expanded={open}
      >
        <span
          className={`absolute inset-2 rounded-full blur-2xl transition-all duration-500 ${
            open ? "bg-primary/70 scale-110" : "bg-primary/40 group-hover:bg-primary/60"
          }`}
        />
        {(activating || open) && (
          <>
            <span className="absolute inset-0 rounded-full border border-primary/50 animate-ring-ping" />
            <span
              className="absolute inset-0 rounded-full border border-primary-glow/40 animate-ring-ping"
              style={{ animationDelay: "0.4s" }}
            />
          </>
        )}
        <div
          className={`relative size-24 transition-transform duration-500 ease-out group-hover:scale-110 ${
            open ? "scale-110 -translate-y-1" : ""
          } ${activating ? "animate-robot-activate" : "animate-float-slow"}`}
        >
          <FloatingRobot />
        </div>
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-2 rounded-full bg-black/40 blur-md" />
      </button>
    </>
  );
}
