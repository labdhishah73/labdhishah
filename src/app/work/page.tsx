"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AppShell from "@/components/AppShell";
import { PROJECTS } from "@/data/portfolio";

const DOMAINS = ["All", "CV & Spatial", "Climate ML", "Full-Stack", "DSA & Web"] as const;

export default function WorkPage() {
  const [filter, setFilter] = useState<(typeof DOMAINS)[number]>("All");

  const visible =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.domain === filter);

  return (
    <AppShell>
      {/* Header */}
      <section className="pt-28 pb-14 px-4 sm:px-8 border-b border-[#473335]/15 dark:border-white/10 bg-white dark:bg-[#0e0c0d] line-grid">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center gap-3 font-mono text-xs uppercase text-[#473335]/75 dark:text-[#f5efe6]/75">
            <span className="font-bold text-[#473335] dark:text-[#f5efe6]">[L.02/05]</span>
            <span className="w-6 h-px bg-[#473335]/30 dark:bg-white/30" />
            <span>&gt; SELECTED WORK</span>
            <span className="flex-1 h-px bg-[#473335]/15 dark:bg-white/15" />
          </div>

          <h1 className="font-sans text-4xl sm:text-6xl font-medium tracking-[-0.05em]">
            Systems &amp;{" "}
            <span className="editorial-italic text-[#B0413E]">Case Studies</span>.
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-[#473335]/75 dark:text-[#f5efe6]/75 max-w-[60ch] text-sm sm:text-base">
              Applied ML, computer vision, climate research, and full-stack builds.
            </p>
            <a
              href="https://github.com/labdhishah73"
              target="_blank"
              rel="noreferrer"
              className="group h-11 inline-flex items-center gap-2.5 px-5 bg-[#473335] dark:bg-white text-white dark:text-[#0e0c0d] font-mono text-xs font-medium uppercase tracking-[0.02em] hover:bg-[#B0413E] dark:hover:bg-[#FCAA67] active:translate-y-px transition-colors shrink-0"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
              </svg>
              <span>GitHub @labdhishah73</span>
              <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </div>

          {/* Sharp 0px Filter Cells */}
          <div className="flex flex-wrap gap-2 pt-2">
            {DOMAINS.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setFilter(d)}
                className={`px-3.5 py-2 font-mono text-xs uppercase tracking-[0.02em] border transition-colors cursor-pointer ${
                  filter === d
                    ? "bg-[#B0413E] text-white border-[#B0413E] font-medium"
                    : "bg-[#fafafa] dark:bg-[#171415] text-[#473335] dark:text-[#f5efe6] border-[#473335]/20 dark:border-white/15 hover:border-[#473335] dark:hover:border-white"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tight 8px Grid of Sharp 0px Case Study Cells */}
      <section className="bg-[#fafafa] dark:bg-[#141112] py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-2">
          {visible.map((proj) => (
            <motion.article
              key={proj.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="group bg-white dark:bg-[#171415] border border-[#473335]/15 dark:border-white/15 flex flex-col justify-between hover:border-[#473335] dark:hover:border-white transition-colors"
            >
              <div>
                <div
                  className="p-6 text-white"
                  style={{ backgroundColor: proj.accent }}
                >
                  <div className="flex items-center justify-between font-mono text-xs mb-4">
                    <span className="px-2 py-0.5 bg-black/25 uppercase">
                      {proj.domain}
                    </span>
                    <span className="opacity-90">
                      // {proj.index} · {proj.year}
                    </span>
                  </div>
                  <h2 className="font-sans text-2xl sm:text-3xl font-medium tracking-[-0.03em]">
                    {proj.title}
                  </h2>
                  <p className="font-mono text-xs opacity-90 mt-1.5">
                    {proj.tagline}
                  </p>
                </div>

                <div className="p-6 space-y-5">
                  <p className="text-sm sm:text-base text-[#473335]/85 dark:text-[#f5efe6]/85 leading-relaxed max-w-[60ch]">
                    {proj.description}
                  </p>

                  <div className="space-y-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#473335]/60 dark:text-[#f5efe6]/60 block font-bold">
                      Architecture &amp; Pipeline
                    </span>
                    <ul className="space-y-1.5">
                      {proj.architecture.map((step) => (
                        <li
                          key={step}
                          className="font-mono text-xs text-[#473335] dark:text-[#f5efe6] bg-[#fafafa] dark:bg-[#0e0c0d] border border-[#473335]/15 dark:border-white/10 px-3 py-2"
                        >
                          → {step}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 font-mono text-[11px] uppercase bg-[#fafafa] dark:bg-[#0e0c0d] border border-[#473335]/15 dark:border-white/15"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#fafafa] dark:bg-[#0e0c0d] border-t border-[#473335]/15 dark:border-white/10 flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-[#473335]/75 dark:text-[#f5efe6]/75">
                  {proj.metrics}
                </span>
                <a
                  href={proj.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#473335] text-white font-mono text-xs font-medium uppercase hover:bg-[#B0413E] transition-colors shrink-0"
                >
                  <span>GitHub</span>
                  <span>↗</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
