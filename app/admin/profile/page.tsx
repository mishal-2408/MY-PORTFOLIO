"use client";

import React, { useState, useEffect } from "react";
import { Profile } from "@/types/portfolio";
import { fetchProfile, saveProfile } from "@/lib/data/portfolioStore";
import { initialProfile } from "@/lib/data/seed";
import { Check, Sparkles, User, GraduationCap, MapPin, Mail, Link as LinkIcon } from "lucide-react";

export default function AdminProfilePage() {
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProfile().then(setProfile);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSavedSuccess(false);

    try {
      const updated = await saveProfile(profile);
      setProfile(updated);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
            Profile & Executive Bio
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1">
            Edit your student identity, degree details, executive summary, and contact handles.
          </p>
        </div>

        {savedSuccess && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
            <Check className="w-4 h-4" />
            <span>Profile Updated Successfully!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Core Identity Card */}
        <div className="p-6 rounded-2xl bg-[#080a11] border border-white/[0.06] space-y-4">
          <h2 className="text-sm font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>Identity & Positioning</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-zinc-300 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-300 mb-1">
                Professional Title *
              </label>
              <input
                type="text"
                required
                value={profile.professional_title}
                onChange={(e) => setProfile({ ...profile, professional_title: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-zinc-300 mb-1">
              Short Hero Tagline *
            </label>
            <input
              type="text"
              required
              value={profile.short_tagline}
              onChange={(e) => setProfile({ ...profile, short_tagline: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-zinc-300 mb-1">
              Availability Status Badge *
            </label>
            <input
              type="text"
              required
              value={profile.availability}
              onChange={(e) => setProfile({ ...profile, availability: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* Executive Summary Card */}
        <div className="p-6 rounded-2xl bg-[#080a11] border border-white/[0.06] space-y-4">
          <h2 className="text-sm font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>Executive Summary</span>
          </h2>

          <div>
            <label className="block text-xs font-mono text-zinc-300 mb-1">
              Executive Summary Paragraph
            </label>
            <textarea
              rows={4}
              required
              value={profile.executive_summary}
              onChange={(e) => setProfile({ ...profile, executive_summary: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500 leading-relaxed resize-none"
            />
          </div>
        </div>

        {/* Academic Card */}
        <div className="p-6 rounded-2xl bg-[#080a11] border border-white/[0.06] space-y-4">
          <h2 className="text-sm font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-2">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Background</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-zinc-300 mb-1">
                Degree
              </label>
              <input
                type="text"
                value={profile.degree}
                onChange={(e) => setProfile({ ...profile, degree: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-300 mb-1">
                Specialization / Branch
              </label>
              <input
                type="text"
                value={profile.branch}
                onChange={(e) => setProfile({ ...profile, branch: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-300 mb-1">
                University / Institution
              </label>
              <input
                type="text"
                value={profile.university}
                onChange={(e) => setProfile({ ...profile, university: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-300 mb-1">
                Current Year
              </label>
              <input
                type="text"
                value={profile.current_year}
                onChange={(e) => setProfile({ ...profile, current_year: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-300 mb-1">
                Graduation Target Year
              </label>
              <input
                type="text"
                value={profile.graduation_year}
                onChange={(e) => setProfile({ ...profile, graduation_year: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-300 mb-1">
                Location
              </label>
              <input
                type="text"
                value={profile.location}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
              />
            </div>
          </div>
        </div>

        {/* Social & Contact Card */}
        <div className="p-6 rounded-2xl bg-[#080a11] border border-white/[0.06] space-y-4">
          <h2 className="text-sm font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-2">
            <LinkIcon className="w-4 h-4" />
            <span>Digital Channels & Social Links</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-mono text-zinc-300 mb-1">
                Primary Contact Email
              </label>
              <input
                type="email"
                required
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-300 mb-1">
                GitHub Profile URL
              </label>
              <input
                type="url"
                value={profile.github_url}
                onChange={(e) => setProfile({ ...profile, github_url: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-300 mb-1">
                LinkedIn Profile URL
              </label>
              <input
                type="url"
                value={profile.linkedin_url}
                onChange={(e) => setProfile({ ...profile, linkedin_url: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white"
              />
            </div>
          </div>
        </div>

        {/* Submit button */}
        <div className="flex items-center justify-end">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 font-semibold text-xs hover:opacity-95 shadow-lg shadow-cyan-500/20 transition-all disabled:opacity-50"
          >
            {loading ? "Saving Profile..." : "Save Profile & Publish Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
