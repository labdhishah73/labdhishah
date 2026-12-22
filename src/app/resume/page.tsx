"use client";

import { Printer, ArrowLeft, Download } from "lucide-react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import { PROFILE, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";

export default function ResumePage() {
  return (
    <AppShell>
      <section className="pt-28 pb-16 px-4 sm:px-8 bg-[#fafafa] dark:bg-[#141112] text-[#473335] dark:text-[#f5efe6]">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="no-print flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium hover:text-[#B0413E]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to About
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="/Labdhi_Shah_Resume.pdf"
                download="Labdhi_Shah_Resume.pdf"
                className="h-11 inline-flex items-center gap-2 px-5 bg-[#B0413E] text-white font-mono text-xs font-medium uppercase hover:bg-[#473335] active:translate-y-px transition-colors"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="h-11 inline-flex items-center gap-2 px-5 bg-white dark:bg-[#171415] text-[#473335] dark:text-[#f5efe6] border border-[#473335]/25 dark:border-white/20 font-mono text-xs font-medium uppercase hover:border-[#473335] dark:hover:border-white active:translate-y-px transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Print
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-[#171415] border border-[#473335]/20 dark:border-white/15 p-8 sm:p-12 space-y-8">
            <header className="border-b border-[#473335]/15 dark:border-white/15 pb-6 space-y-2">
              <h1 className="font-sans text-4xl font-bold tracking-tight text-[#473335] dark:text-[#f5efe6]">
                {PROFILE.name}
              </h1>
              <p className="font-mono text-xs text-[#B0413E] dark:text-[#FCAA67] font-bold">
                Target Roles: {PROFILE.targetRoles.join(" · ")} Internships
              </p>
              <p className="font-mono text-xs text-[#473335]/75 dark:text-[#f5efe6]/75">
                {PROFILE.location} · {PROFILE.email} · github.com/labdhishah73 ·
                linkedin.com/in/labdhi--shah
              </p>
            </header>

            <section className="space-y-2">
              <h2 className="font-mono text-xs uppercase font-bold text-[#548687]">
                Summary
              </h2>
              <p className="text-sm leading-relaxed text-[#473335] dark:text-[#f5efe6]/90">
                {PROFILE.heroBio}
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-mono text-xs uppercase font-bold text-[#548687]">
                Selected Projects
              </h2>
              <div className="space-y-4">
                {PROJECTS.slice(0, 6).map((p) => (
                  <div key={p.id} className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-sans font-bold text-base text-[#473335] dark:text-[#f5efe6]">
                        {p.title}
                      </h3>
                      <span className="font-mono text-[11px] text-[#473335]/65 dark:text-[#f5efe6]/60">
                        {p.year}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#473335]/85 dark:text-[#f5efe6]/80">
                      {p.description}
                    </p>
                    <p className="font-mono text-[11px] text-[#B0413E] dark:text-[#FCAA67]">
                      {p.stack.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="font-mono text-xs uppercase font-bold text-[#548687]">
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                {SKILL_GROUPS.map((g) => (
                  <div key={g.title}>
                    <span className="font-bold text-[#473335] dark:text-[#f5efe6]">
                      {g.title}:{" "}
                    </span>
                    <span className="text-[#473335]/80 dark:text-[#f5efe6]/75">
                      {g.items.join(", ")}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-1">
              <h2 className="font-mono text-xs uppercase font-bold text-[#548687]">
                Education
              </h2>
              <p className="font-sans font-bold text-sm text-[#473335] dark:text-[#f5efe6]">
                MIT World Peace University (MIT-WPU), Pune (2025 to 2029)
              </p>
              <p className="text-xs text-[#473335]/80 dark:text-[#f5efe6]/75">
                BTech, Computer Science and Engineering (AI &amp; Data Science)
                · Coursework: Data Structures, OOP, DBMS, Operating Systems
              </p>
            </section>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
