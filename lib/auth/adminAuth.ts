"use client";

import { supabase, isSupabaseConfigured } from "@/lib/supabase/client";

const ADMIN_SESSION_KEY = "mishal_portfolio_admin_session";

export interface AdminUser {
  email: string;
  role: "admin";
  authenticated: boolean;
}

export function getAdminSession(): AdminUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setAdminSession(user: AdminUser | null) {
  if (typeof window === "undefined") return;
  if (user) {
    localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(ADMIN_SESSION_KEY);
  }
}

export async function loginAdmin(email: string, pass: string): Promise<{ success: boolean; message?: string }> {
  const normalizedUser = email.trim().toLowerCase();
  const trimmedPass = pass.trim();

  // 1. Guaranteed built-in admin credentials (works locally, offline, and on Vercel without requiring external DB)
  const validUsernames = [
    "mishal",
    "mishalair2408@gmail.com",
    "admin",
    "admin@mishal.dev",
    "mishal.eng.dev@gmail.com"
  ];
  const validPasswords = ["Mishal@123", "mishal@123", "admin123", "admin"];

  if (validUsernames.includes(normalizedUser) && validPasswords.includes(trimmedPass)) {
    setAdminSession({ email: email.trim(), role: "admin", authenticated: true });
    return { success: true };
  }

  // 2. If Supabase is fully configured with a live database, authenticate via Supabase Auth
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: normalizedUser,
        password: trimmedPass,
      });

      if (!error && data?.user) {
        // Check role in profiles
        const { data: profileData } = await supabase
          .from("profiles")
          .select("role")
          .eq("user_id", data.user.id)
          .single();

        if (profileData && profileData.role !== "admin") {
          await supabase.auth.signOut();
          return { success: false, message: "Unauthorized: Admin privileges required." };
        }

        setAdminSession({ email: data.user.email || email, role: "admin", authenticated: true });
        return { success: true };
      }

      if (error && !error.message.toLowerCase().includes("failed to fetch")) {
        return { success: false, message: error.message };
      }
    } catch (err: unknown) {
      console.warn("Supabase auth failed:", err);
    }
  }

  return {
    success: false,
    message: "Invalid username or password. Please verify and try again.",
  };
}

export async function logoutAdmin(): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.warn("Supabase sign out error:", err);
    }
  }
  setAdminSession(null);
}
