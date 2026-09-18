"use client";

import React, { useState, useEffect } from "react";
import { Project, ProjectCategory, ProjectStatus } from "@/types/portfolio";
import { fetchProjects, saveProject, deleteProject } from "@/lib/data/portfolioStore";
import { Plus, Edit2, Trash2, Star, ExternalLink, Search, X, Check } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [currentProject, setCurrentProject] = useState<Partial<Project>>({});
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    fetchProjects().then(setProjects);
  }, []);

  const handleOpenAdd = () => {
    setCurrentProject({
      id: `proj-${Date.now()}`,
      title: "",
      slug: "",
      short_description: "",
      problem_statement: "",
      solution: "",
      features: [],
      role: "Lead Developer",
      team_type: "Solo",
      team_members: [],
      tech_stack: [],
      status: "Deployed",
      category: "Full-Stack",
      start_date: new Date().toISOString().slice(0, 10),
      featured: false,
      display_order: projects.length + 1,
      architecture_notes: "",
    });
    setIsEditing(true);
  };

  const handleOpenEdit = (project: Project) => {
    setCurrentProject({ ...project });
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProject.title || !currentProject.short_description) return;

    const saved = await saveProject(currentProject as Project);
    setProjects(saved);
    setIsEditing(false);
  };

  const handleDelete = async (id: string) => {
    const remaining = await deleteProject(id);
    setProjects(remaining);
    setDeleteConfirmId(null);
  };

  const handleToggleFeatured = async (project: Project) => {
    const updated = { ...project, featured: !project.featured };
    const saved = await saveProject(updated);
    setProjects(saved);
  };

  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
            Projects Manager
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1">
            Add, update, feature, or reorder showcase projects.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-zinc-950 font-semibold text-xs hover:bg-cyan-400 transition-colors shadow-md shadow-cyan-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Search Filter Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search projects by title or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2 bg-white/[0.03] border border-white/[0.08] focus:border-cyan-500/50 rounded-xl text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none"
          />
        </div>
        <span className="text-xs font-mono text-zinc-400">
          Showing {filtered.length} of {projects.length}
        </span>
      </div>

      {/* Projects Table / Card List */}
      <div className="space-y-3">
        {filtered.map((proj) => (
          <div
            key={proj.id}
            className="p-4 sm:p-5 rounded-2xl bg-[#080a11] border border-white/[0.06] flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  {proj.category}
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/[0.04] text-zinc-400">
                  {proj.status}
                </span>
                {proj.featured && (
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    ★ Featured
                  </span>
                )}
                <span className="text-[11px] font-mono text-zinc-500">
                  Order: #{proj.display_order}
                </span>
              </div>
              <h3 className="text-base font-display font-semibold text-white">
                {proj.title}
              </h3>
              <p className="text-xs text-zinc-400 font-sans line-clamp-1">
                {proj.short_description}
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleToggleFeatured(proj)}
                title={proj.featured ? "Unfeature project" : "Feature on home page"}
                className={`p-2 rounded-lg border text-xs font-mono transition-colors ${
                  proj.featured
                    ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
                    : "bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white"
                }`}
              >
                <Star className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleOpenEdit(proj)}
                className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-zinc-400 hover:text-cyan-300 hover:border-cyan-500/30 transition-colors"
                title="Edit Project"
              >
                <Edit2 className="w-4 h-4" />
              </button>

              <button
                onClick={() => setDeleteConfirmId(proj.id)}
                className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-colors"
                title="Delete Project"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-sm p-6 rounded-2xl bg-[#0b0e18] border border-red-500/30 text-center space-y-4">
            <h3 className="text-base font-display font-bold text-white">
              Confirm Project Deletion
            </h3>
            <p className="text-xs text-zinc-400 font-sans">
              Are you sure you want to delete this project? This will remove it from the public portfolio.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl text-xs font-mono text-zinc-400 bg-white/[0.04] hover:bg-white/[0.08]"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-2 rounded-xl text-xs font-mono text-white bg-red-600 hover:bg-red-500"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Project Modal Form */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-2xl my-8 p-6 sm:p-8 rounded-2xl bg-[#0a0d16] border border-cyan-500/30 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <h2 className="text-lg font-display font-bold text-white">
                {currentProject.id ? "Edit Project Details" : "Create New Project"}
              </h2>
              <button
                onClick={() => setIsEditing(false)}
                className="p-1 rounded-lg text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={currentProject.title || ""}
                    onChange={(e) => setCurrentProject({ ...currentProject, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Category *
                  </label>
                  <select
                    value={currentProject.category || "Full-Stack"}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, category: e.target.value as ProjectCategory })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#080a11] border border-white/[0.08] text-sm text-zinc-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="AI/ML">AI/ML</option>
                    <option value="Full-Stack">Full-Stack</option>
                    <option value="Systems & Cloud">Systems & Cloud</option>
                    <option value="Open Source">Open Source</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-300 mb-1">
                  Short Description *
                </label>
                <input
                  type="text"
                  required
                  value={currentProject.short_description || ""}
                  onChange={(e) =>
                    setCurrentProject({ ...currentProject, short_description: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-300 mb-1">
                  Problem Statement
                </label>
                <textarea
                  rows={2}
                  value={currentProject.problem_statement || ""}
                  onChange={(e) =>
                    setCurrentProject({ ...currentProject, problem_statement: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-300 mb-1">
                  Engineered Solution
                </label>
                <textarea
                  rows={2}
                  value={currentProject.solution || ""}
                  onChange={(e) =>
                    setCurrentProject({ ...currentProject, solution: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Status
                  </label>
                  <select
                    value={currentProject.status || "Deployed"}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, status: e.target.value as ProjectStatus })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#080a11] border border-white/[0.08] text-sm text-zinc-200"
                  >
                    <option value="Planning">Planning</option>
                    <option value="In Development">In Development</option>
                    <option value="Completed">Completed</option>
                    <option value="Deployed">Deployed</option>
                    <option value="Maintained">Maintained</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Team Structure
                  </label>
                  <select
                    value={currentProject.team_type || "Solo"}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, team_type: e.target.value as "Solo" | "Team" })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#080a11] border border-white/[0.08] text-sm text-zinc-200"
                  >
                    <option value="Solo">Solo Engineer</option>
                    <option value="Team">Team Collaboration</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-300 mb-1">
                  Tech Stack (Comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="Python, FastAPI, Docker, PyTorch"
                  value={currentProject.tech_stack?.join(", ") || ""}
                  onChange={(e) =>
                    setCurrentProject({
                      ...currentProject,
                      tech_stack: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://github.com/..."
                    value={currentProject.github_url || ""}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, github_url: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1">
                    Live Demo URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://demo.app"
                    value={currentProject.live_url || ""}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, live_url: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-300 mb-1">
                  Architecture / Pipeline Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="Microservice architecture, vector embeddings, caching pipeline..."
                  value={currentProject.architecture_notes || ""}
                  onChange={(e) =>
                    setCurrentProject({ ...currentProject, architecture_notes: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="featured-check"
                  checked={Boolean(currentProject.featured)}
                  onChange={(e) =>
                    setCurrentProject({ ...currentProject, featured: e.target.checked })
                  }
                  className="rounded border-zinc-700 text-cyan-500 focus:ring-cyan-500"
                />
                <label htmlFor="featured-check" className="text-xs font-mono text-zinc-300">
                  Feature this project on public homepage
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-xl text-xs font-mono text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 text-zinc-950 font-semibold text-xs hover:bg-cyan-400 transition-colors shadow-md shadow-cyan-500/20"
                >
                  Save Project Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
