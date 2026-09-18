"use client";

import React, { useState, useEffect } from "react";
import { Experience } from "@/types/portfolio";
import {
  fetchExperiences,
  saveExperience,
  deleteExperience,
} from "@/lib/data/portfolioStore";
import { Plus, Edit2, Trash2, Briefcase, Calendar, MapPin, X } from "lucide-react";

export default function AdminExperiencePage() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [current, setCurrent] = useState<Partial<Experience>>({});
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    fetchExperiences().then(setExperiences);
  }, []);

  const handleOpenAdd = () => {
    setCurrent({
      id: `exp-${Date.now()}`,
      company: "",
      role: "Software Engineering Intern",
      type: "Internship",
      start_date: "June 2024",
      end_date: "August 2024",
      currently_working: false,
      location: "Remote / Hybrid",
      description: "",
      responsibilities: [],
      technologies: [],
      company_website: "",
      display_order: experiences.length + 1,
    });
    setIsEditing(true);
  };

  const handleOpenEdit = (item: Experience) => {
    setCurrent({ ...item });
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!current.company || !current.role) return;

    const saved = await saveExperience(current as Experience);
    setExperiences(saved);
    setIsEditing(false);
  };

  const handleDelete = async (id: string) => {
    const remaining = await deleteExperience(id);
    setExperiences(remaining);
    setDeleteConfirmId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
            Work Experience Manager
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1">
            Manage industry software engineering internships and career trajectory entries.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-zinc-950 font-semibold text-xs hover:bg-cyan-400 transition-colors shadow-md shadow-cyan-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>Add Experience</span>
        </button>
      </div>

      {/* Experience List */}
      <div className="space-y-3">
        {experiences.map((item) => (
          <div
            key={item.id}
            className="p-4 sm:p-5 rounded-2xl bg-[#080a11] border border-white/[0.06] flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                  {item.type}
                </span>
                <span className="text-[11px] font-mono text-zinc-400">
                  {item.start_date} – {item.currently_working ? "Present" : item.end_date}
                </span>
                <span className="text-[11px] font-mono text-zinc-500">
                  {item.location}
                </span>
              </div>
              <h3 className="text-base font-display font-semibold text-white">
                {item.role} @ <span className="text-cyan-400 font-mono">{item.company}</span>
              </h3>
              <p className="text-xs text-zinc-400 font-sans line-clamp-1">
                {item.description}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleOpenEdit(item)}
                className="p-2 rounded-lg bg-white/[0.03] text-zinc-400 hover:text-cyan-300 transition-colors"
                title="Edit Experience"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDeleteConfirmId(item.id)}
                className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                title="Delete Experience"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-sm p-6 rounded-2xl bg-[#0b0e18] border border-red-500/30 text-center space-y-4">
            <h3 className="text-base font-display font-bold text-white">
              Delete Experience Entry?
            </h3>
            <p className="text-xs text-zinc-400 font-sans">
              This work experience record will be permanently deleted from your portfolio.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl text-xs font-mono text-zinc-400 bg-white/[0.04]"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-2 rounded-xl text-xs font-mono text-white bg-red-600 hover:bg-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Experience Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="w-full max-w-xl my-8 p-6 sm:p-8 rounded-2xl bg-[#0a0d16] border border-cyan-500/30 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <h2 className="text-base font-display font-bold text-white">
                {current.id ? "Edit Experience Entry" : "Add Experience Entry"}
              </h2>
              <button
                onClick={() => setIsEditing(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nexus AI Labs"
                    value={current.company || ""}
                    onChange={(e) => setCurrent({ ...current, company: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Role Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Software Engineering Intern"
                    value={current.role || ""}
                    onChange={(e) => setCurrent({ ...current, role: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Role Type *
                  </label>
                  <select
                    value={current.type || "Internship"}
                    onChange={(e) =>
                      setCurrent({ ...current, type: e.target.value as "Internship" | "Full-time" })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#080a11] border border-white/[0.08] text-sm text-zinc-200"
                  >
                    <option value="Internship">Internship</option>
                    <option value="Full-time">Full-time Role</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    placeholder="Remote / Hybrid"
                    value={current.location || ""}
                    onChange={(e) => setCurrent({ ...current, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Start Date
                  </label>
                  <input
                    type="text"
                    placeholder="June 2024"
                    value={current.start_date || ""}
                    onChange={(e) => setCurrent({ ...current, start_date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    End Date
                  </label>
                  <input
                    type="text"
                    placeholder="August 2024 or Present"
                    value={current.end_date || ""}
                    onChange={(e) => setCurrent({ ...current, end_date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-300 mb-1">
                  High-level Summary
                </label>
                <textarea
                  rows={2}
                  placeholder="Summary of engineering focus and impact at the organization..."
                  value={current.description || ""}
                  onChange={(e) => setCurrent({ ...current, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-300 mb-1">
                  Key Responsibilities (One per line)
                </label>
                <textarea
                  rows={3}
                  placeholder="Built asynchronous document workers using Celery and Redis&#10;Optimized REST endpoints and Pydantic schemas"
                  value={current.responsibilities?.join("\n") || ""}
                  onChange={(e) =>
                    setCurrent({
                      ...current,
                      responsibilities: e.target.value.split("\n").filter(Boolean),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-300 mb-1">
                  Technologies (Comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="Python, FastAPI, Redis, Docker"
                  value={current.technologies?.join(", ") || ""}
                  onChange={(e) =>
                    setCurrent({
                      ...current,
                      technologies: e.target.value.split(",").map((t) => t.trim()).filter(Boolean),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-xl text-xs font-mono text-zinc-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 text-zinc-950 font-semibold text-xs hover:bg-cyan-400"
                >
                  Save Experience
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
