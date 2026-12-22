"use client";

import Link from "next/link";
import { FileText } from "lucide-react";
import AppShell from "@/components/AppShell";
import ZTimeline from "@/components/ZTimeline";
import { PROFILE, SKILL_GROUPS } from "@/data/portfolio";

export default function AboutPage() {
  return (
    <AppShell>
      {/* Header */}
      <section className="pt-28 pb-12 px-4 sm:px-8 border-b border-[#473335]/15 dark:border-white/10 bg-white dark:bg-[#0e0c0d] line-grid">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center gap-3 font-mono text-xs uppercase text-[#473335]/75 dark:text-[#f5efe6]/75">
            <span className="font-bold text-[#473335] dark:text-[#f5efe6]">[L.03/05]</span>
            <span className="w-6 h-px bg-[#473335]/30 dark:bg-white/30" />
            <span>&gt; ABOUT &amp; TIMELINE</span>
            <span className="flex-1 h-px bg-[#473335]/15 dark:bg-white/15" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <h1 className="font-sans text-4xl sm:text-6xl font-medium tracking-[-0.05em]">
                Two years of builds.{" "}
                <span className="editorial-italic text-[#B0413E]">
                  Scroll straight through it.
                </span>
              </h1>
              <p className="text-[#473335]/75 dark:text-[#f5efe6]/75 max-w-[60ch] text-sm sm:text-base leading-relaxed">
                {PROFILE.heroBio}
              </p>
            </div>

            <Link
              href="/resume"
              className="group h-12 inline-flex items-center gap-2.5 px-5 bg-[#B0413E] text-white font-mono text-xs font-medium uppercase tracking-[0.02em] hover:bg-[#473335] active:translate-y-px transition-colors shrink-0 self-start md:self-auto"
            >
              <FileText className="w-4 h-4" />
              <span>View / Download Resume</span>
              <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CSI-style 3D Z-Depth Scroll Timeline */}
      <ZTimeline />

      {/* Technical Stack */}
      <section className="bg-[#fafafa] dark:bg-[#141112] border-t border-[#473335]/15 dark:border-white/10 py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex items-center gap-3 font-mono text-xs uppercase text-[#473335]/75 dark:text-[#f5efe6]/75">
            <span className="font-bold text-[#473335] dark:text-[#f5efe6]">[STACK]</span>
            <span className="w-6 h-px bg-[#473335]/30 dark:bg-white/30" />
            <span>&gt; TECHNICAL TOOLKIT</span>
            <span className="flex-1 h-px bg-[#473335]/15 dark:bg-white/15" />
            <span className="hidden sm:inline">{PROFILE.targetRoles.join(" · ").toUpperCase()}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {SKILL_GROUPS.map((group, idx) => (
              <div key={group.title} className="hairline-card p-6 space-y-4 relative">
                <div className="flex items-center justify-between font-mono text-xs">
                  <h3 className="uppercase font-bold text-[#B0413E]">
                    {group.title}
                  </h3>
                  <span className="opacity-45">// 0{idx + 1}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 font-mono text-[11px] uppercase border border-[#473335]/15 dark:border-white/15 bg-[#fafafa] dark:bg-[#0e0c0d]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
