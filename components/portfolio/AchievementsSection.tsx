"use client";

import React, { useState } from "react";
import { Achievement } from "@/types/portfolio";
import { Trophy, Award, Medal, Calendar, MapPin, Building, ExternalLink, ShieldCheck, FileCheck, ArrowLeft, ArrowRight } from "lucide-react";
import ProofModal from "./ProofModal";

interface AchievementsSectionProps {
  achievements: Achievement[];
  onNext?: () => void;
  onPrev?: () => void;
}

export default function AchievementsSection({ achievements, onNext, onPrev }: AchievementsSectionProps) {
  const [activeAchievement, setActiveAchievement] = useState<Achievement | null>(null);

  const statusBadgeMap: Record<string, { label: string; style: string; icon: React.ElementType }> = {
    Winner: {
      label: "Winner 🏆",
      style: "text-amber-300 border-amber-500/30 bg-amber-500/10",
      icon: Trophy,
    },
    Finalist: {
      label: "Finalist 🥈",
      style: "text-cyan-300 border-cyan-500/30 bg-cyan-500/10",
      icon: Medal,
    },
    "Runner-up": {
      label: "Runner-Up 🥉",
      style: "text-blue-300 border-blue-500/30 bg-blue-500/10",
      icon: Award,
    },
    Participant: {
      label: "Participant",
      style: "text-zinc-400 border-zinc-700 bg-zinc-800/40",
      icon: Award,
    },
  };

  return (
    <section id="achievements" className="py-24 relative bg-[#030305] border-t border-white/[0.04]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider uppercase mb-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>04 // Verified Honors & Recognition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Hackathons & Achievements
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mt-2 font-sans">
            Competitive hackathons, algorithmic tournaments, and verified milestones demonstrating problem-solving under strict constraints.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item) => {
            const badge = statusBadgeMap[item.status] || {
              label: item.status,
              style: "text-zinc-300 border-white/[0.08] bg-white/[0.02]",
              icon: Award,
            };
            const BadgeIcon = badge.icon;

            return (
              <div
                key={item.id}
                className="group p-6 rounded-2xl bg-[#080a11] border border-white/[0.07] hover:border-cyan-500/30 hover:bg-[#0c0f18] transition-all duration-300 flex flex-col justify-between shadow-lg shadow-black/40"
              >
                <div>
                  {/* Status & Date */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md border ${badge.style}`}
                    >
                      <BadgeIcon className="w-3.5 h-3.5" />
                      <span>{badge.label}</span>
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500">
                      {item.event_date}
                    </span>
                  </div>

                  {/* Title & Event */}
                  <h3 className="text-lg font-display font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                    {item.title}
                  </h3>

                  <div className="space-y-1 mb-4 text-xs text-zinc-400 font-sans">
                    <div className="flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0" />
                      <span className="truncate">{item.organizer}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0" />
                      <span className="truncate">{item.location}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Proof Viewer Action */}
                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <button
                    onClick={() => setActiveAchievement(item)}
                    type="button"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 hover:underline transition-colors"
                  >
                    <FileCheck className="w-3.5 h-3.5 text-cyan-400" />
                    <span>View Proof & Details</span>
                  </button>

                  {item.external_link && (
                    <a
                      href={item.external_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 text-zinc-500 hover:text-white transition-colors"
                      title="External Link"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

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
                <span>← Back: Projects</span>
              </button>
            ) : <div />}

            {onNext && (
              <button
                onClick={onNext}
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 font-bold text-sm hover:shadow-[0_0_20px_rgba(0,242,254,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Next: Work Experience</span>
                <ArrowRight className="w-4 h-4 text-zinc-950" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Proof Modal */}
      <ProofModal
        achievement={activeAchievement}
        onClose={() => setActiveAchievement(null)}
      />
    </section>
  );
}
