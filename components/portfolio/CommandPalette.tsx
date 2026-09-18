"use client";

import React, { useState, useEffect, useRef } from "react";
import { Search, Command, FileText, Mail, ExternalLink, ArrowRight, X } from "lucide-react";
import { Profile } from "@/types/portfolio";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  profile: Profile;
  onResumeClick: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  profile,
  onResumeClick,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = [
    {
      id: "about",
      title: "Navigate to About / Executive Summary",
      category: "Navigation",
      action: () => {
        window.location.hash = "about";
        onClose();
      },
    },
    {
      id: "skills",
      title: "Navigate to Technical Skills",
      category: "Navigation",
      action: () => {
        window.location.hash = "skills";
        onClose();
      },
    },
    {
      id: "projects",
      title: "Navigate to Projects Showcase",
      category: "Navigation",
      action: () => {
        window.location.hash = "projects";
        onClose();
      },
    },
    {
      id: "achievements",
      title: "Navigate to Hackathons & Achievements",
      category: "Navigation",
      action: () => {
        window.location.hash = "achievements";
        onClose();
      },
    },
    {
      id: "experience",
      title: "Navigate to Work Experience",
      category: "Navigation",
      action: () => {
        window.location.hash = "experience";
        onClose();
      },
    },
    {
      id: "contact",
      title: "Navigate to Contact Transmission Form",
      category: "Navigation",
      action: () => {
        window.location.hash = "contact";
        onClose();
      },
    },
    {
      id: "resume",
      title: "Open Active Engineering Resume (PDF)",
      category: "Documents",
      action: () => {
        onClose();
        onResumeClick();
      },
    },
    {
      id: "github",
      title: "Open GitHub Profile",
      category: "External",
      action: () => {
        window.open(profile.github_url, "_blank");
        onClose();
      },
    },
    {
      id: "linkedin",
      title: "Open LinkedIn Profile",
      category: "External",
      action: () => {
        window.open(profile.linkedin_url, "_blank");
        onClose();
      },
    },
  ];

  const filteredActions = actions.filter((act) =>
    act.title.toLowerCase().includes(query.toLowerCase()) ||
    act.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle palette on Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        isOpen ? onClose() : null;
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
      if (isOpen) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % (filteredActions.length || 1));
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + filteredActions.length) % (filteredActions.length || 1));
        } else if (e.key === "Enter" && filteredActions[selectedIndex]) {
          e.preventDefault();
          filteredActions[selectedIndex].action();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, filteredActions, selectedIndex]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/80 backdrop-blur-sm">
      <div
        className="w-full max-w-xl rounded-2xl bg-[#090b12] border border-cyan-500/30 shadow-2xl shadow-cyan-950/40 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/[0.08] bg-[#06080e]">
          <Search className="w-4 h-4 text-cyan-400 mr-2.5 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or navigate to section..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none font-sans"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md text-zinc-500 hover:text-zinc-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command list */}
        <div className="max-h-72 overflow-y-auto p-2">
          {filteredActions.map((action, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <div
                key={action.id}
                onClick={action.action}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer text-xs font-sans transition-colors ${
                  isSelected
                    ? "bg-cyan-500/15 text-cyan-200 border border-cyan-500/30"
                    : "text-zinc-300 hover:bg-white/[0.03]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/[0.04] text-zinc-400">
                    {action.category}
                  </span>
                  <span className="font-medium">{action.title}</span>
                </div>
                <ArrowRight className={`w-3.5 h-3.5 ${isSelected ? "text-cyan-400" : "text-zinc-600"}`} />
              </div>
            );
          })}

          {filteredActions.length === 0 && (
            <div className="py-8 text-center text-xs text-zinc-500 font-mono">
              No matching commands.
            </div>
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="flex items-center justify-between px-4 py-2 border-t border-white/[0.06] bg-[#06080e] text-[10px] font-mono text-zinc-500">
          <span>Navigate: ↑ ↓</span>
          <span>Execute: Enter</span>
          <span>Close: Esc</span>
        </div>
      </div>
    </div>
  );
}
