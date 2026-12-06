"use client";

import Link from "next/link";
import { FileText, ArrowUpRight } from "lucide-react";
import AppShell from "@/components/AppShell";
import ZTimeline from "@/components/ZTimeline";
import { PROFILE, SKILL_GROUPS } from "@/data/portfolio";

export default function AboutPage() {
  return (
    <AppShell>
      {/* Header */}
      <section className="pt-28 pb-12 px-4 sm:px-8 border-b border-[#473335]/10 dark:border-white/10 bg-white dark:bg-[#0e0c0d]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#473335] text-white inline-block">
              [L.03/05] · ABOUT
            </span>
            <h1 className="font-sans text-4xl sm:text-6xl font-bold tracking-tight">
              Two years of builds.{" "}
              <span className="editorial-italic text-[#B0413E]">
                Scroll straight through it.
              </span>
            </h1>
            <p className="text-[#473335]/75 dark:text-[#f5efe6]/75 max-w-2xl text-sm sm:text-base leading-relaxed">
              {PROFILE.heroBio}
            </p>
          </div>

          <Link
            href="/resume"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#B0413E] text-white font-mono text-xs font-medium hover:bg-[#473335] transition-colors shrink-0 self-start md:self-auto"
          >
            <FileText className="w-4 h-4" />
            View / Download Resume
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* CSI-style 3D Z-Depth Scroll Timeline */}
      <ZTimeline />

      {/* Technical Stack */}
      <section className="bg-[#fafafa] dark:bg-[#141112] border-t border-[#473335]/10 dark:border-white/10 py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-sans text-3xl font-bold tracking-tight">
              Technical{" "}
              <span className="editorial-italic text-[#548687]">Stack</span>
            </h2>
            <span className="font-mono text-xs text-[#473335]/70 dark:text-[#f5efe6]/70">
              Target Roles: {PROFILE.targetRoles.join(" · ")}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="hairline-card rounded-xl p-5 space-y-3">
                <h3 className="font-mono text-xs uppercase font-bold text-[#B0413E]">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-full font-mono text-xs border border-[#473335]/15 dark:border-white/15 bg-[#fafafa] dark:bg-[#0e0c0d]"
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
