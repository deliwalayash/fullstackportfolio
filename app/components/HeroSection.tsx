"use client";

import { ArrowRight, Code2, Sparkles, Terminal, MapPin, Mail, Phone, ExternalLink, Download, FileText, CheckCircle2 } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center bg-grid-pattern overflow-hidden">
      {/* Background Ambient Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Intro */}
          <div className="lg:col-span-7 space-y-8 text-left gsap-fade-up">
            
            {/* Status & Role Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md shadow-sm">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-mono text-slate-300">
                Available for New Opportunities
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-xs font-medium text-sky-400">Surat, India</span>
            </div>

            {/* Name & Main Title */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
                Hi, I'm <span className="text-gradient-cyan">Yash Deliwala</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-200">
                React.js · Next.js · Node.js & MERN Stack Developer
              </p>
            </div>

            {/* Paragraph Bio */}
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
              Full-stack engineer specializing in building high-performance, SEO-optimized web applications with <span className="text-sky-300 font-medium">React, Next.js, TypeScript</span>, and <span className="text-indigo-300 font-medium">Node.js / Express</span>. Powered by a unique edge of <span className="text-emerald-300 font-medium">13+ years of business leadership</span> to deliver resilient, product-driven software.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-sky-400 via-sky-300 to-indigo-400 hover:from-sky-300 hover:to-indigo-300 shadow-lg shadow-sky-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="https://docs.google.com/document/d/1dP438Nrzk_AfKAfrQUfjePXVuNJ8P0zO/edit?usp=sharing&ouid=113548004155750800492&rtpof=true&sd=true"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900/90 border border-slate-800 hover:border-sky-500/50 hover:bg-slate-800 transition-all transform hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4 text-sky-400" />
                <span>Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-300 hover:text-white bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all transform hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4 text-sky-400" />
                <span>Contact Me</span>
              </a>

              <a
                href="https://linkedin.com/in/yash-deliwala"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-xs font-mono font-medium text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Quick Highlights / Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800/80">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">13+</div>
                <div className="text-xs text-slate-400 mt-1">Yrs Leadership</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-sky-400 font-mono">40%</div>
                <div className="text-xs text-slate-400 mt-1">Perf Boost</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-indigo-400 font-mono">95%+</div>
                <div className="text-xs text-slate-400 mt-1">Test Coverage</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono">4★</div>
                <div className="text-xs text-slate-400 mt-1">HackerRank</div>
              </div>
            </div>

          </div>

          {/* Right Column: Code Card / Visual Showcase */}
          <div className="lg:col-span-5 gsap-scale-in">
            <div className="glass-card rounded-2xl p-5 border border-slate-800/90 shadow-2xl relative">
              
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-sky-400" />
                    yash-deliwala.ts
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  TypeScript 5.9
                </span>
              </div>

              {/* Terminal Code Snippet */}
              <div className="font-mono text-xs sm:text-sm space-y-3 text-slate-300 leading-relaxed overflow-x-auto p-2 bg-slate-950/70 rounded-xl border border-slate-900">
                <div>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-sky-300">developer</span> = &#123;
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">name:</span>{" "}
                  <span className="text-emerald-300">"Yash Deliwala"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">role:</span>{" "}
                  <span className="text-emerald-300">"Full-Stack MERN Engineer"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">stack:</span> [
                  <span className="text-amber-300">"React"</span>,{" "}
                  <span className="text-amber-300">"Next.js"</span>,{" "}
                  <span className="text-amber-300">"TypeScript"</span>,{" "}
                  <span className="text-amber-300">"Node.js"</span>,{" "}
                  <span className="text-amber-300">"MongoDB"</span>],
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">experience:</span> &#123;
                </div>
                <div className="pl-8">
                  <span className="text-slate-400">kombeeTech:</span>{" "}
                  <span className="text-sky-300">"Frontend / MERN Dev"</span>,
                </div>
                <div className="pl-8">
                  <span className="text-slate-400">entrepreneurship:</span>{" "}
                  <span className="text-indigo-300">"13+ Yrs Operations"</span>,
                </div>
                <div className="pl-4">&#125;,</div>
                <div className="pl-4">
                  <span className="text-slate-400">location:</span>{" "}
                  <span className="text-emerald-300">"Surat, Gujarat, India"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">status:</span>{" "}
                  <span className="text-emerald-400">"Ready to Code & Build 🚀"</span>
                </div>
                <div>&#125;;</div>
              </div>

              {/* Floating Badge */}
              <div className="mt-4 p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">Full-Stack Capability</div>
                    <div className="text-[11px] text-slate-400">REST APIs · State · Auth · Testing</div>
                  </div>
                </div>
                <div className="text-xs font-mono text-sky-400">100% Mobile First</div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
