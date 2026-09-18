"use client";

import React, { useState } from "react";
import { Mail, ArrowUp, Sparkles, Check } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { Profile } from "@/types/portfolio";

interface FooterProps {
  profile: Profile;
}

export default function Footer({ profile }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCopyEmail = () => {
    const emailToCopy = profile.email || "mishalair2408@gmail.com";
    navigator.clipboard.writeText(emailToCopy);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <footer className="relative bg-[#020204] border-t border-white/[0.06] pt-16 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-white/[0.06]">
          {/* Brand info */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400 filter drop-shadow-[0_0_8px_rgba(0,242,254,0.6)]" />
              <span className="font-display font-bold text-lg text-white">
                {profile.name}
              </span>
            </div>
            <p className="text-xs text-zinc-400 font-mono">
              {profile.professional_title} • Aspiring Software Engineer
            </p>
            <p className="text-xs text-zinc-400 font-sans max-w-sm">
              Passionate about exploring ideas, experimenting with modern technologies, and turning concepts into practical solutions.
            </p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-2">
              {profile.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-zinc-400 hover:text-cyan-300 hover:border-cyan-500/30 hover:bg-white/[0.06] transition-colors"
                  title="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              )}
              {profile.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-zinc-400 hover:text-cyan-300 hover:border-cyan-500/30 hover:bg-white/[0.06] transition-colors"
                  title="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              )}
              <div className="relative">
                <button
                  onClick={handleCopyEmail}
                  type="button"
                  className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-zinc-400 hover:text-cyan-300 hover:border-cyan-500/30 hover:bg-white/[0.06] transition-colors cursor-pointer"
                  title="Click to copy email address"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Mail className="w-4 h-4" />
                  )}
                </button>
                {copiedEmail && (
                  <div className="absolute -top-11 left-1/2 -translate-x-1/2 z-30 px-3 py-1 rounded-xl bg-[#090d16] border border-emerald-500/50 text-emerald-300 text-xs font-mono shadow-2xl shadow-black flex items-center gap-1.5 whitespace-nowrap animate-fadeIn">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Email copied!</span>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
              title="Return to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom copyright & tech acknowledgment */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div>
            © {currentYear} {profile.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span>Built with Next.js App Router, TypeScript, Tailwind CSS & Supabase</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
