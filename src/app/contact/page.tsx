"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Copy, FileText, Send } from "lucide-react";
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
      <section className="pt-28 pb-14 px-4 sm:px-8 border-b border-[#473335]/15 dark:border-white/10 bg-white dark:bg-[#0e0c0d] line-grid">
        <div className="max-w-7xl mx-auto space-y-5">
          <div className="flex items-center gap-3 font-mono text-xs uppercase text-[#473335]/75 dark:text-[#f5efe6]/75">
            <span className="font-bold text-[#473335] dark:text-[#f5efe6]">[L.05/05]</span>
            <span className="w-6 h-px bg-[#473335]/30 dark:bg-white/30" />
            <span>&gt; CONTACT</span>
            <span className="flex-1 h-px bg-[#473335]/15 dark:bg-white/15" />
          </div>

          <h1 className="font-sans text-4xl sm:text-6xl font-medium tracking-[-0.05em]">
            Let&apos;s build something{" "}
            <span className="editorial-italic text-[#B0413E]">meaningful</span>.
          </h1>
          <p className="text-[#473335]/75 dark:text-[#f5efe6]/75 max-w-[60ch] text-sm sm:text-base">
            {PROFILE.availability}, based in {PROFILE.location}.
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {PROFILE.targetRoles.map((role) => (
              <span
                key={role}
                className="px-2.5 py-1 font-mono text-xs uppercase font-medium bg-[#FCAA67]/25 text-[#473335] dark:text-[#f5efe6] border border-[#FCAA67]/60"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="bg-[#fafafa] dark:bg-[#141112] py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-2">
          {/* Left: Info Cells */}
          <div className="lg:col-span-5 flex flex-col gap-2">
            <button
              type="button"
              onClick={copyEmail}
              className="w-full bg-white dark:bg-[#171415] border border-[#473335]/15 dark:border-white/15 p-6 text-left hover:border-[#473335] dark:hover:border-white transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between font-mono text-xs text-[#473335]/60 dark:text-[#f5efe6]/60 mb-2">
                <span>// DIRECT EMAIL</span>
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
              className="group w-full bg-[#548687] text-white p-6 flex items-center justify-between hover:bg-[#473335] transition-colors"
            >
              <div>
                <span className="font-mono text-[11px] uppercase opacity-80 block">
                  // FOR RECRUITERS
                </span>
                <span className="font-sans text-xl font-medium tracking-[-0.02em]">
                  View / Download Resume
                </span>
              </div>
              <FileText className="w-5 h-5 transition-transform duration-150 group-hover:rotate-6" />
            </Link>

            {/* Dotted Leader Social Links */}
            <div className="bg-white dark:bg-[#171415] border border-[#473335]/15 dark:border-white/15 p-6 space-y-3">
              <span className="font-mono text-[11px] uppercase text-[#473335]/60 dark:text-[#f5efe6]/60 block">
                // LINKS
              </span>
              {PROFILE.socials
                .filter((s) => s.label !== "Email")
                .map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-2 font-mono text-xs hover:text-[#B0413E] transition-colors"
                  >
                    <span className="font-bold">{s.label}</span>
                    <span className="flex-1 border-b border-dashed border-[#473335]/20 dark:border-white/20" />
                    <span className="opacity-70">{s.handle}</span>
                    <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                ))}
            </div>

            <div className="bg-[#473335] text-white p-6 flex items-center justify-between font-mono text-xs">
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
            className="lg:col-span-7 bg-white dark:bg-[#171415] border border-[#473335]/15 dark:border-white/15 p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-sans text-2xl font-medium tracking-[-0.03em]">
                  Send a note
                </h2>
                <span className="font-mono text-xs opacity-45">// FORM</span>
              </div>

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
              className="h-12 inline-flex items-center justify-center gap-2 px-6 bg-[#B0413E] text-white font-mono text-xs font-medium uppercase tracking-[0.02em] hover:bg-[#473335] active:translate-y-px transition-colors cursor-pointer"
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
