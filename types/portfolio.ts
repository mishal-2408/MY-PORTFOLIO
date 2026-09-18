export type ProjectStatus = "Planning" | "In Development" | "Completed" | "Deployed" | "Maintained";

export type ProjectCategory = "AI/ML" | "Full-Stack" | "Systems & Cloud" | "Open Source";

export interface Project {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  problem_statement: string;
  solution: string;
  features: string[];
  role: string;
  team_type: "Solo" | "Team";
  team_members?: string[];
  tech_stack: string[];
  status: ProjectStatus;
  github_url?: string;
  live_url?: string;
  image_url?: string;
  category: ProjectCategory;
  start_date: string;
  completion_date?: string;
  featured: boolean;
  display_order: number;
  architecture_notes?: string;
  created_at?: string;
  updated_at?: string;
}

export type SkillCategory =
  | "Languages"
  | "Web & Backend"
  | "AI/ML & Data Engineering"
  | "Databases & Cloud"
  | "Tools & DevOps"
  | "Professional Competencies";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  icon?: string;
  proficiency_level?: "Foundational" | "Proficient" | "Advanced";
  display_order: number;
  featured: boolean;
  description?: string;
}

export type AchievementStatus =
  | "Winner"
  | "Runner-up"
  | "Finalist"
  | "Participant"
  | "Certificate"
  | "Volunteer"
  | "Other";

export interface Achievement {
  id: string;
  title: string;
  event_name: string;
  organizer: string;
  location: string;
  event_date: string;
  status: AchievementStatus;
  description: string;
  proof_url?: string;
  proof_type?: "image" | "pdf";
  external_link?: string;
  featured: boolean;
  display_order: number;
  created_at?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  type: "Internship" | "Full-time";
  start_date: string;
  end_date?: string;
  currently_working: boolean;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  company_website?: string;
  certificate_url?: string;
  display_order: number;
}

export interface Profile {
  id: string;
  name: string;
  headline: string;
  professional_title: string;
  executive_summary: string;
  degree: string;
  branch: string;
  university: string;
  current_year: string;
  graduation_year: string;
  location: string;
  availability: string;
  short_tagline: string;
  email: string;
  github_url: string;
  linkedin_url: string;
  portfolio_url: string;
  active_resume_url?: string;
  active_resume_name?: string;
  avatar_url?: string;
}

export interface ResumeRecord {
  id: string;
  title: string;
  file_url: string;
  file_name: string;
  upload_date: string;
  file_size: string;
  is_active: boolean;
}

export interface ContactMessage {
  id: string;
  sender_name: string;
  sender_email: string;
  reason: string;
  message: string;
  created_at: string;
  read: boolean;
}

export interface SiteSettings {
  id: string;
  show_fulltime_section: boolean;
  show_github_contributions: boolean;
  maintenance_mode: boolean;
  enable_contact_form: boolean;
  announcement_banner?: string;
}
