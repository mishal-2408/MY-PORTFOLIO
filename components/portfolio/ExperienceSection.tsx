"use client";

import React, { useState } from "react";
import { Experience } from "@/types/portfolio";
import { Briefcase, Calendar, MapPin, ExternalLink, CheckCircle2, Clock, ArrowLeft, ArrowRight } from "lucide-react";

interface ExperienceSectionProps {
  experiences: Experience[];
  showFulltimePlaceholder?: boolean;
  onNext?: () => void;
  onPrev?: () => void;
}

export default function ExperienceSection({
  experiences,
  showFulltimePlaceholder = true,
  onNext,
  onPrev,
}: ExperienceSectionProps) {
  const [activeTab, setActiveTab] = useState<"internships" | "fulltime">("internships");

  const internships = experiences.filter((e) => e.type === "Internship");
  const fulltimeRoles = experiences.filter((e) => e.type === "Full-time");

  return (
    <section id="experience" className="py-24 relative bg-[#030305] border-t border-white/[0.04]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider uppercase mb-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>05 // Professional Trajectory</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Work Experience
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mt-2 font-sans">
            Hands-on engineering contributions in industry environments focusing on backend resilience, AI workflows, and API architectures.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 border-b border-white/[0.08] pb-3 mb-10">
          <button
            onClick={() => setActiveTab("internships")}
            type="button"
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeTab === "internships"
                ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Engineering Internships ({internships.length})
          </button>
          <button
            onClick={() => setActiveTab("fulltime")}
            type="button"
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeTab === "fulltime"
                ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Full-Time Experience ({fulltimeRoles.length})
          </button>
        </div>

        {/* Timeline View: Internships */}
        {activeTab === "internships" && (
          <div className="relative border-l border-white/[0.08] ml-4 sm:ml-6 space-y-12">
            {internships.map((exp) => (
              <div key={exp.id} className="relative pl-6 sm:pl-8 group">
                {/* Timeline node icon */}
                <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-[#080a11] border border-cyan-500/50 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400 transition-all shadow-md shadow-cyan-950/40">
                  <Briefcase className="w-3.5 h-3.5" />
                </div>

                <div className="p-6 sm:p-7 rounded-2xl bg-[#080a11] border border-white/[0.07] hover:border-cyan-500/30 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-cyan-400 font-mono text-sm mt-0.5">
                        <span>{exp.company}</span>
                        {exp.company_website && (
                          <a
                            href={exp.company_website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-zinc-500 hover:text-cyan-300"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end text-xs font-mono text-zinc-400">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                        <span>
                          {exp.start_date} – {exp.currently_working ? "Present" : exp.end_date}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-zinc-500 mt-1">
                        <MapPin className="w-3 h-3" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans mb-4">
                    {exp.description}
                  </p>

                  {/* Responsibilities list */}
                  {exp.responsibilities && exp.responsibilities.length > 0 && (
                    <div className="space-y-2 mb-5">
                      {exp.responsibilities.map((resp, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                          <span className="font-sans leading-relaxed">{resp}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tech stack chips */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-white/[0.03] text-zinc-300 border border-white/[0.08]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab View: Full-Time Experience */}
        {activeTab === "fulltime" && (
          <div>
            {fulltimeRoles.length > 0 ? (
              <div className="relative border-l border-white/[0.08] ml-4 sm:ml-6 space-y-12">
                {fulltimeRoles.map((exp) => (
                  <div key={exp.id} className="relative pl-6 sm:pl-8 group">
                    <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-[#080a11] border border-cyan-500/50 flex items-center justify-center text-cyan-400">
                      <Briefcase className="w-3.5 h-3.5" />
                    </div>
                    <div className="p-6 rounded-2xl bg-[#080a11] border border-white/[0.07]">
                      <h3 className="text-xl font-display font-bold text-white">{exp.role}</h3>
                      <p className="text-cyan-400 font-mono text-sm">{exp.company}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-10 rounded-2xl bg-[#080a11] border border-white/[0.06] text-center max-w-xl mx-auto">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-display font-semibold text-white mb-2">
                  Full-Time Software Engineering Roles
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed mb-6">
                  Currently a 3rd-year engineering student graduating in 2026. Available for pre-placement offers (PPOs) and graduating entry-level software engineering positions starting 2026.
                </p>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  <span>Target Graduation: Class of 2026</span>
                </div>
              </div>
            )}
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
                <span>← Back: Achievements</span>
              </button>
            ) : <div />}

            {onNext && (
              <button
                onClick={onNext}
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 font-bold text-sm hover:shadow-[0_0_20px_rgba(0,242,254,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Next: Initiate Contact</span>
                <ArrowRight className="w-4 h-4 text-zinc-950" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
