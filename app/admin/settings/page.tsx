"use client";

import React, { useState, useEffect } from "react";
import { SiteSettings } from "@/types/portfolio";
import { fetchSettings, saveSettings } from "@/lib/data/portfolioStore";
import { initialSiteSettings } from "@/lib/data/seed";
import { Settings, Check, Bell, ToggleLeft, ToggleRight, Sparkles } from "lucide-react";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>(initialSiteSettings);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    fetchSettings().then(setSettings);
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const updated = await saveSettings(settings);
    setSettings(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
            Site Settings & Controls
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1">
            Configure public visibility toggles, announcement messages, and portfolio preferences.
          </p>
        </div>

        {savedSuccess && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
            <Check className="w-4 h-4" />
            <span>Settings Saved!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Announcement Banner */}
        <div className="p-6 rounded-2xl bg-[#080a11] border border-white/[0.06] space-y-3">
          <h2 className="text-sm font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-2">
            <Bell className="w-4 h-4" />
            <span>Global Announcement Banner</span>
          </h2>
          <p className="text-xs text-zinc-400 font-sans">
            Displays a thin prominent status bar at the very top of the public portfolio. Leave empty to disable.
          </p>
          <input
            type="text"
            placeholder="e.g. 🎓 3rd Year B.Tech AI & ML | Seeking Summer 2025/2026 Internships"
            value={settings.announcement_banner || ""}
            onChange={(e) => setSettings({ ...settings, announcement_banner: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-cyan-500"
          />
        </div>

        {/* Feature Toggles Card */}
        <div className="p-6 rounded-2xl bg-[#080a11] border border-white/[0.06] space-y-4">
          <h2 className="text-sm font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-2">
            <Settings className="w-4 h-4" />
            <span>Section Toggles</span>
          </h2>

          {/* Full-time category toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            <div>
              <span className="text-sm font-semibold text-white block">
                Show Full-Time Experience Category
              </span>
              <span className="text-xs text-zinc-400 font-sans">
                When enabled, displays coming-soon graduation placeholder if no full-time role exists yet.
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                setSettings({ ...settings, show_fulltime_section: !settings.show_fulltime_section })
              }
              className="text-cyan-400"
            >
              {settings.show_fulltime_section ? (
                <ToggleRight className="w-8 h-8" />
              ) : (
                <ToggleLeft className="w-8 h-8 text-zinc-600" />
              )}
            </button>
          </div>

          {/* Contact form toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            <div>
              <span className="text-sm font-semibold text-white block">
                Enable Public Contact Transmission Form
              </span>
              <span className="text-xs text-zinc-400 font-sans">
                Allows visitors to dispatch validated messages to your inbox.
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                setSettings({ ...settings, enable_contact_form: !settings.enable_contact_form })
              }
              className="text-cyan-400"
            >
              {settings.enable_contact_form ? (
                <ToggleRight className="w-8 h-8" />
              ) : (
                <ToggleLeft className="w-8 h-8 text-zinc-600" />
              )}
            </button>
          </div>
        </div>

        {/* Save button */}
        <div className="flex items-center justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 font-semibold text-xs hover:opacity-95 shadow-lg shadow-cyan-500/20 transition-all"
          >
            Save Site Configuration
          </button>
        </div>
      </form>
    </div>
  );
}
