"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import CredibilityStrip from "@/components/portfolio/CredibilityStrip";
import AboutSection from "@/components/portfolio/AboutSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import AchievementsSection from "@/components/portfolio/AchievementsSection";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import ContactSection from "@/components/portfolio/ContactSection";
import Footer from "@/components/portfolio/Footer";
import ResumeModal from "@/components/portfolio/ResumeModal";
import CommandPalette from "@/components/portfolio/CommandPalette";
import { Sparkles, Layers, ArrowRight, X } from "lucide-react";

import {
  fetchProfile,
  fetchProjects,
  fetchSkills,
  fetchAchievements,
  fetchExperiences,
  fetchSettings,
} from "@/lib/data/portfolioStore";
import {
  Profile,
  Project,
  Skill,
  Achievement,
  Experience,
  SiteSettings,
} from "@/types/portfolio";
import {
  initialProfile,
  initialProjects,
  initialSkills,
  initialAchievements,
  initialExperiences,
  initialSiteSettings,
} from "@/lib/data/seed";

export type SectionStage =
  | "hero"
  | "about"
  | "skills"
  | "projects"
  | "achievements"
  | "experience"
  | "contact";

export default function PublicPortfolioPage() {
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [achievements, setAchievements] = useState<Achievement[]>(initialAchievements);
  const [experiences, setExperiences] = useState<Experience[]>(initialExperiences);
  const [settings, setSettings] = useState<SiteSettings>(initialSiteSettings);

  // Guided Step-by-Step State (Item 4 in feedback)
  const [activeStage, setActiveStage] = useState<SectionStage>("hero");
  const [viewAllMode, setViewAllMode] = useState<boolean>(false);

  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  const loadData = async () => {
    try {
      const [p, projs, sks, achs, exps, stt] = await Promise.all([
        fetchProfile(),
        fetchProjects(),
        fetchSkills(),
        fetchAchievements(),
        fetchExperiences(),
        fetchSettings(),
      ]);
      setProfile(p);
      setProjects(projs);
      setSkills(sks);
      setAchievements(achs);
      setExperiences(exps);
      setSettings(stt);
    } catch (err) {
      console.warn("Portfolio data loading error:", err);
    }
  };

  useEffect(() => {
    loadData();

    const handleDataUpdate = () => {
      loadData();
    };

    window.addEventListener("portfolio_data_updated", handleDataUpdate);
    return () => window.removeEventListener("portfolio_data_updated", handleDataUpdate);
  }, []);

  const goToStage = (stage: SectionStage) => {
    setActiveStage(stage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const stages: { id: SectionStage; label: string; num: string }[] = [
    { id: "hero", label: "Home", num: "01" },
    { id: "about", label: "About", num: "02" },
    { id: "skills", label: "Skills", num: "03" },
    { id: "projects", label: "Projects", num: "04" },
    { id: "achievements", label: "Awards", num: "05" },
    { id: "experience", label: "Experience", num: "06" },
    { id: "contact", label: "Contact", num: "07" },
  ];

  return (
    <div className="min-h-screen bg-[#030305] text-[#ededef] selection:bg-cyan-500/30 selection:text-cyan-200 flex flex-col justify-between">
      {/* 
        Item 1 in feedback: Notice the blue banner has been completely removed
        from the top of the header, keeping the top navigation pristine and sleek.
      */}

      {/* Sticky Navigation */}
      <Navbar
        profile={profile}
        activeSection={activeStage}
        onSelectSection={(secId) => goToStage(secId as SectionStage)}
        onResumeClick={() => setResumeModalOpen(true)}
        onCommandPaletteClick={() => setCommandPaletteOpen(true)}
      />
      {/* Main Content Area */}
      <main className="flex-1">
        {viewAllMode ? (
          /* All-in-one scroll view (optional fallback toggle) */
          <>
            <HeroSection
              profile={profile}
              onGetStarted={() => goToStage("about")}
              onResumeClick={() => setResumeModalOpen(true)}
            />
            <CredibilityStrip
              projects={projects}
              achievements={achievements}
              experiences={experiences}
              skills={skills}
            />
            <AboutSection
              profile={profile}
              onNext={() => goToStage("skills")}
              onPrev={() => goToStage("hero")}
            />
            <SkillsSection
              skills={skills}
              onNext={() => goToStage("projects")}
              onPrev={() => goToStage("about")}
            />
            <ProjectsSection
              projects={projects}
              onNext={() => goToStage("achievements")}
              onPrev={() => goToStage("skills")}
            />
            <AchievementsSection
              achievements={achievements}
              onNext={() => goToStage("experience")}
              onPrev={() => goToStage("projects")}
            />
            <ExperienceSection
              experiences={experiences}
              showFulltimePlaceholder={settings.show_fulltime_section}
              onNext={() => goToStage("contact")}
              onPrev={() => goToStage("achievements")}
            />
            {settings.enable_contact_form && (
              <ContactSection
                profile={profile}
                onPrev={() => goToStage("experience")}
                onRestart={() => goToStage("hero")}
              />
            )}
          </>
        ) : (
          /* Guided Step-by-Step Section Flow (Item 4 in feedback) */
          <div className="transition-opacity duration-300 animate-fadeIn">
            {activeStage === "hero" && (
              <HeroSection
                profile={profile}
                onGetStarted={() => goToStage("about")}
                onResumeClick={() => setResumeModalOpen(true)}
              />
            )}

            {activeStage === "about" && (
              <div className="pt-24 sm:pt-28">
                <CredibilityStrip
                  projects={projects}
                  achievements={achievements}
                  experiences={experiences}
                  skills={skills}
                  className="mt-4 sm:mt-6 mb-8 sm:mb-10"
                />
                <AboutSection
                  profile={profile}
                  onNext={() => goToStage("skills")}
                  onPrev={() => goToStage("hero")}
                />
              </div>
            )}

            {activeStage === "skills" && (
              <div className="pt-16 sm:pt-20">
                <SkillsSection
                  skills={skills}
                  onNext={() => goToStage("projects")}
                  onPrev={() => goToStage("about")}
                />
              </div>
            )}

            {activeStage === "projects" && (
              <div className="pt-16 sm:pt-20">
                <ProjectsSection
                  projects={projects}
                  onNext={() => goToStage("achievements")}
                  onPrev={() => goToStage("skills")}
                />
              </div>
            )}

            {activeStage === "achievements" && (
              <div className="pt-16 sm:pt-20">
                <AchievementsSection
                  achievements={achievements}
                  onNext={() => goToStage("experience")}
                  onPrev={() => goToStage("projects")}
                />
              </div>
            )}

            {activeStage === "experience" && (
              <div className="pt-16 sm:pt-20">
                <ExperienceSection
                  experiences={experiences}
                  showFulltimePlaceholder={settings.show_fulltime_section}
                  onNext={() => goToStage("contact")}
                  onPrev={() => goToStage("achievements")}
                />
              </div>
            )}

            {activeStage === "contact" && (
              <div className="pt-16 sm:pt-20">
                {settings.enable_contact_form && (
                  <ContactSection
                    profile={profile}
                    onPrev={() => goToStage("experience")}
                    onRestart={() => goToStage("hero")}
                  />
                )}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer profile={profile} />

      {/* View Mode Toggle Pill (Guided Journey vs All-in-One Scroll) */}
      <div className="fixed bottom-4 right-4 z-40">
        <button
          onClick={() => setViewAllMode(!viewAllMode)}
          type="button"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-[11px] font-mono text-zinc-400 hover:text-cyan-300 backdrop-blur-md transition-all shadow-lg shadow-black/50 cursor-pointer"
          title="Toggle view mode"
        >
          <Layers className="w-3 h-3 text-cyan-400" />
          <span>{viewAllMode ? "Switch to Step Flow" : "View All Sections"}</span>
        </button>
      </div>

      {/* Modals & Command Palette */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        profile={profile}
      />

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        profile={profile}
        onResumeClick={() => setResumeModalOpen(true)}
      />
    </div>
  );
}
