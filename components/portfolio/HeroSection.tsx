"use client";

import React, { useState } from "react";
import { Mail, Check, ArrowRight, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import AntigravityCanvas from "@/components/canvas/AntigravityCanvas";
import { Profile } from "@/types/portfolio";

interface HeroSectionProps {
  profile: Profile;
  onGetStarted: () => void;
  onResumeClick: () => void;
}

export default function HeroSection({
  profile,
  onGetStarted,
  onResumeClick,
}: HeroSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const emailToUse = profile.email || "mishalair2408@gmail.com";
  const githubToUse = profile.github_url || "https://github.com/mishal-2408";
  const linkedinToUse = profile.linkedin_url || "https://www.linkedin.com/in/mishal-s-355a6a317";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailToUse);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-[#030305]"
    >
      {/* Interactive Black Hole & Gravitational Particle Simulation filling screen */}
      <AntigravityCanvas />

      {/* Subtle background radial atmospheric glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-br from-cyan-500/15 via-blue-600/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-[400px] h-[400px] bg-indigo-900/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-20 left-10 w-[350px] h-[350px] bg-cyan-900/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Name and Salutation — Clean and uninterrupted at the top */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-bold tracking-tight text-white max-w-4xl leading-[1.1] mb-5">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-white via-zinc-100 to-cyan-300 bg-clip-text text-transparent">
            {profile.name || "Mishal S"}
          </span>
        </h1>

        {/* Academic & Professional Specialization (Item 3 in feedback) */}
        <div className="flex flex-col items-center justify-center gap-1.5 mb-6">
          <div className="text-lg sm:text-2xl font-semibold text-cyan-400 font-mono tracking-wide">
            Pursuing B.Tech AI &amp; ML{" "}
            <span className="text-zinc-400 text-base sm:text-lg font-normal font-sans">
              (Pre-Final Year)
            </span>
          </div>
          <div className="text-base sm:text-xl text-zinc-300 font-medium tracking-tight">
            Aspiring Software Engineer
          </div>
        </div>

        {/* Positioning Statement — One by One Line Presentation */}
        <div className="flex flex-col items-center gap-2 max-w-2xl mx-auto mb-10 text-center">
          <p className="text-sm sm:text-base text-zinc-400 font-sans leading-relaxed">
            Curious by nature, I love exploring ideas and turning them into working solutions.
          </p>
          <p className="text-sm sm:text-base text-zinc-400 font-sans leading-relaxed">
            I learn best by building, breaking, experimenting, and building again.
          </p>
          <p className="text-sm sm:text-base text-zinc-400 font-sans leading-relaxed">
            Each project gives me a chance to solve new problems and discover better ways to create.
          </p>
          <div className="pt-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 font-mono text-xs sm:text-sm font-medium tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span>Always learning. Always building. Always moving forward.</span>
            </span>
          </div>
        </div>

        {/* Primary Action Button: "Get Started" (Item 4 in feedback) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 w-full max-w-sm">
          <button
            onClick={onGetStarted}
            type="button"
            className="w-full sm:w-auto min-w-[200px] inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 text-zinc-950 font-bold text-base hover:shadow-[0_0_30px_rgba(0,242,254,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 group cursor-pointer"
          >
            <span>Get Started</span>
            <ArrowRight className="w-5 h-5 text-zinc-950 group-hover:translate-x-1.5 transition-transform duration-200" />
          </button>
        </div>

        {/* Verified Social Links (Item 5 in feedback) */}
        <div className="flex items-center justify-center gap-3 mb-10 text-zinc-400">
          <a
            href={githubToUse}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-300 hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-white/[0.08] transition-all duration-200 group shadow-sm"
            title="GitHub: https://github.com/mishal-2408"
          >
            <GithubIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </a>

          <a
            href={linkedinToUse}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-300 hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-white/[0.08] transition-all duration-200 group shadow-sm"
            title="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </a>

          <div className="relative">
            <button
              onClick={handleCopyEmail}
              type="button"
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-300 hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-white/[0.08] transition-all duration-200 text-xs font-mono group cursor-pointer shadow-sm"
              title="Click to copy email address"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300">Email Copied!</span>
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4 text-zinc-400 group-hover:text-cyan-400 transition-colors" />
                  <span>{emailToUse}</span>
                </>
              )}
            </button>

            {/* Pop-up indicator when touched/clicked */}
            {copiedEmail && (
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-xl bg-[#090d16] border border-emerald-500/50 text-emerald-300 text-xs font-mono shadow-2xl shadow-black flex items-center gap-2 animate-fadeIn whitespace-nowrap">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>Email address copied!</span>
              </div>
            )}
          </div>
        </div>

        {/* Availability Status Pill (Item 2 in feedback — Cleanly positioned at bottom) */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono backdrop-blur-md shadow-lg shadow-cyan-950/50">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <span>Ready to avail the internship opportunity</span>
        </div>

      </div>
    </section>
  );
}
