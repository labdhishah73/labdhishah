"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, FileText, Send } from "lucide-react";
import AppShell from "@/components/AppShell";
import { PROFILE } from "@/data/portfolio";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const update = () => {
      try {
        setLocalTime(
          new Date().toLocaleTimeString("en-US", {
            timeZone: PROFILE.timezone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
          })
        );
      } catch {
        setLocalTime(new Date().toLocaleTimeString());
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <AppShell>
      {/* Header */}
      <section className="pt-28 pb-14 px-4 sm:px-8 border-b border-[#473335]/10 dark:border-white/10 bg-white dark:bg-[#0e0c0d]">
        <div className="max-w-7xl mx-auto space-y-4">
          <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#473335] text-white inline-block">
            [L.05/05] · CONTACT
          </span>
          <h1 className="font-sans text-4xl sm:text-6xl font-bold tracking-tight">
            Let&apos;s build something{" "}
            <span className="editorial-italic text-[#B0413E]">meaningful</span>.
          </h1>
          <p className="text-[#473335]/75 dark:text-[#f5efe6]/75 max-w-2xl text-sm sm:text-base">
            {PROFILE.availability}, based in {PROFILE.location}.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {PROFILE.targetRoles.map((role) => (
              <span
                key={role}
                className="px-3 py-1 rounded-full font-mono text-xs font-medium bg-[#FCAA67]/25 text-[#473335] dark:text-[#f5efe6] border border-[#FCAA67]/60"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="bg-[#fafafa] dark:bg-[#141112] py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Info Cards */}
          <div className="lg:col-span-5 space-y-5">
            <button
              type="button"
              onClick={copyEmail}
              className="w-full bg-white dark:bg-[#171415] border border-[#473335]/15 dark:border-white/15 rounded-xl p-6 text-left hover:border-[#473335]/50 dark:hover:border-white/40 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between font-mono text-xs text-[#473335]/60 dark:text-[#f5efe6]/60 mb-2">
                <span>DIRECT EMAIL</span>
                {copied ? (
                  <span className="flex items-center gap-1 text-[#B0413E] font-bold">
                    <Check className="w-3.5 h-3.5" /> COPIED
                  </span>
                ) : (
                  <span className="flex items-center gap-1">
                    <Copy className="w-3.5 h-3.5" /> COPY
                  </span>
                )}
              </div>
              <div className="font-mono text-sm sm:text-base font-bold break-all">
                {PROFILE.email}
              </div>
            </button>

            <Link
              href="/resume"
              className="w-full bg-[#548687] text-white rounded-xl p-6 flex items-center justify-between hover:bg-[#473335] transition-colors"
            >
              <div>
                <span className="font-mono text-[11px] uppercase opacity-80 block">
                  For Recruiters
                </span>
                <span className="font-sans text-xl font-bold">
                  View / Download Resume
                </span>
              </div>
              <FileText className="w-6 h-6" />
            </Link>

            <div className="grid grid-cols-2 gap-4">
              {PROFILE.socials
                .filter((s) => s.label !== "Email")
                .map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white dark:bg-[#171415] border border-[#473335]/15 dark:border-white/15 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-[#B0413E] transition-colors"
                  >
                    <div className="flex items-center justify-between font-mono text-xs text-[#473335]/65 dark:text-[#f5efe6]/65">
                      <span>{s.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#473335] dark:text-[#f5efe6]" />
                    </div>
                    <span className="font-mono text-xs font-bold truncate">
                      {s.handle}
                    </span>
                  </a>
                ))}
            </div>

            <div className="bg-[#473335] text-white rounded-xl p-6 flex items-center justify-between font-mono text-xs">
              <div>
                <span className="text-white/65 block text-[10px]">
                  LOCATION
                </span>
                <span className="font-bold">{PROFILE.location}</span>
              </div>
              <div className="text-right">
                <span className="text-white/65 block text-[10px]">
                  LOCAL TIME
                </span>
                <span className="text-[#FCAA67] font-bold">{localTime}</span>
              </div>
            </div>
          </div>

          {/* Right: Direct Note Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white dark:bg-[#171415] border border-[#473335]/15 dark:border-white/15 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <h2 className="font-sans text-2xl font-bold">Send a note</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-mono text-[11px] uppercase text-[#473335]/65 dark:text-[#f5efe6]/65 block mb-1">
                    Name
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full py-2 bg-transparent border-b border-[#473335]/20 dark:border-white/20 focus:border-[#473335] dark:focus:border-white outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="font-mono text-[11px] uppercase text-[#473335]/65 dark:text-[#f5efe6]/65 block mb-1">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full py-2 bg-transparent border-b border-[#473335]/20 dark:border-white/20 focus:border-[#473335] dark:focus:border-white outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-[11px] uppercase text-[#473335]/65 dark:text-[#f5efe6]/65 block mb-1">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Internship opportunity (Full-Stack / AI / ML / DL), research collaboration, or project idea..."
                  className="w-full py-2 bg-transparent border-b border-[#473335]/20 dark:border-white/20 focus:border-[#473335] dark:focus:border-white outline-none text-sm resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#B0413E] text-white font-mono text-xs font-medium uppercase tracking-wider hover:bg-[#473335] transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              {sent ? "Message recorded!" : "Send message"}
            </button>
          </form>
        </div>
      </section>
    </AppShell>
  );
}
