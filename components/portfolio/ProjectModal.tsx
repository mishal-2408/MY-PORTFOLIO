"use client";

import React, { useEffect } from "react";
import { Project } from "@/types/portfolio";
import { X, ExternalLink, Users, User, CheckCircle, Cpu, Calendar, Tag, Layers } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl my-8 rounded-2xl bg-[#0a0d14] border border-cyan-500/30 shadow-2xl shadow-cyan-950/40 overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-[#07090e]">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              {project.category}
            </span>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/[0.04] text-zinc-400 border border-white/[0.08]">
              {project.status}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Title & Short Description */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2">
              {project.title}
            </h3>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-sans">
              {project.short_description}
            </p>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
            <div>
              <span className="text-[11px] font-mono text-zinc-500 block">Structure</span>
              <span className="text-xs font-semibold text-zinc-300 flex items-center gap-1 mt-0.5">
                {project.team_type === "Solo" ? (
                  <>
                    <User className="w-3.5 h-3.5 text-cyan-400" />
                    Solo Engineer
                  </>
                ) : (
                  <>
                    <Users className="w-3.5 h-3.5 text-blue-400" />
                    Team Project
                  </>
                )}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-mono text-zinc-500 block">My Role</span>
              <span className="text-xs font-semibold text-zinc-300 block truncate mt-0.5">
                {project.role}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-mono text-zinc-500 block">Status</span>
              <span className="text-xs font-semibold text-cyan-300 block mt-0.5">
                {project.status}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-mono text-zinc-500 block">Timeline</span>
              <span className="text-xs font-semibold text-zinc-300 block mt-0.5">
                {project.start_date.slice(0, 7)}
              </span>
            </div>
          </div>

          {project.team_members && project.team_members.length > 0 && (
            <div className="text-xs text-zinc-400">
              <strong className="text-zinc-300">Team Collaborators:</strong>{" "}
              {project.team_members.join(", ")}
            </div>
          )}

          {/* Problem & Solution Breakdown */}
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-red-500/[0.03] border border-red-500/15">
              <h4 className="text-xs font-mono font-semibold text-red-300 uppercase tracking-wider mb-1">
                The Problem Statement
              </h4>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                {project.problem_statement}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-cyan-500/[0.04] border border-cyan-500/20">
              <h4 className="text-xs font-mono font-semibold text-cyan-300 uppercase tracking-wider mb-1">
                Engineered Solution & Approach
              </h4>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Architecture / Workflow Notes */}
          {project.architecture_notes && (
            <div className="p-4 rounded-xl bg-[#06080e] border border-white/[0.08]">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-2">
                <Layers className="w-3.5 h-3.5" />
                <span>Architecture & Workflow Pipeline</span>
              </div>
              <p className="text-xs sm:text-sm font-mono text-zinc-300 leading-relaxed bg-white/[0.02] p-3 rounded border border-white/[0.04]">
                {project.architecture_notes}
              </p>
            </div>
          )}

          {/* Key Features Checklist */}
          {project.features && project.features.length > 0 && (
            <div>
              <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-3">
                Key Technical Features
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-xs text-zinc-300 bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack Chips */}
          <div>
            <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.tech_stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs font-mono rounded-md bg-white/[0.03] text-zinc-300 border border-white/[0.08]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/[0.08] bg-[#07090e]">
          <div className="flex items-center gap-3">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono px-3.5 py-2 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.1] hover:text-white hover:bg-white/[0.08] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>Source Repository</span>
              </a>
            )}

            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono px-3.5 py-2 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/20 hover:text-white transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Deployment</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs text-zinc-400 hover:text-zinc-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
