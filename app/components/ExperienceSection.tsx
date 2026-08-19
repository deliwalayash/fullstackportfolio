"use client";

import { Briefcase, Building2, Calendar, CheckCircle2, MapPin, TrendingUp, Sparkles } from "lucide-react";

export default function ExperienceSection() {
  const experiences = [
    {
      role: "Frontend & Full-Stack Developer",
      company: "Kombee Technologies Pvt Ltd",
      duration: "Jan 2026 – July 2026",
      location: "Surat, India",
      type: "Full-Time",
      badgeColor: "sky",
      highlights: [
        "Worked on the development & integration of LibreChat (AI-powered chat platform), handling end-to-end frontend and backend service integration.",
        "Developed Python backend API endpoints, request/response handling logic, and data processing workflows to connect external/internal tools.",
        "Customized LibreChat frontend UI and engineered API calling flows for seamless data transmission between frontend, backend, and external APIs.",
        "Integrated & customized headless CMS platforms (Contentstack CMS & Sanity.io CMS) for dynamic, enterprise-grade content management.",
        "Tested, debugged, and optimized complex API workflows while working within an existing production codebase.",
      ],
      skills: ["LibreChat AI", "Python", "React.js", "API Integration", "Contentstack CMS", "Sanity CMS", "TypeScript", "REST APIs"],
    },
    {
      role: "Business Owner & Operations Lead",
      company: "Om Steel Corporation (Iron & Steel Trading)",
      duration: "Jan 2011 – Apr 2024",
      location: "Surat, India",
      type: "Entrepreneurship",
      badgeColor: "indigo",
      highlights: [
        "Managed end-to-end business operations for 13 years — procurement, client relations, logistics, and full P&L ownership.",
        "Developed strong strategic execution, crisis handling, and client negotiations skills directly applicable to high-stakes software engineering.",
        "Engineered digital workflow transitions for stock tracking, invoice reconciliations, and vendor data management.",
        "Successfully completed intensive full-stack coursework post-COVID, mastering React.js, Node.js, Express.js, MongoDB, and TypeScript.",
      ],
      skills: ["Leadership", "P&L Ownership", "Process Engineering", "Full Stack Transition", "Client Relations"],
    },
  ];

  return (
    <section id="experience" className="py-24 relative bg-slate-950/60 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16 gsap-fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-widest">
            <Briefcase className="w-3.5 h-3.5" />
            Career Track
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Work <span className="text-gradient-cyan">Experience</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            From leading multi-year business operations to engineering production-grade web applications.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto pl-4 sm:pl-0">
          
          {/* Vertical Connecting Line */}
          <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-500 via-indigo-500 to-slate-800 -translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className="relative flex flex-col sm:flex-row items-center gsap-fade-up">
                  
                  {/* Center Dot for Desktop */}
                  <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-900 border-2 border-sky-400 items-center justify-center z-10 shadow-lg shadow-sky-500/30">
                    <div className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
                  </div>

                  {/* Card Block */}
                  <div
                    className={`w-full sm:w-1/2 ${
                      isEven ? "sm:pr-10 sm:text-right" : "sm:pl-10 sm:ml-auto"
                    }`}
                  >
                    <div className="glass-card rounded-2xl p-6 border border-slate-800 hover:border-sky-500/30 text-left">
                      
                      {/* Top Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-sky-500/10 border border-sky-500/20 text-sky-400">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.duration}
                        </span>
                        <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-500" />
                          {exp.location}
                        </span>
                      </div>

                      {/* Role & Company */}
                      <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                      <div className="text-sm font-semibold text-slate-300 flex items-center gap-2 mb-4">
                        <Building2 className="w-4 h-4 text-indigo-400" />
                        {exp.company}
                      </div>

                      {/* Bullet Highlights */}
                      <ul className="space-y-2.5 mb-5 text-xs sm:text-sm text-slate-300">
                        {exp.highlights.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Skill Tags */}
                      <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                        {exp.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
