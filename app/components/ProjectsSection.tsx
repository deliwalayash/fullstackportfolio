"use client";

import { useState, useCallback } from "react";
import { ExternalLink, Layers, ShieldCheck, Zap, Activity, ShoppingBag, Server, Database, CheckCircle, ChevronRight } from "lucide-react";
import { GithubIcon } from "./Icons";

const projects = [
  {
    title: "Hospital Management System",
    category: "Full-Stack MERN Application",
    description:
      "Architected a production-ready Hospital Management System with role-based authentication (Doctors & Patients) using JWT and bcrypt. Features 15+ secure REST endpoints, Redux Toolkit, and React Query caching.",
    image: "/hospital-management.jpg",
    imageBg: "from-sky-950 via-slate-900 to-indigo-950",
    accentColor: "sky",
    icon: Activity,
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "JWT & bcrypt",
      "Redux Toolkit",
      "React Query",
      "Jest & RTL",
      "Vite",
      "Vercel",
      "Render",
    ],
    features: [
      "Role-based authentication & authorization (Doctors vs Patients)",
      "15+ RESTful API endpoints for appointments, medical records, and admin dashboard",
      "Redux Toolkit for protected routes & React Query for background server-state caching",
      "90%+ test coverage with Jest and React Testing Library",
      "CI/CD pipeline with GitHub Actions & environment-based configuration",
    ],
    githubUrl: "https://github.com/deliwalayash",
    liveUrl: "https://hospital-management-full-stack-proj.vercel.app/",
  },
  {
    title: "E-Commerce Web Application",
    category: "React.js & Redux Toolkit",
    description:
      "Engineered a high-performance, responsive E-Commerce web application built with React.js and Redux Toolkit. Features centralized state management for shopping carts, real-time total calculations, product filtering, and seamless checkout user flows.",
    image: "/ecommerce-reduxtoolkit.jpg",
    imageBg: "from-indigo-950 via-slate-900 to-purple-950",
    accentColor: "indigo",
    icon: ShoppingBag,
    tech: [
      "React.js",
      "Redux Toolkit",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "REST API",
      "Vite",
      "Vercel",
    ],
    features: [
      "Global cart state management with Redux Toolkit & slice reducers",
      "Dynamic product search, category filtering, cart calculation & checkout flow",
      "Sub-second UI rendering & responsive layouts optimized across mobile, tablet & desktop",
      "Automated deployment pipeline via Vercel CI/CD",
    ],
    githubUrl: "https://github.com/deliwalayash",
    liveUrl: "https://ecommerece-reduxtoolkit.vercel.app/",
  },
];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const handleOpenProject = useCallback((idx: number) => {
    setSelectedProject(idx);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <section id="projects" className="py-24 relative bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16 gsap-fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5" />
            Featured Work
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Production & <span className="text-gradient-cyan">Full-Stack Projects</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Real-world applications built with clean architecture, robust state management, and strict testing.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid lg:grid-cols-2 gap-8 gsap-stagger">
          {projects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <div
                key={idx}
                className="gsap-stagger-item glass-card rounded-2xl border border-slate-800 hover:border-sky-500/40 overflow-hidden flex flex-col justify-between group"
              >
                
                {/* Top Visual Header Banner / Image Preview */}
                <div className="relative h-60 w-full overflow-hidden border-b border-slate-800">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${project.imageBg}`} />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                  
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-slate-950/80 border border-slate-700 text-sky-300 backdrop-blur-md">
                      {project.category}
                    </span>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold transition-all shadow-lg flex items-center gap-1.5 text-xs transform hover:-translate-y-0.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>

                  <div className="absolute bottom-3 left-4 right-4 z-10">
                    <h3 className="text-2xl font-bold text-white group-hover:text-sky-300 transition-colors drop-shadow-md">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                      Key Highlights:
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {project.features.slice(0, 3).map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-slate-300 hover:text-white transition-colors"
                      >
                        <GithubIcon className="w-4 h-4 text-sky-400" />
                        <span>Source Code</span>
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-sky-400 hover:text-sky-300 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Site</span>
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedProject(idx)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all"
                    >
                      <span>Details</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Project Details Modal */}
      {selectedProject !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="glass-card max-w-2xl w-full rounded-2xl p-6 border border-slate-700 space-y-6 relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono text-sky-400">{projects[selectedProject].category}</span>
                <h3 className="text-2xl font-bold text-white">{projects[selectedProject].title}</h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {projects[selectedProject].image && (
                <div className="rounded-xl overflow-hidden border border-slate-800 h-48 sm:h-64">
                  <img
                    src={projects[selectedProject].image}
                    alt={projects[selectedProject].title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              )}

              <p className="text-sm text-slate-300 leading-relaxed">
                {projects[selectedProject].description}
              </p>

              <div className="space-y-2">
                <h4 className="text-xs font-mono font-semibold text-slate-400 uppercase">All Engineered Features:</h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                  {projects[selectedProject].features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono font-semibold text-slate-400 uppercase">Technologies Used:</h4>
                <div className="flex flex-wrap gap-2">
                  {projects[selectedProject].tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-mono rounded-full bg-slate-900 border border-slate-800 text-sky-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
              <a
                href={projects[selectedProject].githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 border border-slate-800 text-slate-200 flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4" />
                View Repository
              </a>
              {projects[selectedProject].liveUrl && (
                <a
                  href={projects[selectedProject].liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-sky-400 to-indigo-400 text-slate-950 font-bold flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}
              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
