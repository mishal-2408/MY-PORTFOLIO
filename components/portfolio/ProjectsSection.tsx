"use client";

import React, { useState, useMemo } from "react";
import { Project, ProjectCategory } from "@/types/portfolio";
import { ExternalLink, ArrowUpRight, Sparkles, Filter, Code2, Layers, User, Users, ArrowLeft, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import ProjectModal from "./ProjectModal";

interface ProjectsSectionProps {
  projects: Project[];
  onNext?: () => void;
  onPrev?: () => void;
}

export default function ProjectsSection({ projects, onNext, onPrev }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = ["All", "AI/ML", "Systems & Cloud", "Full-Stack"];

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      if (selectedCategory === "All") return true;
      return project.category === selectedCategory;
    });
  }, [projects, selectedCategory]);

  return (
    <section id="projects" className="py-24 relative bg-[#030305] border-t border-white/[0.04]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>03 // Featured Engineering Work</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Projects & Architecture
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-xl mt-2 font-sans">
              Selected systems, distributed pipelines, and machine learning software emphasizing performance, clean architecture, and real utility.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-md">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                type="button"
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="group relative cursor-pointer p-6 sm:p-7 rounded-2xl bg-[#080a11] border border-white/[0.07] hover:border-cyan-500/40 hover:bg-[#0c0f18] transition-all duration-300 flex flex-col justify-between shadow-lg shadow-black/40 hover:shadow-cyan-950/20"
            >
              <div>
                {/* Header Chips */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
                      {project.category}
                    </span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/[0.03] text-zinc-400 border border-white/[0.06]">
                      {project.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-zinc-500 text-[11px] font-mono">
                    {project.team_type === "Solo" ? (
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3 text-cyan-400" />
                        Solo
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3 text-blue-400" />
                        Team
                      </span>
                    )}
                  </div>
                </div>

                {/* Title & Arrow */}
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <div className="p-1 rounded-lg text-zinc-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Short description */}
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans mb-5">
                  {project.short_description}
                </p>

                {/* Mini Problem -> Solution summary */}
                <div className="space-y-2 mb-5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] text-xs">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-red-400 block">
                      Problem:
                    </span>
                    <p className="text-zinc-300 line-clamp-2">{project.problem_statement}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 block">
                      Solution:
                    </span>
                    <p className="text-zinc-300 line-clamp-2">{project.solution}</p>
                  </div>
                </div>
              </div>

              {/* Bottom: Tech Stack & Links */}
              <div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech_stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-zinc-300 border border-white/[0.06]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech_stack.length > 5 && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded text-zinc-500">
                      +{project.tech_stack.length - 5}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                  <span className="text-xs text-cyan-400 font-mono group-hover:underline inline-flex items-center gap-1">
                    <span>Inspect Architecture & Code</span>
                  </span>

                  <div
                    className="flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                        title="View GitHub Repository"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-cyan-300 hover:bg-white/[0.06] transition-colors"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="py-16 text-center text-zinc-500 font-mono text-sm">
            No projects categorized under &ldquo;{selectedCategory}&rdquo;.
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
                <span>← Back: Skills</span>
              </button>
            ) : <div />}

            {onNext && (
              <button
                onClick={onNext}
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 font-bold text-sm hover:shadow-[0_0_20px_rgba(0,242,254,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Next: Achievements & Hackathons</span>
                <ArrowRight className="w-4 h-4 text-zinc-950" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Detailed Architecture Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
