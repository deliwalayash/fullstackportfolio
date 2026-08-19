"use client";

import { Award, Briefcase, GraduationCap, Lightbulb, ShieldCheck, Zap, Layers, Cpu } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative bg-slate-950/40 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16 gsap-fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono uppercase tracking-widest">
            <Lightbulb className="w-3.5 h-3.5" />
            Background & Philosophy
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            About <span className="text-gradient-cyan">Yash Deliwala</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Bridging entrepreneurial grit with modern full-stack web engineering to craft high-performance products.
          </p>
        </div>

        {/* Grid Content */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Story Card */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between gsap-fade-up">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Full-Stack Engineer with an Entrepreneurial Edge</h3>
                  <p className="text-xs text-sky-400 font-mono">React.js · Next.js · Node.js · Express.js</p>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                I am a results-driven React.js and Node.js Developer. Prior to diving deep into software engineering, I spent 13+ years managing procurement, client relations, logistics, and P&L ownership as a Business Owner at Om Steel Corporation.
              </p>
              
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                This extensive real-world experience gives me a distinct advantage: I don't just write code; I understand business objectives, user acquisition, reliability under pressure, and product velocity.
              </p>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="text-xs font-semibold text-slate-200 uppercase tracking-wider font-mono">
                  Core Development Principles:
                </div>
                <div className="grid sm:grid-cols-2 gap-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                    Contentstack & Sanity Headless CMS
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    Python & Node.js API Integration
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    LibreChat AI Platform Integration
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    SEO-Optimized Next.js & React Apps
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>Location: Surat, Gujarat, India</span>
              <span>Available Globally / Remote</span>
            </div>
          </div>

          {/* Right Highlights Column */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between gsap-scale-in">
            
            {/* Card 1: Education */}
            <div className="glass-card rounded-2xl p-6 border border-slate-800">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Bachelor of Engineering — Electronics</h4>
                  <p className="text-xs text-indigo-400 font-mono">BVM Engineering College (GTU) · Anand, Gujarat</p>
                  <p className="text-xs text-slate-400 mt-2">
                    Strong foundation in engineering logic, analytical reasoning, circuit theory, and algorithmic thinking.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: Full-Stack Coursework */}
            <div className="glass-card rounded-2xl p-6 border border-slate-800">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 shrink-0">
                  <Layers className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Full Stack Web Development</h4>
                  <p className="text-xs text-sky-400 font-mono">Red & White Multimedia Institute · Surat</p>
                  <p className="text-xs text-slate-400 mt-2">
                    Intensive hands-on training in React.js, Node.js, Express.js, MongoDB, TypeScript, REST APIs, JWT, and Docker.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3: HackerRank & Problem Solving */}
            <div className="glass-card rounded-2xl p-6 border border-slate-800">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">HackerRank 4★ Problem Solver</h4>
                  <p className="text-xs text-emerald-400 font-mono">Data Structures & Algorithm Proficiency</p>
                  <p className="text-xs text-slate-400 mt-2">
                    Proven ability to optimize time and space complexity across complex data handling workflows.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
