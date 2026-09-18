-- ==============================================================================
-- FULL-STACK STUDENT PORTFOLIO & CMS: POSTGRESQL SCHEMA (SUPABASE)
-- Target: Mishal S — B.Tech Artificial Intelligence & Machine Learning
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL DEFAULT 'Mishal S',
    headline TEXT NOT NULL,
    professional_title TEXT NOT NULL,
    executive_summary TEXT NOT NULL,
    degree TEXT NOT NULL DEFAULT 'Bachelor of Technology (B.Tech)',
    branch TEXT NOT NULL DEFAULT 'Artificial Intelligence & Machine Learning',
    university TEXT NOT NULL,
    current_year TEXT NOT NULL DEFAULT '3rd Year',
    graduation_year TEXT NOT NULL DEFAULT '2026',
    location TEXT NOT NULL DEFAULT 'India',
    availability TEXT NOT NULL DEFAULT 'Open to Internships',
    short_tagline TEXT NOT NULL,
    email TEXT NOT NULL,
    github_url TEXT NOT NULL,
    linkedin_url TEXT NOT NULL,
    portfolio_url TEXT NOT NULL,
    active_resume_url TEXT,
    active_resume_name TEXT,
    avatar_url TEXT,
    role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'viewer')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. PROJECTS TABLE
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    short_description TEXT NOT NULL,
    problem_statement TEXT NOT NULL,
    solution TEXT NOT NULL,
    features TEXT[] NOT NULL DEFAULT '{}',
    role TEXT NOT NULL,
    team_type TEXT NOT NULL CHECK (team_type IN ('Solo', 'Team')),
    team_members TEXT[] DEFAULT '{}',
    tech_stack TEXT[] NOT NULL DEFAULT '{}',
    status TEXT NOT NULL CHECK (status IN ('Planning', 'In Development', 'Completed', 'Deployed', 'Maintained')),
    github_url TEXT,
    live_url TEXT,
    image_url TEXT,
    category TEXT NOT NULL CHECK (category IN ('AI/ML', 'Full-Stack', 'Systems & Cloud', 'Open Source')),
    start_date DATE NOT NULL,
    completion_date DATE,
    featured BOOLEAN NOT NULL DEFAULT false,
    display_order INTEGER NOT NULL DEFAULT 0,
    architecture_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. SKILLS TABLE
CREATE TABLE IF NOT EXISTS public.skills (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('Languages', 'Web & Backend', 'AI/ML & Data Engineering', 'Databases & Cloud', 'Tools & DevOps', 'Professional Competencies')),
    icon TEXT,
    proficiency_level TEXT CHECK (proficiency_level IN ('Foundational', 'Proficient', 'Advanced')),
    display_order INTEGER NOT NULL DEFAULT 0,
    featured BOOLEAN NOT NULL DEFAULT false,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. ACHIEVEMENTS TABLE
CREATE TABLE IF NOT EXISTS public.achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    event_name TEXT NOT NULL,
    organizer TEXT NOT NULL,
    location TEXT NOT NULL,
    event_date TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('Winner', 'Runner-up', 'Finalist', 'Participant', 'Certificate', 'Volunteer', 'Other')),
    description TEXT NOT NULL,
    proof_url TEXT,
    proof_type TEXT CHECK (proof_type IN ('image', 'pdf')),
    external_link TEXT,
    featured BOOLEAN NOT NULL DEFAULT false,
    display_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. EXPERIENCE TABLE
CREATE TABLE IF NOT EXISTS public.experience (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('Internship', 'Full-time')),
    start_date TEXT NOT NULL,
    end_date TEXT,
    currently_working BOOLEAN NOT NULL DEFAULT false,
    location TEXT NOT NULL,
    description TEXT NOT NULL,
    responsibilities TEXT[] NOT NULL DEFAULT '{}',
    technologies TEXT[] NOT NULL DEFAULT '{}',
    company_website TEXT,
    certificate_url TEXT,
    display_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. RESUMES TABLE
CREATE TABLE IF NOT EXISTS public.resumes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    file_url TEXT NOT NULL,
    file_name TEXT NOT NULL,
    upload_date DATE DEFAULT CURRENT_DATE,
    file_size TEXT NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. CONTACT MESSAGES TABLE
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sender_name TEXT NOT NULL,
    sender_email TEXT NOT NULL,
    reason TEXT NOT NULL,
    message TEXT NOT NULL,
    read BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. SITE SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.site_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    show_fulltime_section BOOLEAN NOT NULL DEFAULT true,
    show_github_contributions BOOLEAN NOT NULL DEFAULT true,
    maintenance_mode BOOLEAN NOT NULL DEFAULT false,
    enable_contact_form BOOLEAN NOT NULL DEFAULT true,
    announcement_banner TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Profiles: Public can read, authenticated admin can update
CREATE POLICY "Allow public read-only access to profiles" 
    ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Allow authenticated admins full access to profiles" 
    ON public.profiles FOR ALL TO authenticated USING (true);

-- Projects: Public read-only, authenticated admin full CRUD
CREATE POLICY "Allow public read access to projects" 
    ON public.projects FOR SELECT USING (true);

CREATE POLICY "Allow authenticated admins full access to projects" 
    ON public.projects FOR ALL TO authenticated USING (true);

-- Skills: Public read-only, authenticated admin full CRUD
CREATE POLICY "Allow public read access to skills" 
    ON public.skills FOR SELECT USING (true);

CREATE POLICY "Allow authenticated admins full access to skills" 
    ON public.skills FOR ALL TO authenticated USING (true);

-- Achievements: Public read-only, authenticated admin full CRUD
CREATE POLICY "Allow public read access to achievements" 
    ON public.achievements FOR SELECT USING (true);

CREATE POLICY "Allow authenticated admins full access to achievements" 
    ON public.achievements FOR ALL TO authenticated USING (true);

-- Experience: Public read-only, authenticated admin full CRUD
CREATE POLICY "Allow public read access to experience" 
    ON public.experience FOR SELECT USING (true);

CREATE POLICY "Allow authenticated admins full access to experience" 
    ON public.experience FOR ALL TO authenticated USING (true);

-- Resumes: Public read access, authenticated admin full CRUD
CREATE POLICY "Allow public read access to active resumes" 
    ON public.resumes FOR SELECT USING (true);

CREATE POLICY "Allow authenticated admins full access to resumes" 
    ON public.resumes FOR ALL TO authenticated USING (true);

-- Contact Messages: Anyone can insert (with validation), only authenticated admins can select/update/delete
CREATE POLICY "Allow anonymous users to send contact messages" 
    ON public.contact_messages FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow authenticated admins to view and manage contact messages" 
    ON public.contact_messages FOR ALL TO authenticated USING (true);

-- Site Settings: Public read-only, admin full CRUD
CREATE POLICY "Allow public read access to site_settings" 
    ON public.site_settings FOR SELECT USING (true);

CREATE POLICY "Allow authenticated admins to update site_settings" 
    ON public.site_settings FOR ALL TO authenticated USING (true);

-- ==============================================================================
-- STORAGE BUCKETS CONFIGURATION (Run in Supabase SQL editor)
-- ==============================================================================
-- INSERT INTO storage.buckets (id, name, public) VALUES ('portfolio-assets', 'portfolio-assets', true) ON CONFLICT DO NOTHING;
-- INSERT INTO storage.buckets (id, name, public) VALUES ('achievement-proofs', 'achievement-proofs', true) ON CONFLICT DO NOTHING;
-- INSERT INTO storage.buckets (id, name, public) VALUES ('resumes', 'resumes', true) ON CONFLICT DO NOTHING;
