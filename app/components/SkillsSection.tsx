"use client";

import { useState, useMemo } from "react";
import { Code, Database, Server, Cpu, Wrench, CheckCircle, Sparkles } from "lucide-react";
import { TechIcon } from "./TechLogos";

const categories = [
  { id: "all", label: "All Skills", icon: Sparkles },
  { id: "frontend", label: "Frontend", icon: Code },
  { id: "backend", label: "Backend", icon: Server },
  { id: "database", label: "Databases & State", icon: Database },
  { id: "testing", label: "Testing & Build", icon: Cpu },
  { id: "devops", label: "DevOps & CMS", icon: Wrench },
];

const skillGroups = [
  {
    category: "frontend",
    title: "Frontend Engineering",
    skills: [
      { name: "React.js", level: "Expert", badge: "Core", color: "sky" },
      { name: "Next.js 15/16", level: "Advanced", badge: "App Router", color: "indigo" },
      { name: "TypeScript", level: "Advanced", badge: "Strict Type", color: "sky" },
      { name: "JavaScript (ES6+)", level: "Expert", badge: "Modern JS", color: "amber" },
      { name: "Tailwind CSS v4", level: "Expert", badge: "Styling", color: "cyan" },
      { name: "HTML5 & SCSS", level: "Expert", badge: "Semantics", color: "amber" },
      { name: "CSS Grid & Flexbox", level: "Expert", badge: "Layout", color: "purple" },
      { name: "Responsive & a11y", level: "Advanced", badge: "Mobile First", color: "emerald" },
    ],
  },
  {
    category: "backend",
    title: "Backend & API Architecture",
    skills: [
      { name: "Node.js", level: "Advanced", badge: "Runtime", color: "emerald" },
      { name: "Express.js", level: "Advanced", badge: "Framework", color: "sky" },
      { name: "REST API Design", level: "Expert", badge: "15+ Endpoints", color: "indigo" },
      { name: "JWT & bcrypt", level: "Advanced", badge: "Security", color: "purple" },
      { name: "MVC Architecture", level: "Advanced", badge: "Clean Code", color: "amber" },
      { name: "Middleware & Auth", level: "Advanced", badge: "Protection", color: "red" },
      { name: "WebSockets (Socket.io)", level: "Basics", badge: "Realtime", color: "cyan" },
    ],
  },
  {
    category: "database",
    title: "Databases & State Management",
    skills: [
      { name: "MongoDB & Mongoose", level: "Expert", badge: "Atlas", color: "emerald" },
      { name: "PostgreSQL & MySQL", level: "Intermediate", badge: "SQL", color: "sky" },
      { name: "Redux Toolkit", level: "Advanced", badge: "Global State", color: "purple" },
      { name: "React Query (TanStack)", level: "Advanced", badge: "Server State", color: "red" },
      { name: "Context API & Hooks", level: "Expert", badge: "React State", color: "sky" },
      { name: "Redis", level: "Basics", badge: "Caching", color: "red" },
    ],
  },
  {
    category: "testing",
    title: "Testing & Modern Build Tools",
    skills: [
      { name: "Jest", level: "Advanced", badge: "Unit Testing", color: "red" },
      { name: "React Testing Library", level: "Advanced", badge: "90%+ Coverage", color: "sky" },
      { name: "Vite", level: "Advanced", badge: "Fast HMR", color: "purple" },
      { name: "Webpack & Babel", level: "Intermediate", badge: "Bundling", color: "indigo" },
      { name: "npm / pnpm / yarn", level: "Advanced", badge: "Pkg Mgt", color: "amber" },
    ],
  },
  {
    category: "devops",
    title: "DevOps, Cloud & Headless CMS",
    skills: [
      { name: "Git & GitHub", level: "Expert", badge: "Version Control", color: "amber" },
      { name: "Vercel & Render", level: "Advanced", badge: "Deployment", color: "sky" },
      { name: "Docker", level: "Basics", badge: "Containers", color: "sky" },
      { name: "GitHub Actions", level: "Intermediate", badge: "CI/CD", color: "purple" },
      { name: "Sanity.io CMS", level: "Advanced", badge: "Headless CMS", color: "red" },
      { name: "Contentstack CMS", level: "Advanced", badge: "Enterprise CMS", color: "indigo" },
      { name: "Postman API", level: "Advanced", badge: "API Testing", color: "amber" },
    ],
  },
];

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState<"all" | "frontend" | "backend" | "database" | "testing" | "devops">("all");

  const filteredGroups = useMemo(() => {
    return activeTab === "all"
      ? skillGroups
      : skillGroups.filter((g) => g.category === activeTab);
  }, [activeTab]);

  return (
    <section id="skills" className="py-24 relative bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-12 gsap-fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5" />
            Technical Arsenal
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Skills & <span className="text-gradient-cyan">Technologies</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Comprehensive full-stack toolset mastered across production environments and rigorous engineering challenges.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 gsap-fade-up">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/20 scale-105"
                    : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skill Groups Grid */}
        <div className="space-y-10 gsap-stagger">
          {filteredGroups.map((group, idx) => (
            <div key={idx} className="space-y-4">
              <h3 className="text-lg font-bold text-slate-200 font-mono flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sky-400" />
                {group.title}
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {group.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="gsap-stagger-item glass-card rounded-2xl p-4 border border-slate-800/80 hover:border-sky-500/40 group relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-500/10 flex items-center gap-3.5"
                  >
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 group-hover:border-sky-500/50 group-hover:bg-slate-800/90 group-hover:scale-110 transition-all shrink-0 flex items-center justify-center shadow-md">
                      <TechIcon name={skill.name} className="w-8 h-8 sm:w-9 sm:h-9" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="text-sm sm:text-base font-bold text-white group-hover:text-sky-300 transition-colors truncate">
                        {skill.name}
                      </div>
                      <div className="mt-1">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-sky-400 font-medium inline-block">
                          {skill.badge}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
