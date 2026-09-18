"use client";

import React, { useState, useMemo } from "react";
import { Skill, SkillCategory } from "@/types/portfolio";
import { Search, Sparkles, Code, Server, Brain, Database, Wrench, Users, ArrowLeft, ArrowRight } from "lucide-react";

interface SkillsSectionProps {
  skills: Skill[];
  onNext?: () => void;
  onPrev?: () => void;
}

export default function SkillsSection({ skills, onNext, onPrev }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories: { label: string; value: string; icon: React.ElementType }[] = [
    { label: "All Skills", value: "All", icon: Sparkles },
    { label: "Languages", value: "Languages", icon: Code },
    { label: "Web & Backend", value: "Web & Backend", icon: Server },
    { label: "AI & ML", value: "AI/ML & Data Engineering", icon: Brain },
    { label: "Databases & Cloud", value: "Databases & Cloud", icon: Database },
    { label: "DevOps & Tools", value: "Tools & DevOps", icon: Wrench },
    { label: "Professional", value: "Professional Competencies", icon: Users },
  ];

  const filteredSkills = useMemo(() => {
    return skills.filter((skill) => {
      const matchesCategory =
        selectedCategory === "All" || skill.category === selectedCategory;
      const matchesSearch =
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (skill.description &&
          skill.description.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [skills, selectedCategory, searchQuery]);

  const levelColorMap = {
    Advanced: "text-cyan-300 border-cyan-500/30 bg-cyan-500/10",
    Proficient: "text-blue-300 border-blue-500/30 bg-blue-500/10",
    Foundational: "text-zinc-400 border-zinc-700 bg-zinc-800/40",
  };

  return (
    <section id="skills" className="py-24 relative bg-[#030305] border-t border-white/[0.04]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>02 // Technical Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Skills & Stack
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-xl mt-2 font-sans">
              Comprehensive technical proficiencies acquired through coursework, production projects, and continuous experimentation.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search skill (e.g. Python, Docker)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white/[0.03] border border-white/[0.08] focus:border-cyan-500/50 rounded-xl text-xs sm:text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 transition-all font-sans"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 pb-6 overflow-x-auto no-scrollbar mb-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                type="button"
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                  isSelected
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-sm shadow-cyan-500/15"
                    : "bg-white/[0.03] text-zinc-400 border border-white/[0.06] hover:bg-white/[0.06] hover:text-zinc-200"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? "text-cyan-400" : "text-zinc-500"}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {filteredSkills.map((skill) => {
            const levelClass =
              levelColorMap[skill.proficiency_level || "Proficient"] ||
              "text-zinc-300 border-white/[0.08] bg-white/[0.02]";

            return (
              <div
                key={skill.id}
                className="group relative p-4 rounded-xl bg-[#080a11] border border-white/[0.06] hover:border-cyan-500/40 hover:bg-[#0c0f18] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-1 mb-2">
                    <span className="font-mono text-xs font-semibold text-zinc-200 group-hover:text-cyan-300 transition-colors">
                      {skill.name}
                    </span>
                    {skill.featured && (
                      <span className="text-[10px] text-cyan-400 font-mono" title="Core competency">
                        ★
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-zinc-500 block truncate font-sans">
                    {skill.category}
                  </span>
                </div>

                {skill.proficiency_level && (
                  <div className="mt-3 pt-2 border-t border-white/[0.04] flex items-center justify-between">
                    <span
                      className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${levelClass}`}
                    >
                      {skill.proficiency_level}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {filteredSkills.length === 0 && (
          <div className="py-12 text-center text-zinc-500 text-sm font-mono">
            No technical skills found matching &ldquo;{searchQuery}&rdquo;.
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
                <span>← Back: About</span>
              </button>
            ) : <div />}

            {onNext && (
              <button
                onClick={onNext}
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 font-bold text-sm hover:shadow-[0_0_20px_rgba(0,242,254,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Next: Featured Projects</span>
                <ArrowRight className="w-4 h-4 text-zinc-950" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
