"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  FolderGit2,
  Cpu,
  Trophy,
  Briefcase,
  Mail,
  FileText,
  Plus,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  ShieldAlert,
} from "lucide-react";
import {
  fetchProfile,
  fetchProjects,
  fetchSkills,
  fetchAchievements,
  fetchExperiences,
  fetchMessages,
  fetchResumes,
} from "@/lib/data/portfolioStore";
import { isSupabaseConfigured } from "@/lib/supabase/client";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    projects: 0,
    skills: 0,
    achievements: 0,
    experiences: 0,
    messages: 0,
    resumes: 0,
  });
  const [recentProjects, setRecentProjects] = useState<any[]>([]);
  const [unreadMessages, setUnreadMessages] = useState<any[]>([]);
  const [activeResumeName, setActiveResumeName] = useState<string>("");

  useEffect(() => {
    async function loadStats() {
      const [projs, sks, achs, exps, msgs, resms, prof] = await Promise.all([
        fetchProjects(),
        fetchSkills(),
        fetchAchievements(),
        fetchExperiences(),
        fetchMessages(),
        fetchResumes(),
        fetchProfile(),
      ]);

      setStats({
        projects: projs.length,
        skills: sks.length,
        achievements: achs.length,
        experiences: exps.length,
        messages: msgs.length,
        resumes: resms.length,
      });

      setRecentProjects(projs.slice(0, 3));
      setUnreadMessages(msgs.filter((m) => !m.read).slice(0, 3));
      setActiveResumeName(prof.active_resume_name || "None active");
    }

    loadStats();
  }, []);

  const statCards = [
    { label: "Total Projects", count: stats.projects, href: "/admin/projects", icon: FolderGit2, color: "text-cyan-400" },
    { label: "Technical Skills", count: stats.skills, href: "/admin/skills", icon: Cpu, color: "text-blue-400" },
    { label: "Achievements", count: stats.achievements, href: "/admin/achievements", icon: Trophy, color: "text-amber-400" },
    { label: "Work Experience", count: stats.experiences, href: "/admin/experience", icon: Briefcase, color: "text-purple-400" },
    { label: "Contact Inquiries", count: stats.messages, href: "/admin/messages", icon: Mail, color: "text-emerald-400" },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
            Portfolio Command Center
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1">
            Manage your public engineering portfolio, projects, skills, and credentials.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/admin/projects"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 text-xs font-semibold hover:opacity-90 shadow-md shadow-cyan-500/20 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Project</span>
          </Link>
        </div>
      </div>

      {/* System Status Banner */}
      <div className="p-4 rounded-2xl bg-[#07090f] border border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-zinc-300">
            Database Mode:{" "}
            <strong className="text-cyan-400">
              {isSupabaseConfigured ? "Supabase PostgreSQL (Connected)" : "Local Resilient State (Active)"}
            </strong>
          </span>
        </div>
        <span className="text-zinc-500 text-[11px]">
          All edits immediately update the public portfolio
        </span>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="p-4 rounded-2xl bg-[#080a11] border border-white/[0.06] hover:border-cyan-500/30 hover:bg-[#0b0e18] transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <Icon className={`w-4 h-4 ${card.color}`} />
                <ArrowRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
              </div>
              <span className="text-2xl font-display font-bold text-white block">
                {card.count}
              </span>
              <span className="text-xs text-zinc-400 font-sans mt-0.5 block">
                {card.label}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Two Column Layout: Recent Projects & Unread Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <div className="p-6 rounded-2xl bg-[#080a11] border border-white/[0.07]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-display font-semibold text-white">
              Featured & Active Projects
            </h2>
            <Link
              href="/admin/projects"
              className="text-xs font-mono text-cyan-400 hover:underline"
            >
              View All ({stats.projects})
            </Link>
          </div>

          <div className="space-y-3">
            {recentProjects.map((proj) => (
              <div
                key={proj.id}
                className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04] flex items-center justify-between text-xs"
              >
                <div>
                  <h3 className="font-semibold text-zinc-200">{proj.title}</h3>
                  <div className="flex items-center gap-2 mt-1 font-mono text-[11px] text-zinc-500">
                    <span>{proj.category}</span>
                    <span>•</span>
                    <span className="text-cyan-400">{proj.status}</span>
                  </div>
                </div>
                <Link
                  href="/admin/projects"
                  className="text-zinc-500 hover:text-white px-2 py-1"
                >
                  Edit
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Messages */}
        <div className="p-6 rounded-2xl bg-[#080a11] border border-white/[0.07]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-display font-semibold text-white">
              Recent Inquiries Inbox
            </h2>
            <Link
              href="/admin/messages"
              className="text-xs font-mono text-cyan-400 hover:underline"
            >
              View Inbox ({stats.messages})
            </Link>
          </div>

          <div className="space-y-3">
            {unreadMessages.length > 0 ? (
              unreadMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="p-3.5 rounded-xl bg-cyan-500/[0.03] border border-cyan-500/20 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">{msg.sender_name}</span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {msg.created_at.slice(0, 10)}
                    </span>
                  </div>
                  <span className="text-cyan-400 font-mono text-[11px] block mt-0.5">
                    {msg.reason}
                  </span>
                  <p className="text-zinc-400 line-clamp-1 mt-1 font-sans">
                    {msg.message}
                  </p>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-xs text-zinc-500 font-mono">
                Inbox is clean. No unread messages.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick shortcuts / active resume banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-cyan-950/30 to-blue-950/20 border border-cyan-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-300">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block">
              Active Public Resume
            </span>
            <span className="text-sm font-semibold text-white">
              {activeResumeName}
            </span>
          </div>
        </div>
        <Link
          href="/admin/resume"
          className="px-4 py-2 rounded-xl bg-white/[0.06] border border-white/[0.1] text-xs font-mono text-zinc-200 hover:text-white hover:bg-white/[0.1] transition-colors"
        >
          Manage & Upload Resume
        </Link>
      </div>
    </div>
  );
}
