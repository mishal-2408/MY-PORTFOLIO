"use client";

import React, { useState } from "react";
import { Profile } from "@/types/portfolio";
import { GraduationCap, Sparkles, Binary, CheckCircle2, Compass, Cpu, Layers, ArrowLeft, ArrowRight } from "lucide-react";

interface AboutSectionProps {
  profile: Profile;
  onNext?: () => void;
  onPrev?: () => void;
}

export default function AboutSection({ profile, onNext, onPrev }: AboutSectionProps) {
  const [activeTab, setActiveTab] = useState<"summary" | "academics" | "focus">("summary");

  const focusAreas = [
    {
      title: "Distributed & Scalable Backends",
      description:
        "Architecting resilient APIs and event-driven microservices using FastAPI, Node.js, Redis, and containerized Docker environments.",
      icon: Layers,
    },
    {
      title: "Applied AI & Vector Retrieval",
      description:
        "Building semantic search engines, RAG pipelines, and ONNX edge inference models with PyTorch, Qdrant, and Hugging Face transformers.",
      icon: Binary,
    },
    {
      title: "Reliable Full-Stack Experiences",
      description:
        "Engineering high-fidelity web applications with Next.js App Router, TypeScript, Tailwind CSS, and hardened PostgreSQL database layers.",
      icon: Cpu,
    },
  ];

  const academicCoursework = [
    "Data Structures & Algorithms",
    "Database Management Systems (RDBMS & SQL)",
    "Operating Systems & Distributed Computing",
    "Machine Learning & Deep Neural Architectures",
    "Computer Networks & Protocols",
    "Artificial Intelligence & Heuristics",
  ];

  return (
    <section id="about" className="pt-10 sm:pt-14 pb-24 relative bg-[#030305] border-t border-white/[0.04]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider uppercase mb-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>01 // Profile & Engineering Context</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Executive Summary
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mt-2 font-sans">
            Technical background, academic foundation, and engineering principles guiding my development journey.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-white/[0.08] pb-3 mb-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab("summary")}
            type="button"
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeTab === "summary"
                ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03]"
            }`}
          >
            Executive Brief
          </button>
          <button
            onClick={() => setActiveTab("academics")}
            type="button"
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeTab === "academics"
                ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03]"
            }`}
          >
            Academic Foundation
          </button>
          <button
            onClick={() => setActiveTab("focus")}
            type="button"
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeTab === "focus"
                ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03]"
            }`}
          >
            Core Focus Areas
          </button>
        </div>

        {/* Tab Content: Executive Brief */}
        {activeTab === "summary" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 p-6 sm:p-8 rounded-2xl bg-[#080a10] border border-white/[0.07] backdrop-blur-md">
              <h3 className="text-xl font-display font-semibold text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Engineering Profile & Aspirations</span>
              </h3>
              <p className="text-zinc-300 leading-relaxed text-sm sm:text-base mb-6 font-sans">
                {profile.executive_summary}
              </p>
              <p className="text-zinc-400 leading-relaxed text-sm font-sans mb-8">
                I approach software engineering with an emphasis on systematic design, measurable performance,
                and maintainable codebase hygiene. Instead of treating machine learning as an isolated black box,
                I focus on integrating intelligent models into production-grade systems with deterministic fallback
                logic, caching layers, and clear observability.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-white/[0.06]">
                <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>36-hour Hackathon Veteran & Winner</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>Hands-on Systems & Neural Architecture</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>Full-Stack REST & Async Microservices</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>Open to Internships (Summer & Fall)</span>
                </div>
              </div>
            </div>

            {/* Quick At-A-Glance Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#0c0f18] to-[#07090f] border border-cyan-500/20 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider block mb-3">
                  Identity Quickscan
                </span>
                <div className="space-y-4">
                  <div>
                    <span className="text-xs text-zinc-500 block">Current Status</span>
                    <span className="text-sm font-semibold text-white font-mono">
                      {profile.current_year}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 block">Degree / Major</span>
                    <span className="text-sm font-semibold text-zinc-200">
                      {profile.branch}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 block">Graduation Target</span>
                    <span className="text-sm font-semibold text-cyan-300 font-mono">
                      {profile.graduation_year}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 block">Geographic Base</span>
                    <span className="text-sm font-semibold text-zinc-300">
                      {profile.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.08]">
                <span className="text-xs text-emerald-400 font-mono flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{profile.availability}</span>
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content: Academics */}
        {activeTab === "academics" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1 p-6 rounded-2xl bg-[#080a10] border border-white/[0.07] flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-display font-semibold text-white mb-1">
                  {profile.degree}
                </h3>
                <p className="text-xs font-mono text-cyan-400 mb-4">{profile.branch}</p>
                <div className="space-y-2 text-xs text-zinc-400">
                  <p>
                    <strong className="text-zinc-300">University:</strong> {profile.university}
                  </p>
                  <p>
                    <strong className="text-zinc-300">Year:</strong> {profile.current_year}
                  </p>
                  <p>
                    <strong className="text-zinc-300">Graduation:</strong> Class of {profile.graduation_year}
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 p-6 rounded-2xl bg-[#080a10] border border-white/[0.07]">
              <h4 className="text-sm font-mono text-cyan-400 uppercase tracking-wider mb-4">
                Core Engineering Curriculum & Highlights
              </h4>
              <p className="text-xs text-zinc-400 mb-6 font-sans">
                Rigorous computer science curriculum emphasizing foundational theoretical models, algorithms, and applied machine learning architectures.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {academicCoursework.map((course, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center gap-2.5 text-xs text-zinc-300 hover:border-cyan-500/30 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    <span>{course}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab Content: Focus Areas */}
        {activeTab === "focus" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {focusAreas.map((area, idx) => {
              const Icon = area.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#080a10] border border-white/[0.07] hover:border-cyan-500/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-display font-semibold text-white mb-2">
                    {area.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* Step Navigation Bar (Item 4 in feedback) */}
        {(onNext || onPrev) && (
          <div className="mt-16 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
            {onPrev ? (
              <button
                onClick={onPrev}
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-zinc-400" />
                <span>← Home Overview</span>
              </button>
            ) : <div />}

            {onNext && (
              <button
                onClick={onNext}
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 font-bold text-sm hover:shadow-[0_0_20px_rgba(0,242,254,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Next: Technical Skills</span>
                <ArrowRight className="w-4 h-4 text-zinc-950" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
