"use client";

import React, { useEffect } from "react";
import { Achievement } from "@/types/portfolio";
import { X, ExternalLink, Trophy, Calendar, MapPin, Building, ShieldCheck } from "lucide-react";

interface ProofModalProps {
  achievement: Achievement | null;
  onClose: () => void;
}

export default function ProofModal({ achievement, onClose }: ProofModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (achievement) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [achievement, onClose]);

  if (!achievement) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl my-8 rounded-2xl bg-[#090c13] border border-cyan-500/30 shadow-2xl shadow-cyan-950/40 overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-[#07090e]">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/30">
              <Trophy className="w-4 h-4" />
            </span>
            <span className="text-xs font-mono font-semibold text-white">
              Verified Achievement Credential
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
          {/* Achievement Title & Organizer */}
          <div>
            <div className="inline-block text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 mb-2">
              {achievement.status}
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-2">
              {achievement.title}
            </h3>
            <p className="text-zinc-300 text-sm leading-relaxed font-sans">
              {achievement.description}
            </p>
          </div>

          {/* Event Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <Building className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              <div>
                <span className="text-[10px] font-mono text-zinc-500 block">Organizer</span>
                <span>{achievement.organizer}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <Calendar className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              <div>
                <span className="text-[10px] font-mono text-zinc-500 block">Date</span>
                <span>{achievement.event_date}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              <div>
                <span className="text-[10px] font-mono text-zinc-500 block">Location</span>
                <span>{achievement.location}</span>
              </div>
            </div>
          </div>

          {/* Proof / Certificate Viewer */}
          <div className="space-y-2">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Certificate / Proof Artifact</span>
            </span>

            {achievement.proof_url ? (
              <div className="relative rounded-xl overflow-hidden border border-white/[0.08] bg-[#05060a] p-2 flex items-center justify-center">
                {achievement.proof_type === "pdf" ? (
                  <iframe
                    src={achievement.proof_url}
                    className="w-full h-80 rounded-lg"
                    title="Achievement Certificate Document"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={achievement.proof_url}
                    alt={achievement.title}
                    className="w-full max-h-96 object-contain rounded-lg"
                  />
                )}
              </div>
            ) : (
              <div className="p-8 rounded-xl bg-white/[0.02] border border-white/[0.06] text-center text-xs text-zinc-500 font-mono">
                Proof artifact document is on file with event organizers.
              </div>
            )}
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/[0.08] bg-[#07090e]">
          {achievement.external_link ? (
            <a
              href={achievement.external_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono px-4 py-2 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/25 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Official Event Page</span>
            </a>
          ) : (
            <div />
          )}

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
