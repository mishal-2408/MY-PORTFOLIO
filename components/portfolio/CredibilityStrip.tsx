"use client";

import React from "react";
import { Project, Achievement, Experience, Skill } from "@/types/portfolio";
import { Code, Trophy, Briefcase, Cpu } from "lucide-react";

interface CredibilityStripProps {
  projects: Project[];
  achievements: Achievement[];
  experiences: Experience[];
  skills: Skill[];
  className?: string;
}

export default function CredibilityStrip({
  projects,
  achievements,
  experiences,
  skills,
  className = "",
}: CredibilityStripProps) {
  const metrics = [
    {
      label: "Engineered Projects",
      value: `${projects.length}+`,
      subtext: "Distributed & ML systems",
      icon: Code,
    },
    {
      label: "Hackathons & Honors",
      value: `${achievements.length}`,
      subtext: "Verified event rankings",
      icon: Trophy,
    },
    {
      label: "Industry Experience",
      value: `${experiences.length}`,
      subtext: "Engineering internship",
      icon: Briefcase,
    },
    {
      label: "Core Competencies",
      value: `${skills.length}+`,
      subtext: "Technologies & tools",
      icon: Cpu,
    },
  ];

  return (
    <div
      id="credibility"
      className={`relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${className || "mt-6 sm:mt-8 mb-10 sm:mb-12"}`}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6 rounded-2xl bg-[#090b12]/80 border border-white/[0.08] backdrop-blur-xl shadow-2xl shadow-black/80">
        {metrics.map((metric, idx) => {
          const Icon = metric.icon;
          return (
            <div
              key={idx}
              className="flex flex-col items-center sm:items-start text-center sm:text-left p-3 rounded-xl hover:bg-white/[0.03] transition-colors border border-transparent hover:border-white/[0.05]"
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="p-1.5 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                  {metric.value}
                </span>
              </div>
              <span className="text-xs font-semibold text-zinc-300">
                {metric.label}
              </span>
              <span className="text-[11px] text-zinc-500 font-mono">
                {metric.subtext}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
