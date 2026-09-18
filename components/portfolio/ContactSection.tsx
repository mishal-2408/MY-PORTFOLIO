"use client";

import React, { useState } from "react";
import { Send, Mail, Check, AlertCircle, Copy, Sparkles, MessageSquare, ArrowLeft, RotateCcw } from "lucide-react";
import confetti from "canvas-confetti";
import { Profile } from "@/types/portfolio";

interface ContactSectionProps {
  profile: Profile;
  onPrev?: () => void;
  onRestart?: () => void;
}

export default function ContactSection({ profile, onPrev, onRestart }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    reason: "Software Engineering Internship",
    message: "",
    honeypot: "", // Hidden spam trap
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const contactReasons = [
    "Software Engineering Internship",
    "Pre-Placement Offer (PPO) / Full-Time",
    "Open Source & Hackathon Collaboration",
    "Technical Mentorship / Project Discussion",
    "Other Professional Inquiry",
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check
    if (formData.honeypot) {
      setStatus("success");
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus("error");
      setErrorMessage("Please complete all required fields.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          reason: formData.reason,
          message: formData.message,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to dispatch message.");
      }

      setStatus("success");
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: ["#00f2fe", "#4facfe", "#8b5cf6", "#ffffff"],
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        reason: "Software Engineering Internship",
        message: "",
        honeypot: "",
      });
    } catch (err: unknown) {
      console.error(err);
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again or email directly."
      );
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-[#030305] border-t border-white/[0.04]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider uppercase mb-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>06 // Connect & Opportunities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Initiate Contact
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-lg mt-3 font-sans leading-relaxed">
            Interested in discussing an internship, hackathon collaboration, or software engineering project? Reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Direct Channels Card (2 cols) */}
          <div className="lg:col-span-2 p-6 sm:p-7 rounded-2xl bg-[#080a11] border border-white/[0.07] flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-display font-bold text-white mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Direct Contact Details</span>
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed mb-6">
                Messages dispatched here are logged in the portfolio inbox and delivered directly to my personal developer inbox.
              </p>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-zinc-500 block uppercase">
                        Primary Email
                      </span>
                      <span className="text-xs text-zinc-200 font-mono truncate block max-w-[170px]">
                        {profile.email}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={handleCopyEmail}
                    type="button"
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-cyan-300 hover:bg-white/[0.06] transition-colors"
                    title="Copy Email"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <span className="text-[10px] font-mono text-zinc-500 block uppercase mb-1">
                    Response Window
                  </span>
                  <span className="text-xs text-zinc-300 font-sans">
                    Typically within 24 hours on weekdays.
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.06]">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{profile.availability}</span>
              </div>
            </div>
          </div>

          {/* Contact Form (3 cols) */}
          <div className="lg:col-span-3 p-6 sm:p-8 rounded-2xl bg-[#090c14] border border-white/[0.08] shadow-xl shadow-black/60">
            {status === "success" ? (
              <div className="py-12 flex flex-col items-center text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                  <Check className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-display font-bold text-white">
                  Message Dispatched Successfully!
                </h4>
                <p className="text-xs sm:text-sm text-zinc-400 max-w-sm font-sans">
                  Thank you for reaching out. I have received your message and will respond to your email shortly.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  type="button"
                  className="mt-4 px-4 py-2 rounded-xl text-xs font-mono bg-white/[0.05] text-zinc-300 border border-white/[0.1] hover:bg-white/[0.1] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot field (hidden from real users) */}
                <input
                  type="text"
                  name="website_anti_bot_field"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  className="hidden"
                  aria-hidden="true"
                />

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-zinc-300 mb-1.5">
                      Your Name <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white/[0.03] border border-white/[0.08] focus:border-cyan-500/50 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-zinc-300 mb-1.5">
                      Your Email <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white/[0.03] border border-white/[0.08] focus:border-cyan-500/50 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 transition-colors"
                    />
                  </div>
                </div>

                {/* Purpose Selection */}
                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1.5">
                    Reason for Contact <span className="text-cyan-400">*</span>
                  </label>
                  <select
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0a0d15] border border-white/[0.08] focus:border-cyan-500/50 rounded-xl text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 transition-colors"
                  >
                    {contactReasons.map((reason) => (
                      <option key={reason} value={reason}>
                        {reason}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1.5">
                    Message Body <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Provide details regarding the role, project, or opportunity..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white/[0.03] border border-white/[0.08] focus:border-cyan-500/50 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 transition-colors resize-none"
                  />
                </div>

                {/* Error Banner */}
                {status === "error" && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/25 flex items-center gap-2 text-xs text-red-300">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 text-zinc-950 font-semibold text-sm hover:opacity-95 shadow-lg shadow-cyan-500/20 transition-all disabled:opacity-50"
                >
                  {status === "submitting" ? (
                    <span className="font-mono text-xs">Dispatching Transmission...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Step Navigation Bar (Item 4 in feedback) */}
        {(onPrev || onRestart) && (
          <div className="mt-16 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
            {onPrev ? (
              <button
                onClick={onPrev}
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-zinc-400" />
                <span>← Back: Work Experience</span>
              </button>
            ) : <div />}

            {onRestart && (
              <button
                onClick={onRestart}
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-mono text-xs hover:bg-cyan-500/25 hover:text-white transition-all cursor-pointer shadow-sm"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Return to Start / Overview</span>
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
