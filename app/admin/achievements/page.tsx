"use client";

import React, { useState, useEffect } from "react";
import { Achievement, AchievementStatus } from "@/types/portfolio";
import {
  fetchAchievements,
  saveAchievement,
  deleteAchievement,
} from "@/lib/data/portfolioStore";
import { Plus, Edit2, Trash2, Trophy, Star, ExternalLink, X, ShieldCheck, Upload } from "lucide-react";

export default function AdminAchievementsPage() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [current, setCurrent] = useState<Partial<Achievement>>({});
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    fetchAchievements().then(setAchievements);
  }, []);

  const handleOpenAdd = () => {
    setCurrent({
      id: `ach-${Date.now()}`,
      title: "",
      event_name: "",
      organizer: "",
      location: "",
      event_date: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      status: "Winner",
      description: "",
      proof_url: "",
      proof_type: "image",
      featured: true,
      display_order: achievements.length + 1,
    });
    setIsEditing(true);
  };

  const handleOpenEdit = (item: Achievement) => {
    setCurrent({ ...item });
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!current.title || !current.event_name) return;

    const saved = await saveAchievement(current as Achievement);
    setAchievements(saved);
    setIsEditing(false);
  };

  const handleDelete = async (id: string) => {
    const remaining = await deleteAchievement(id);
    setAchievements(remaining);
    setDeleteConfirmId(null);
  };

  const statusList: AchievementStatus[] = [
    "Winner",
    "Runner-up",
    "Finalist",
    "Participant",
    "Certificate",
    "Volunteer",
    "Other",
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
            Achievements & Proof
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1">
            Manage verified hackathon honors, rankings, certificates, and proof documents.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-zinc-950 font-semibold text-xs hover:bg-cyan-400 transition-colors shadow-md shadow-cyan-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>Add Achievement</span>
        </button>
      </div>

      {/* List */}
      <div className="space-y-3">
        {achievements.map((item) => (
          <div
            key={item.id}
            className="p-4 sm:p-5 rounded-2xl bg-[#080a11] border border-white/[0.06] flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  {item.status}
                </span>
                <span className="text-[11px] font-mono text-zinc-400">
                  {item.event_date}
                </span>
                {item.proof_url && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Proof Attached</span>
                  </span>
                )}
              </div>
              <h3 className="text-base font-display font-semibold text-white">
                {item.title}
              </h3>
              <p className="text-xs text-zinc-400 font-sans line-clamp-1">
                {item.organizer} • {item.location}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleOpenEdit(item)}
                className="p-2 rounded-lg bg-white/[0.03] text-zinc-400 hover:text-cyan-300 transition-colors"
                title="Edit Achievement"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDeleteConfirmId(item.id)}
                className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                title="Delete Achievement"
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
              Delete Achievement?
            </h3>
            <p className="text-xs text-zinc-400 font-sans">
              This achievement and proof link will be permanently removed from your portfolio.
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

      {/* Edit / Add Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="w-full max-w-xl my-8 p-6 sm:p-8 rounded-2xl bg-[#0a0d16] border border-cyan-500/30 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <h2 className="text-base font-display font-bold text-white">
                {current.id ? "Edit Achievement & Proof" : "Add Achievement"}
              </h2>
              <button
                onClick={() => setIsEditing(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-zinc-300 mb-1">
                  Achievement Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 1st Place Winner — State-Level Hackathon"
                  value={current.title || ""}
                  onChange={(e) => setCurrent({ ...current, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Event Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="InnovateX AI Hackathon"
                    value={current.event_name || ""}
                    onChange={(e) => setCurrent({ ...current, event_name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Recognition Status *
                  </label>
                  <select
                    value={current.status || "Winner"}
                    onChange={(e) =>
                      setCurrent({ ...current, status: e.target.value as AchievementStatus })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#080a11] border border-white/[0.08] text-sm text-zinc-200"
                  >
                    {statusList.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Organizer Name
                  </label>
                  <input
                    type="text"
                    placeholder="IEEE Student Branch"
                    value={current.organizer || ""}
                    onChange={(e) => setCurrent({ ...current, organizer: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Location / Platform
                  </label>
                  <input
                    type="text"
                    placeholder="Kochi, India"
                    value={current.location || ""}
                    onChange={(e) => setCurrent({ ...current, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-300 mb-1">
                  Event Date
                </label>
                <input
                  type="text"
                  placeholder="November 2024"
                  value={current.event_date || ""}
                  onChange={(e) => setCurrent({ ...current, event_date: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-300 mb-1">
                  Detailed Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Explain problem tackled, team role, technical innovation, and ranking..."
                  value={current.description || ""}
                  onChange={(e) => setCurrent({ ...current, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Proof Artifact URL (Image or PDF)
                  </label>
                  <input
                    type="url"
                    placeholder="https://.../certificate.jpg or /proof.pdf"
                    value={current.proof_url || ""}
                    onChange={(e) => setCurrent({ ...current, proof_url: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Proof Format
                  </label>
                  <select
                    value={current.proof_type || "image"}
                    onChange={(e) =>
                      setCurrent({ ...current, proof_type: e.target.value as "image" | "pdf" })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#080a11] border border-white/[0.08] text-sm text-zinc-200"
                  >
                    <option value="image">Image (JPG/PNG)</option>
                    <option value="pdf">Document (PDF)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-300 mb-1">
                  Official Verification Link
                </label>
                <input
                  type="url"
                  placeholder="https://hackathon.org/results/2024"
                  value={current.external_link || ""}
                  onChange={(e) => setCurrent({ ...current, external_link: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/[0.08]">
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
                  Save Achievement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
