import {
  Profile,
  Project,
  Skill,
  Achievement,
  Experience,
  ResumeRecord,
  ContactMessage,
  SiteSettings,
} from "@/types/portfolio";
import {
  initialProfile,
  initialProjects,
  initialSkills,
  initialAchievements,
  initialExperiences,
  initialResumes,
  initialSiteSettings,
} from "./seed";
import { supabase, isSupabaseConfigured } from "@/lib/supabase/client";

const STORAGE_KEYS = {
  PROFILE: "mishal_portfolio_profile_v2",
  PROJECTS: "mishal_portfolio_projects_v2",
  SKILLS: "mishal_portfolio_skills_v2",
  ACHIEVEMENTS: "mishal_portfolio_achievements_v2",
  EXPERIENCE: "mishal_portfolio_experience_v2",
  RESUMES: "mishal_portfolio_resumes_v2",
  MESSAGES: "mishal_portfolio_messages_v2",
  SETTINGS: "mishal_portfolio_settings_v2",
  AUTH: "mishal_portfolio_admin_auth_v2",
};

function getLocalItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setLocalItem<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    // Dispatch custom event to sync active tabs / components
    window.dispatchEvent(new Event("portfolio_data_updated"));
  } catch (err) {
    console.error("Local storage error:", err);
  }
}

// ---------------- PROFILES ----------------
export async function fetchProfile(): Promise<Profile> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from("profiles").select("*").limit(1).single();
      if (!error && data) return data as Profile;
    } catch {
      // Fallback
    }
  }
  return getLocalItem(STORAGE_KEYS.PROFILE, initialProfile);
}

export async function saveProfile(updated: Partial<Profile>): Promise<Profile> {
  const current = await fetchProfile();
  const merged = { ...current, ...updated };
  setLocalItem(STORAGE_KEYS.PROFILE, merged);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("profiles").upsert(merged);
    } catch (err) {
      console.warn("Supabase upsert profile error:", err);
    }
  }
  return merged;
}

// ---------------- PROJECTS ----------------
export async function fetchProjects(): Promise<Project[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("display_order", { ascending: true });
      if (!error && data && data.length > 0) return data as Project[];
    } catch {
      // Fallback
    }
  }
  return getLocalItem(STORAGE_KEYS.PROJECTS, initialProjects);
}

export async function saveProject(project: Project): Promise<Project[]> {
  const list = await fetchProjects();
  const index = list.findIndex((p) => p.id === project.id);
  let updatedList: Project[];
  if (index >= 0) {
    updatedList = [...list];
    updatedList[index] = { ...project, updated_at: new Date().toISOString() };
  } else {
    updatedList = [
      ...list,
      {
        ...project,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ];
  }
  setLocalItem(STORAGE_KEYS.PROJECTS, updatedList);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("projects").upsert(project);
    } catch (err) {
      console.warn("Supabase project upsert error:", err);
    }
  }
  return updatedList;
}

export async function deleteProject(id: string): Promise<Project[]> {
  const list = await fetchProjects();
  const updatedList = list.filter((p) => p.id !== id);
  setLocalItem(STORAGE_KEYS.PROJECTS, updatedList);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("projects").delete().eq("id", id);
    } catch (err) {
      console.warn("Supabase project delete error:", err);
    }
  }
  return updatedList;
}

// ---------------- SKILLS ----------------
export async function fetchSkills(): Promise<Skill[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("skills")
        .select("*")
        .order("display_order", { ascending: true });
      if (!error && data && data.length > 0) return data as Skill[];
    } catch {
      // Fallback
    }
  }
  return getLocalItem(STORAGE_KEYS.SKILLS, initialSkills);
}

export async function saveSkill(skill: Skill): Promise<Skill[]> {
  const list = await fetchSkills();
  const index = list.findIndex((s) => s.id === skill.id);
  let updatedList: Skill[];
  if (index >= 0) {
    updatedList = [...list];
    updatedList[index] = skill;
  } else {
    updatedList = [...list, skill];
  }
  setLocalItem(STORAGE_KEYS.SKILLS, updatedList);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("skills").upsert(skill);
    } catch (err) {
      console.warn("Supabase skill upsert error:", err);
    }
  }
  return updatedList;
}

export async function deleteSkill(id: string): Promise<Skill[]> {
  const list = await fetchSkills();
  const updatedList = list.filter((s) => s.id !== id);
  setLocalItem(STORAGE_KEYS.SKILLS, updatedList);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("skills").delete().eq("id", id);
    } catch (err) {
      console.warn("Supabase skill delete error:", err);
    }
  }
  return updatedList;
}

// ---------------- ACHIEVEMENTS ----------------
export async function fetchAchievements(): Promise<Achievement[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("achievements")
        .select("*")
        .order("display_order", { ascending: true });
      if (!error && data && data.length > 0) return data as Achievement[];
    } catch {
      // Fallback
    }
  }
  return getLocalItem(STORAGE_KEYS.ACHIEVEMENTS, initialAchievements);
}

export async function saveAchievement(achievement: Achievement): Promise<Achievement[]> {
  const list = await fetchAchievements();
  const index = list.findIndex((a) => a.id === achievement.id);
  let updatedList: Achievement[];
  if (index >= 0) {
    updatedList = [...list];
    updatedList[index] = achievement;
  } else {
    updatedList = [...list, achievement];
  }
  setLocalItem(STORAGE_KEYS.ACHIEVEMENTS, updatedList);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("achievements").upsert(achievement);
    } catch (err) {
      console.warn("Supabase achievement upsert error:", err);
    }
  }
  return updatedList;
}

export async function deleteAchievement(id: string): Promise<Achievement[]> {
  const list = await fetchAchievements();
  const updatedList = list.filter((a) => a.id !== id);
  setLocalItem(STORAGE_KEYS.ACHIEVEMENTS, updatedList);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("achievements").delete().eq("id", id);
    } catch (err) {
      console.warn("Supabase achievement delete error:", err);
    }
  }
  return updatedList;
}

// ---------------- EXPERIENCE ----------------
export async function fetchExperiences(): Promise<Experience[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("experience")
        .select("*")
        .order("display_order", { ascending: true });
      if (!error && data && data.length > 0) return data as Experience[];
    } catch {
      // Fallback
    }
  }
  return getLocalItem(STORAGE_KEYS.EXPERIENCE, initialExperiences);
}

export async function saveExperience(exp: Experience): Promise<Experience[]> {
  const list = await fetchExperiences();
  const index = list.findIndex((e) => e.id === exp.id);
  let updatedList: Experience[];
  if (index >= 0) {
    updatedList = [...list];
    updatedList[index] = exp;
  } else {
    updatedList = [...list, exp];
  }
  setLocalItem(STORAGE_KEYS.EXPERIENCE, updatedList);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("experience").upsert(exp);
    } catch (err) {
      console.warn("Supabase experience upsert error:", err);
    }
  }
  return updatedList;
}

export async function deleteExperience(id: string): Promise<Experience[]> {
  const list = await fetchExperiences();
  const updatedList = list.filter((e) => e.id !== id);
  setLocalItem(STORAGE_KEYS.EXPERIENCE, updatedList);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("experience").delete().eq("id", id);
    } catch (err) {
      console.warn("Supabase experience delete error:", err);
    }
  }
  return updatedList;
}

// ---------------- RESUMES ----------------
export async function fetchResumes(): Promise<ResumeRecord[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from("resumes").select("*").order("upload_date", { ascending: false });
      if (!error && data && data.length > 0) return data as ResumeRecord[];
    } catch {
      // Fallback
    }
  }
  return getLocalItem(STORAGE_KEYS.RESUMES, initialResumes);
}

export async function saveResume(resume: ResumeRecord): Promise<ResumeRecord[]> {
  const list = await fetchResumes();
  // If set to active, deactivate others
  const updatedList = list.map((r) => ({
    ...r,
    is_active: resume.is_active ? r.id === resume.id : r.is_active,
  }));
  const exists = updatedList.some((r) => r.id === resume.id);
  const finalList = exists
    ? updatedList.map((r) => (r.id === resume.id ? resume : r))
    : [resume, ...updatedList];

  setLocalItem(STORAGE_KEYS.RESUMES, finalList);

  if (resume.is_active) {
    await saveProfile({
      active_resume_url: resume.file_url,
      active_resume_name: resume.file_name,
    });
  }
  return finalList;
}

export async function deleteResume(id: string): Promise<ResumeRecord[]> {
  const list = await fetchResumes();
  const updatedList = list.filter((r) => r.id !== id);
  setLocalItem(STORAGE_KEYS.RESUMES, updatedList);
  return updatedList;
}

// ---------------- CONTACT MESSAGES ----------------
export async function fetchMessages(): Promise<ContactMessage[]> {
  return getLocalItem(STORAGE_KEYS.MESSAGES, []);
}

export async function addMessage(msg: Omit<ContactMessage, "id" | "created_at" | "read">): Promise<ContactMessage> {
  const newMessage: ContactMessage = {
    ...msg,
    id: `msg-${Date.now()}`,
    created_at: new Date().toISOString(),
    read: false,
  };
  const list = await fetchMessages();
  const updated = [newMessage, ...list];
  setLocalItem(STORAGE_KEYS.MESSAGES, updated);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("contact_messages").insert({
        sender_name: msg.sender_name,
        sender_email: msg.sender_email,
        reason: msg.reason,
        message: msg.message,
      });
    } catch (err) {
      console.warn("Supabase message insert error:", err);
    }
  }
  return newMessage;
}

export async function markMessageRead(id: string): Promise<ContactMessage[]> {
  const list = await fetchMessages();
  const updated = list.map((m) => (m.id === id ? { ...m, read: true } : m));
  setLocalItem(STORAGE_KEYS.MESSAGES, updated);
  return updated;
}

export async function deleteMessage(id: string): Promise<ContactMessage[]> {
  const list = await fetchMessages();
  const updated = list.filter((m) => m.id !== id);
  setLocalItem(STORAGE_KEYS.MESSAGES, updated);
  return updated;
}

// ---------------- SITE SETTINGS ----------------
export async function fetchSettings(): Promise<SiteSettings> {
  return getLocalItem(STORAGE_KEYS.SETTINGS, initialSiteSettings);
}

export async function saveSettings(updated: Partial<SiteSettings>): Promise<SiteSettings> {
  const current = await fetchSettings();
  const merged = { ...current, ...updated };
  setLocalItem(STORAGE_KEYS.SETTINGS, merged);
  return merged;
}
