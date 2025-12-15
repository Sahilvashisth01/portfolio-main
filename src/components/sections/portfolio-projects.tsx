"use client";

import {
  Car,
  Calendar,
  Briefcase,
  ExternalLink,
  Github,
  Brain,
  Sparkles,
  CheckSquare,
  FileText,
 
} from "lucide-react";
import React, { useState } from "react";

type Project = {
  icon: React.ElementType;
  tag: string;
  title: string;
  description: string;
  features: string[];
  tech: string[];
  liveUrl: string;
  githubUrl: string;
};

const projects: Project[] = [
  {
  icon: Car,
  tag: "Ride Booking Platform",
  title: "OrbitRide",
  description:
    "OrbitRide is a real-time ride booking platform inspired by modern cab services. It focuses on seamless user experience, secure authentication, and efficient ride matching between riders and captains. The system is designed to handle live location updates, fare calculation, and ride lifecycle management.",
  features: [
    "🚗 Ride Booking — Users can book rides with pickup and drop locations",
    "📍 Live Location Tracking — Real-time rider and captain location updates",
    "💰 Fare Estimation — Distance-based dynamic fare calculation",
    "🔐 Secure Authentication — JWT-based login for riders and captains",
    "📊 Ride Management — Track ride status from request to completion",
  ],
  tech: [
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JWT",
    "Socket.io",
    "Google Maps API"
  ],
  liveUrl: "https://orbit-ride-frontend.vercel.app/",
  githubUrl: "https://github.com/Sahilvashisth01/OrbitRide-frontend",
},
  {
  icon: Brain,
  tag: "AI-Powered SaaS Platform",
  title: "Nexora",
  description:
    "Nexora is an AI-powered SaaS platform built to streamline idea validation, project creation, and intelligent workflows for developers and teams. It combines modern full-stack architecture with background job orchestration to deliver scalable, reliable, and real-time experiences. Nexora leverages Google Gemini AI and event-driven processing to handle complex tasks efficiently while maintaining a clean, intuitive user interface.",
  features: [
    "🚀 Intelligent Project Creation — Create and manage projects with AI-assisted workflows",
    "🧠 AI-Powered Insights — Gemini AI generates contextual responses and suggestions",
    "⚡ Event-Driven Architecture — Background tasks powered by Inngest",
    "🔐 Secure Authentication — Role-based access and protected routes",
    "📡 Type-Safe APIs — End-to-end type safety using tRPC",
    "📊 Scalable Data Layer — PostgreSQL with Prisma ORM",
    "🧩 Modular System Design — Easy to extend and maintain",
  ],
  tech: [
    "Next.js (App Router)",
    "TypeScript",
    "tRPC",
    "Prisma",
    "PostgreSQL (Neon)",
    "Inngest",
    "Tailwind CSS",
    "shadcn/ui",
    "Google Gemini AI",
    "Vercel",
  ],
  liveUrl: "https://nexora-beryl-three.vercel.app/",
  githubUrl: "https://github.com/Sahilvashisth01/vibe",
},

  {
  icon: Briefcase,
  tag: "MERN Stack Job Portal",
  title: "JobSphere",
  description:
    "HireHub is a full-stack MERN job portal designed to connect recruiters and job seekers through a seamless, role-based hiring workflow. The platform enables companies to post jobs, manage applications, and track candidates, while job seekers can discover opportunities, apply in real time, and manage their profiles. The system focuses on scalability, secure authentication, and an intuitive user experience.",
  features: [
    "🧑‍💼 Role-Based Authentication — Separate flows for recruiters and candidates",
    "📄 Job Posting & Management — Recruiters can create, update, and close job listings",
    "📝 Job Applications — Candidates can apply, track status, and manage resumes",
    "🔍 Advanced Job Search — Filter by role, location, skills, and experience",
    "📊 Application Tracking Dashboard — Recruiters view and manage applicant pipelines",
    "🔐 Secure Auth System — JWT-based authentication with encrypted passwords",
    "📱 Responsive UI — Optimized for desktop and mobile devices",
  ],
  tech: [
    "MongoDB",
    "Express.js",
    "React",
    "Node.js",
    "JWT Authentication",
    "Mongoose",
    "Tailwind CSS",
    "REST APIs",
  ],
  liveUrl: "https://job-mern-frontend.vercel.app/login",
  githubUrl: "https://github.com/your-username/hirehub",
}
,
  {
  icon:   FileText,
  tag: "FinTech MERN Platform",
  title: "DhanSetu",
  description:
    "DhanSetu is a full-stack MERN-based financial platform designed to simplify digital money management and peer-to-peer transactions. The platform focuses on secure authentication, real-time data handling, and a user-friendly interface to help users track transactions, manage balances, and perform secure transfers. DhanSetu emphasizes scalability, security, and clean system design, making it suitable for real-world fintech use cases.",
  features: [
    "💳 Secure User Authentication — JWT-based login and signup with encrypted passwords",
    "🔄 Peer-to-Peer Transfers — Send and receive money securely between users",
    "📊 Transaction History — View detailed records of all financial activities",
    "💰 Wallet Balance Management — Real-time balance updates",
    "🔐 Data Security — Protected APIs and validation at every layer",
    "📈 Scalable Backend — Designed to handle growing user and transaction volume",
    "📱 Responsive Dashboard — Optimized for desktop and mobile experiences",
  ],
  tech: [
    "MongoDB",
    "Express.js",
    "React",
    "Node.js",
    "JWT Authentication",
    "bcrypt",
    "Mongoose",
    "REST APIs",
    "Tailwind CSS",
  ],
  liveUrl: "https://dhansetu.vercel.app",
  githubUrl: "https://github.com/Sahilvashisth01/dhansetu",
},

  {
  icon: Calendar,
  tag: "Full-Stack Calendar App",
  title: "Calendar",
  description:
    "Google Calendar Clone is a full-stack calendar and scheduling application inspired by Google Calendar, built with Next.js and modern state management. The app allows users to seamlessly manage events across day, week, and month views, with a clean UI, predictable global state, and production-ready architecture. It emphasizes type safety, performance, and real-world scheduling workflows.",
  features: [
    "📅 Multi-View Calendar — Day, week, and month views with smooth navigation",
    "⏰ Time-Slot Event Creation — Create events by clicking directly on time slots",
    "📝 Event Management — Add, update, and delete events with instant UI updates",
    "🔍 Event Details View — Dedicated event summary modal for quick inspection",
    "🧠 Global State Management — Centralized event and UI state using Zustand",
    "⚡ Optimized Rendering — Efficient event rendering across views",
    "🛡️ Type-Safe Architecture — Strict TypeScript + ESLint for production reliability",
    "🚀 Production Deployment — Optimized Next.js build deployed on Vercel",
  ],
  tech: [
    "Next.js (App Router)",
    "React",
    "TypeScript",
    "Zustand",
    "Tailwind CSS",
    "shadcn/ui",
    "Day.js",
    "Vercel",
  ],
  liveUrl: "https://google-calendar-ten-pied.vercel.app/",
  githubUrl: "https://github.com/Sahilvashisth01/Google-Calendar",
},

  {
  icon: CheckSquare,
  tag: "Frontend Todo App",
  title: "Todo Frontend",
  description:
    "Todo Frontend is a clean, responsive, and user-friendly task management interface built with modern React tooling. The app provides intuitive task creation, editing, completion, and filtering experiences. It emphasizes state predictability, component reusability, and smooth user interactions. Designed to be paired with any REST or GraphQL backend, this frontend focuses on UI/UX excellence and maintainable code architecture.",
  features: [
    "📝 Task Management — Add, edit, complete, and delete todo items seamlessly",
    "🔄 Real-Time UI Updates — Immediate feedback on task state changes",
    "📂 Task Filtering — View all / active / completed tasks easily",
    "📱 Responsive Design — Works well on desktop and mobile devices",
    "⚙️ Reusable Components — Modular and composable UI components",
    "🧪 Built with Best Practices — ESLint + Prettier for consistent code style",
    "🧠 State Management — Uses React state/hooks cleanly for predictable behavior",
    "🚀 Backend-Ready — Can connect easily to REST APIs or Firebase",
  ],
  tech: [
    "React",
    "JavaScript / TypeScript",
    "Tailwind CSS",
    "Vite or Create React App",
    "ESLint",
    "Prettier",
  ],
  liveUrl: "https://todolist-sahil-vashisth.vercel.app/",
  githubUrl: "https://github.com/Sahilvashisth01/todo_Frontend",
}
,
];

const ProjectCard = ({
  icon: Icon,
  tag,
  title,
  description,
  features,
  tech,
  liveUrl,
  githubUrl,
}: Project) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="group relative border border-white/10 bg-[rgba(0,0,0,0.4)] rounded-xl overflow-hidden transition-all duration-300 hover:border-green-500/30 hover:shadow-[0_0_30px_rgba(34,197,94,0.1)] hover:scale-[1.02]" style={{ transform: 'perspective(1000px) rotateX(0deg)', transformStyle: 'preserve-3d' }}>
      <div className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100 bg-[linear-gradient(135deg,transparent,rgba(34,197,94,0.3),transparent)]"></div>
      <div className="relative h-full p-6 flex flex-col z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 rounded-lg bg-white/5 text-white group-hover:text-green-400 transition-colors group-hover:scale-110 duration-300">
            <Icon className="w-6 h-6" />
          </div>
          <span className="text-xs font-mono text-muted-foreground border border-white/10 px-2 py-1 rounded bg-black/50">
            {tag}
          </span>
        </div>
        <h3 className="text-2xl font-bold mb-3 group-hover:text-green-400 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {description}
        </p>

        {isExpanded && (
          <div className="mb-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
            <h4 className="text-xs font-bold text-white/80 uppercase tracking-wider">Features</h4>
            {features.map((feature, i) => (
              <p key={i} className="text-xs text-white/60 leading-relaxed">
                {feature}
              </p>
            ))}
          </div>
        )}

        <div className="mt-auto">
          <div className="pt-4 border-t border-white/5 flex items-center justify-between mb-3">
            <div className="flex gap-2 flex-wrap">
              {tech.slice(0, 4).map((t, i) => (
                <span
                  key={i}
                  className="text-[10px] bg-white/5 px-2 py-1 rounded text-muted-foreground"
                >
                  {t}
                </span>
              ))}
              {tech.length > 4 && (
                <span className="text-[10px] bg-white/5 px-2 py-1 rounded text-muted-foreground">
                  +{tech.length - 4}
                </span>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 hover:border-green-500/50 px-3 py-2 rounded transition-all text-xs font-medium text-green-400 hover:text-green-300"
            >
              <ExternalLink className="w-3 h-3" />
              Live Demo
            </a>
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 px-3 py-2 rounded transition-all text-xs font-medium text-white/70 hover:text-white"
              >
                <Github className="w-3 h-3" />
                GitHub
              </a>
            )}
          </div>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full mt-2 text-xs text-white/40 hover:text-white/60 transition-colors font-mono"
          >
            {isExpanded ? "▲ Show Less" : "▼ Read More"}
          </button>
        </div>
      </div>
    </div>
  );
};

const PortfolioProjects = () => {
  return (
    <section className="py-16 md:py-24 px-4 md:px-6 max-w-6xl mx-auto">
      <div className="mb-12 text-left">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">
            Featured Projects
          </span>
          <span className="inline-block w-3 h-8 bg-green-500 ml-2 align-middle animate-pulse"></span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-0">
          Showcasing real-world applications built with modern web technologies
          and innovative solutions
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
      <div className="group relative border-dashed border-2 border-white/20 bg-transparent rounded-xl flex items-center justify-center p-12 hover:border-green-500/30 transition-all duration-300 hover:bg-green-500/5">
        <div className="text-center">
          <Sparkles className="w-12 h-12 text-green-400/50 mx-auto mb-4 group-hover:text-green-400 transition-colors" />
          <h3 className="text-2xl font-medium text-white/80 mb-2">
            More Projects Coming Soon
          </h3>
          <p className="text-white/50 text-sm">
            Currently working on exciting new applications
          </p>
        </div>
      </div>
    </section>
  );
};

export default PortfolioProjects;