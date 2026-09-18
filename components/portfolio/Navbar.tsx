"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FileText, Menu, X, Sparkles, Shield, Command } from "lucide-react";
import { Profile } from "@/types/portfolio";

interface NavbarProps {
  profile: Profile;
  activeSection?: string;
  onSelectSection?: (sectionId: string) => void;
  onResumeClick: () => void;
  onCommandPaletteClick: () => void;
}

export default function Navbar({
  profile,
  activeSection = "hero",
  onSelectSection,
  onResumeClick,
  onCommandPaletteClick,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { num: "01", label: "Home", id: "hero" },
    { num: "02", label: "About", id: "about" },
    { num: "03", label: "Skills", id: "skills" },
    { num: "04", label: "Projects", id: "projects" },
    { num: "05", label: "Awards", id: "achievements" },
    { num: "06", label: "Experience", id: "experience" },
    { num: "07", label: "Contact", id: "contact" },
  ];

  const handleNavClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (onSelectSection) {
      onSelectSection(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#030305]/90 backdrop-blur-md border-b border-white/[0.07] py-3 shadow-2xl shadow-black/80"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo / Brand Identity — Clean Unboxed Emblem & Crisp Bold Name */}
        <button
          onClick={(e) => handleNavClick("hero", e)}
          className="group flex items-center gap-2.5 text-white focus:outline-none text-left cursor-pointer"
        >
          <Sparkles className="w-5 h-5 text-cyan-400 filter drop-shadow-[0_0_10px_rgba(0,242,254,0.7)] group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" />
          <span className="font-display font-bold tracking-tight text-lg sm:text-xl text-white group-hover:text-cyan-300 transition-colors">
            {profile.name || "MISHAL S"}
          </span>
        </button>

        {/* Desktop Stage Navigation (Replaces old navbar 1 with numbered flow 2) */}
        <nav className="hidden md:flex items-center gap-1 bg-[#090c15]/80 border border-white/[0.08] px-3 py-1.5 rounded-full backdrop-blur-md shadow-lg shadow-black/40">
          {navLinks.map((link, index) => {
            const isActive = activeSection === link.id;
            return (
              <React.Fragment key={link.id}>
                <button
                  onClick={(e) => handleNavClick(link.id, e)}
                  type="button"
                  className={`px-2.5 py-1 text-[11px] font-mono rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? "text-cyan-300 font-bold bg-cyan-500/20 border border-cyan-500/40 shadow-sm shadow-cyan-500/25"
                      : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.05]"
                  }`}
                >
                  <span className={isActive ? "text-cyan-300" : "text-zinc-500"}>
                    {link.num}
                  </span>
                  <span>{link.label}</span>
                </button>
                {index < navLinks.length - 1 && (
                  <span className="text-zinc-700 text-[10px] select-none">›</span>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* Action Controls (Resume + Admin option) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* View Resume Button */}
          <button
            id="view-resume-btn-nav"
            onClick={onResumeClick}
            type="button"
            className="flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20 border border-cyan-400/40 text-cyan-300 hover:text-white hover:border-cyan-300 hover:bg-cyan-500/30 transition-all duration-200 shadow-sm shadow-cyan-500/15 group cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">View Resume</span>
            <span className="sm:hidden">Resume</span>
          </button>

          {/* Admin Option Button (Top-Right Corner) */}
          <Link
            href="/admin/login"
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-zinc-300 hover:text-cyan-300 hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all duration-200 shadow-sm"
            title="Admin Portal Access"
          >
            <Shield className="w-3.5 h-3.5 text-cyan-400" />
            <span>Admin</span>
          </Link>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
            className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] border border-white/[0.06]"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#07080d]/95 backdrop-blur-xl border-b border-white/[0.08] px-4 pt-3 pb-6 space-y-2 mt-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={(e) => handleNavClick(link.id, e)}
              className={`w-full text-left px-3 py-2 text-xs font-mono rounded-md transition-colors flex items-center gap-2.5 ${
                activeSection === link.id
                  ? "text-cyan-300 bg-cyan-500/15 border border-cyan-500/30 font-semibold"
                  : "text-zinc-300 hover:text-cyan-300 hover:bg-white/[0.05]"
              }`}
            >
              <span className="text-zinc-500 text-[10px]">{link.num}</span>
              <span>{link.label}</span>
            </button>
          ))}
          <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onCommandPaletteClick();
              }}
              className="flex items-center gap-2 text-xs text-zinc-400 hover:text-cyan-300"
            >
              <Command className="w-4 h-4 text-cyan-400" />
              <span>Command Palette (⌘K)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
