"use client";

import React, { useState, useEffect } from "react";
import { ResumeRecord, Profile } from "@/types/portfolio";
import {
  fetchResumes,
  saveResume,
  deleteResume,
  fetchProfile,
  saveProfile,
} from "@/lib/data/portfolioStore";
import { FileText, CheckCircle2, Upload, Trash2, ExternalLink, Plus, X, Download } from "lucide-react";

export default function AdminResumePage() {
  const [resumes, setResumes] = useState<ResumeRecord[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newResume, setNewResume] = useState<Partial<ResumeRecord>>({
    title: "",
    file_url: "",
    file_name: "",
    file_size: "185 KB",
    is_active: false,
  });

  useEffect(() => {
    fetchResumes().then(setResumes);
    fetchProfile().then(setProfile);
  }, []);

  const handleSetActive = async (resume: ResumeRecord) => {
    const updated = await saveResume({ ...resume, is_active: true });
    setResumes(updated);
    if (profile) {
      setProfile({
        ...profile,
        active_resume_url: resume.file_url,
        active_resume_name: resume.file_name,
      });
    }
  };

  const handleSaveNew = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newResume.title || !newResume.file_url) return;

    const record: ResumeRecord = {
      id: `res-${Date.now()}`,
      title: newResume.title,
      file_url: newResume.file_url,
      file_name: newResume.file_name || `${newResume.title.replace(/\s+/g, "_")}.pdf`,
      file_size: newResume.file_size || "200 KB",
      upload_date: new Date().toISOString().slice(0, 10),
      is_active: Boolean(newResume.is_active),
    };

    const updated = await saveResume(record);
    setResumes(updated);
    setIsAdding(false);
    setNewResume({
      title: "",
      file_url: "",
      file_name: "",
      file_size: "185 KB",
      is_active: false,
    });
  };

  const handleDelete = async (id: string) => {
    const updated = await deleteResume(id);
    setResumes(updated);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
            Resume Manager
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1">
            Upload new revisions, switch the active public resume, and preview PDF files.
          </p>
        </div>

        <button
          onClick={() => setIsAdding(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-zinc-950 font-semibold text-xs hover:bg-cyan-400 transition-colors shadow-md shadow-cyan-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>Upload / Add Resume</span>
        </button>
      </div>

      {/* Active Resume Showcase */}
      {profile && (
        <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-950/30 to-blue-950/20 border border-cyan-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-cyan-500/20 text-cyan-300">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                  Currently Active on Public Site
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                  <CheckCircle2 className="w-3 h-3" />
                  Live
                </span>
              </div>
              <h2 className="text-base font-display font-bold text-white mt-1">
                {profile.active_resume_name || "Mishal_S_Software_Engineering_Resume.pdf"}
              </h2>
              <span className="text-xs text-zinc-400 font-mono truncate block max-w-md">
                {profile.active_resume_url || "/resume.pdf"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.active_resume_url || "/resume.pdf"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.05] border border-white/[0.08] text-xs font-mono text-zinc-200 hover:text-white hover:bg-white/[0.08] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Preview PDF</span>
            </a>
          </div>
        </div>
      )}

      {/* Resume Records List */}
      <div className="space-y-3">
        <h2 className="text-sm font-mono text-zinc-400 uppercase tracking-wider">
          All Stored Resume Versions
        </h2>

        {resumes.map((item) => (
          <div
            key={item.id}
            className={`p-4 sm:p-5 rounded-2xl bg-[#080a11] border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              item.is_active ? "border-cyan-500/40 bg-[#0c0f1a]" : "border-white/[0.06]"
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-display font-semibold text-white">
                  {item.title}
                </span>
                {item.is_active && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                    Active
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 text-xs font-mono text-zinc-500">
                <span>{item.file_name}</span>
                <span>•</span>
                <span>{item.file_size}</span>
                <span>•</span>
                <span>Uploaded {item.upload_date}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {!item.is_active && (
                <button
                  onClick={() => handleSetActive(item)}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-mono hover:bg-cyan-500/20 transition-colors"
                >
                  Set as Active
                </button>
              )}

              <a
                href={item.file_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/[0.03] text-zinc-400 hover:text-white"
                title="Preview"
              >
                <ExternalLink className="w-4 h-4" />
              </a>

              {!item.is_active && (
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Resume Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="w-full max-w-md p-6 rounded-2xl bg-[#0a0d16] border border-cyan-500/30 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <h2 className="text-base font-display font-bold text-white">
                Add New Resume Version
              </h2>
              <button
                onClick={() => setIsAdding(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNew} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-zinc-300 mb-1">
                  Resume Title / Version Label *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Mishal S — SWE Resume (Q3 2025)"
                  value={newResume.title || ""}
                  onChange={(e) => setNewResume({ ...newResume, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-300 mb-1">
                  File URL or Storage Link (PDF) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="https://.../resume.pdf or /resume.pdf"
                  value={newResume.file_url || ""}
                  onChange={(e) => setNewResume({ ...newResume, file_url: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Filename
                  </label>
                  <input
                    type="text"
                    placeholder="Mishal_S_Resume.pdf"
                    value={newResume.file_name || ""}
                    onChange={(e) => setNewResume({ ...newResume, file_name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    File Size
                  </label>
                  <input
                    type="text"
                    placeholder="195 KB"
                    value={newResume.file_size || ""}
                    onChange={(e) => setNewResume({ ...newResume, file_size: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="active-resume-check"
                  checked={Boolean(newResume.is_active)}
                  onChange={(e) => setNewResume({ ...newResume, is_active: e.target.checked })}
                  className="rounded border-zinc-700 text-cyan-500 focus:ring-cyan-500"
                />
                <label htmlFor="active-resume-check" className="text-xs font-mono text-zinc-300">
                  Immediately set as active public resume
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 rounded-xl text-xs font-mono text-zinc-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 text-zinc-950 font-semibold text-xs hover:bg-cyan-400"
                >
                  Save Resume Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
