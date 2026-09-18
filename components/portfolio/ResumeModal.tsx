"use client";

import React, { useEffect } from "react";
import { X, Download, ExternalLink, FileText, CheckCircle2, AlertCircle } from "lucide-react";
import { Profile } from "@/types/portfolio";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: Profile;
}

export default function ResumeModal({ isOpen, onClose, profile }: ResumeModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resumeUrl = profile.active_resume_url || "/resume.pdf";
  const resumeName = profile.active_resume_name || "Mishal_S_Software_Engineer_Resume.pdf";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl my-6 rounded-2xl bg-[#090c13] border border-cyan-500/30 shadow-2xl shadow-cyan-950/40 overflow-hidden flex flex-col h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-[#07090e]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-display font-bold text-white">
                {profile.name} — Technical Resume
              </h3>
              <span className="text-[11px] font-mono text-zinc-400 block -mt-0.5">
                {resumeName}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={resumeUrl}
              download={resumeName}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-xs font-mono hover:bg-cyan-500/25 transition-colors"
              title="Download PDF file"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
            </a>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08] text-xs font-mono hover:bg-white/[0.08] hover:text-white transition-colors"
              title="Open in new browser tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Open New Tab</span>
            </a>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors ml-1"
              aria-label="Close resume viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PDF Viewer Body */}
        <div className="flex-1 bg-[#050609] p-2 sm:p-4 overflow-hidden flex flex-col">
          <div className="flex-1 w-full rounded-xl overflow-hidden border border-white/[0.06] bg-zinc-900 relative flex items-center justify-center">
            <iframe
              src={`${resumeUrl}#toolbar=1&navpanes=0`}
              className="w-full h-full border-0"
              title="Resume PDF Document"
            />
            {/* Fallback overlay if iframe preview fails */}
            <div className="absolute bottom-4 left-4 right-4 bg-[#0a0d16]/95 border border-cyan-500/20 backdrop-blur-md p-3 rounded-xl flex items-center justify-between pointer-events-auto">
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Verified active resume (Managed via Admin CMS)</span>
              </div>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-cyan-300 hover:underline"
              >
                Click here if PDF does not load
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
