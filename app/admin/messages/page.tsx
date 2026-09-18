"use client";

import React, { useState, useEffect } from "react";
import { ContactMessage } from "@/types/portfolio";
import { fetchMessages, markMessageRead, deleteMessage } from "@/lib/data/portfolioStore";
import { Mail, MailOpen, Trash2, Reply, Calendar, Search, CheckCircle2 } from "lucide-react";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchMessages().then(setMessages);
  }, []);

  const handleMarkRead = async (id: string) => {
    const updated = await markMessageRead(id);
    setMessages(updated);
  };

  const handleDelete = async (id: string) => {
    const updated = await deleteMessage(id);
    setMessages(updated);
  };

  const filtered = messages.filter(
    (m) =>
      m.sender_name.toLowerCase().includes(search.toLowerCase()) ||
      m.sender_email.toLowerCase().includes(search.toLowerCase()) ||
      m.reason.toLowerCase().includes(search.toLowerCase()) ||
      m.message.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
            Contact Transmissions Inbox
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1">
            Incoming inquiries dispatched through the public portfolio contact form.
          </p>
        </div>

        <span className="text-xs font-mono text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30">
          Total Inquiries: {messages.length}
        </span>
      </div>

      {/* Search filter */}
      <div className="relative w-full max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        <input
          type="text"
          placeholder="Filter messages..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-3.5 py-2 bg-white/[0.03] border border-white/[0.08] focus:border-cyan-500/50 rounded-xl text-xs sm:text-sm text-white focus:outline-none"
        />
      </div>

      {/* Messages List */}
      <div className="space-y-4">
        {filtered.map((msg) => (
          <div
            key={msg.id}
            className={`p-5 sm:p-6 rounded-2xl bg-[#080a11] border transition-all ${
              msg.read ? "border-white/[0.06]" : "border-cyan-500/30 bg-[#0c0f1a]"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display font-semibold text-base text-white">
                    {msg.sender_name}
                  </span>
                  {!msg.read && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      New
                    </span>
                  )}
                </div>
                <a
                  href={`mailto:${msg.sender_email}`}
                  className="text-xs font-mono text-cyan-400 hover:underline"
                >
                  {msg.sender_email}
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                <Calendar className="w-3.5 h-3.5" />
                <span>{msg.created_at ? msg.created_at.slice(0, 16).replace("T", " ") : "Recent"}</span>
              </div>
            </div>

            <div className="mb-3">
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-white/[0.03] text-zinc-300 border border-white/[0.06]">
                Reason: {msg.reason}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed bg-white/[0.02] p-3.5 rounded-xl border border-white/[0.04] mb-4 whitespace-pre-wrap">
              {msg.message}
            </p>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/[0.04]">
              {!msg.read && (
                <button
                  onClick={() => handleMarkRead(msg.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-mono hover:bg-cyan-500/20"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Mark Read</span>
                </button>
              )}

              <a
                href={`mailto:${msg.sender_email}?subject=Re: [Portfolio Inquiry] ${encodeURIComponent(
                  msg.reason
                )}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08] text-xs font-mono hover:text-white hover:bg-white/[0.08]"
              >
                <Reply className="w-3.5 h-3.5" />
                <span>Reply via Email</span>
              </a>

              <button
                onClick={() => handleDelete(msg.id)}
                className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10"
                title="Delete message"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="py-16 text-center text-zinc-500 font-mono text-sm">
            No contact inquiries found.
          </div>
        )}
      </div>
    </div>
  );
}
