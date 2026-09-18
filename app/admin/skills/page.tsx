"use client";

import React, { useState, useEffect } from "react";
import { Skill, SkillCategory } from "@/types/portfolio";
import { fetchSkills, saveSkill, deleteSkill } from "@/lib/data/portfolioStore";
import { Plus, Edit2, Trash2, Star, Search, X, Check } from "lucide-react";

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [isEditing, setIsEditing] = useState(false);
  const [currentSkill, setCurrentSkill] = useState<Partial<Skill>>({});
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    fetchSkills().then(setSkills);
  }, []);

  const categories: SkillCategory[] = [
    "Languages",
    "Web & Backend",
    "AI/ML & Data Engineering",
    "Databases & Cloud",
    "Tools & DevOps",
    "Professional Competencies",
  ];

  const handleOpenAdd = () => {
    setCurrentSkill({
      id: `sk-${Date.now()}`,
      name: "",
      category: "Languages",
      proficiency_level: "Proficient",
      display_order: skills.length + 1,
      featured: false,
    });
    setIsEditing(true);
  };

  const handleOpenEdit = (skill: Skill) => {
    setCurrentSkill({ ...skill });
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentSkill.name || !currentSkill.category) return;

    const saved = await saveSkill(currentSkill as Skill);
    setSkills(saved);
    setIsEditing(false);
  };

  const handleDelete = async (id: string) => {
    const remaining = await deleteSkill(id);
    setSkills(remaining);
    setDeleteConfirmId(null);
  };

  const handleToggleFeatured = async (skill: Skill) => {
    const updated = { ...skill, featured: !skill.featured };
    const saved = await saveSkill(updated);
    setSkills(saved);
  };

  const filtered = skills.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === "All" || s.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
            Skills & Stack Manager
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1">
            Manage engineering proficiencies, categories, and featured highlight tags.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-zinc-950 font-semibold text-xs hover:bg-cyan-400 transition-colors shadow-md shadow-cyan-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Skill</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2 bg-white/[0.03] border border-white/[0.08] focus:border-cyan-500/50 rounded-xl text-xs sm:text-sm text-white focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[#080a11] border border-white/[0.08] text-xs text-zinc-300 focus:outline-none focus:border-cyan-500"
          >
            <option value="All">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((skill) => (
          <div
            key={skill.id}
            className="p-4 rounded-xl bg-[#080a11] border border-white/[0.06] flex items-center justify-between gap-2"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-semibold text-white">
                  {skill.name}
                </span>
                {skill.featured && (
                  <span className="text-amber-400 text-xs" title="Featured skill">
                    ★
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 mt-1 text-[11px] font-mono text-zinc-500">
                <span>{skill.category}</span>
                <span>•</span>
                <span className="text-cyan-400">{skill.proficiency_level}</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => handleToggleFeatured(skill)}
                className={`p-1.5 rounded-lg border text-xs ${
                  skill.featured
                    ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
                    : "bg-white/[0.02] border-white/[0.06] text-zinc-500 hover:text-white"
                }`}
                title="Toggle Featured"
              >
                <Star className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleOpenEdit(skill)}
                className="p-1.5 rounded-lg bg-white/[0.03] text-zinc-400 hover:text-cyan-300 transition-colors"
                title="Edit Skill"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setDeleteConfirmId(skill.id)}
                className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                title="Delete Skill"
              >
                <Trash2 className="w-3.5 h-3.5" />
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
              Delete Technical Skill?
            </h3>
            <p className="text-xs text-zinc-400 font-sans">
              This skill will be removed from your public portfolio view.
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

      {/* Add / Edit Skill Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="w-full max-w-md p-6 rounded-2xl bg-[#0a0d16] border border-cyan-500/30 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <h2 className="text-base font-display font-bold text-white">
                {currentSkill.id ? "Edit Skill" : "Add Skill"}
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
                  Skill Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Python, Docker, Next.js"
                  value={currentSkill.name || ""}
                  onChange={(e) => setCurrentSkill({ ...currentSkill, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-300 mb-1">
                  Category *
                </label>
                <select
                  value={currentSkill.category || "Languages"}
                  onChange={(e) =>
                    setCurrentSkill({ ...currentSkill, category: e.target.value as SkillCategory })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#080a11] border border-white/[0.08] text-sm text-zinc-200"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-300 mb-1">
                  Proficiency Level
                </label>
                <select
                  value={currentSkill.proficiency_level || "Proficient"}
                  onChange={(e) =>
                    setCurrentSkill({
                      ...currentSkill,
                      proficiency_level: e.target.value as "Foundational" | "Proficient" | "Advanced",
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#080a11] border border-white/[0.08] text-sm text-zinc-200"
                >
                  <option value="Foundational">Foundational</option>
                  <option value="Proficient">Proficient</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="featured-skill-check"
                  checked={Boolean(currentSkill.featured)}
                  onChange={(e) =>
                    setCurrentSkill({ ...currentSkill, featured: e.target.checked })
                  }
                  className="rounded border-zinc-700 text-cyan-500 focus:ring-cyan-500"
                />
                <label htmlFor="featured-skill-check" className="text-xs font-mono text-zinc-300">
                  Featured Core Competency
                </label>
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
                  Save Skill
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
