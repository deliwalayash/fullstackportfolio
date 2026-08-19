"use client";

import { Award, CheckCircle2, Shield, Star, Database, Server, TestTube2, Sparkles } from "lucide-react";

export default function CertificationsSection() {
  const certifications = [
    {
      title: "HackerRank Problem Solving (4★ Rating)",
      issuer: "HackerRank",
      badge: "4-Star Solver",
      color: "emerald",
      icon: Star,
      description:
        "Demonstrated advanced algorithmic thinking, data structures, and optimized coding practices under rigorous problem-solving challenges.",
    },
    {
      title: "MongoDB CRUD Operations",
      issuer: "MongoDB University / Atlas",
      badge: "Database Mastery",
      color: "sky",
      icon: Database,
      description:
        "Hands-on proficiency in complex query design, aggregation pipelines, document filtering, projections, indexing, and sorting.",
    },
    {
      title: "Real-World REST API Architecture",
      issuer: "Production Engineering",
      badge: "Security & Auth",
      color: "indigo",
      icon: Server,
      description:
        "Engineered secure, scalable RESTful APIs utilizing JWT token authorization, bcrypt password hashing, CORS, and modular Express middleware.",
    },
    {
      title: "Jest & React Testing Library",
      issuer: "Frontend & API Testing",
      badge: "95%+ Coverage",
      color: "purple",
      icon: TestTube2,
      description:
        "Comprehensive unit and integration testing of complex React UI components, custom hooks, and backend API routes.",
    },
  ];

  return (
    <section id="certifications" className="py-24 relative bg-slate-950/60 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16 gsap-fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-widest">
            <Award className="w-3.5 h-3.5" />
            Verified Credentials
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Certifications & <span className="text-gradient-cyan">Achievements</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Recognized technical accomplishments and formal engineering certifications.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 gsap-stagger">
          {certifications.map((cert, idx) => {
            const Icon = cert.icon;
            return (
              <div
                key={idx}
                className="gsap-stagger-item glass-card rounded-2xl p-6 border border-slate-800 hover:border-sky-500/40 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-sky-400 group-hover:text-emerald-400 transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      {cert.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">{cert.issuer}</p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Skill</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
