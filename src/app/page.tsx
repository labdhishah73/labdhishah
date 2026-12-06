"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Cpu, Layers, FlaskConical, Mail } from "lucide-react";
import AppShell from "@/components/AppShell";
import FloatingCursors from "@/components/FloatingCursors";
import { PROFILE, PROJECTS } from "@/data/portfolio";

const TYPED_PHRASES = [
  "MODELS THAT REASON",
  "SYSTEMS THAT SCALE",
  "CODE THAT SHIPS",
  "DATA INTO SIGNAL",
];

const HOOD_MODES = [
  {
    id: "vision",
    label: "01 · Vision",
    title: "Street-Level Spatial Intelligence",
    pipeline: ["Mapillary Imagery", "SegFormer + YOLOv8 + CLIP", "H3 Hex Grid Score"],
    note: "Powers VibePune: turning raw street photos, GTFS transit, and WAQI into neighbourhood rankings.",
    href: "/work",
  },
  {
    id: "climate",
    label: "02 · Climate ML",
    title: "Satellite Rainfall Bias Correction",
    pipeline: ["IMERG / CHIRPS / ERA5", "DPBA Flood Diagnostics", "XGBoost + BMA Merge"],
    note: "Powers Terrain: evaluating and correcting satellite precipitation across Tapi & Godavari basins.",
    href: "/work",
  },
  {
    id: "fullstack",
    label: "03 · Full-Stack",
    title: "Production ML APIs & Interfaces",
    pipeline: ["62-Feature RF Model", "FastAPI + RBAC", "React + PostgreSQL"],
    note: "Powers Intervenix: bridging Scikit-learn inference with role-based web dashboards.",
    href: "/work",
  },
];

export default function HomePage() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [hoodIndex, setHoodIndex] = useState(0);

  // Eye-catching typewriter loop
  useEffect(() => {
    const full = TYPED_PHRASES[phraseIdx];
    const speed = isDeleting ? 45 : 75;

    const timer = setTimeout(() => {
      if (!isDeleting && typedText.length < full.length) {
        setTypedText(full.slice(0, typedText.length + 1));
      } else if (!isDeleting && typedText.length === full.length) {
        setTimeout(() => setIsDeleting(true), 1300);
      } else if (isDeleting && typedText.length > 0) {
        setTypedText(full.slice(0, typedText.length - 1));
      } else if (isDeleting && typedText.length === 0) {
        setIsDeleting(false);
        setPhraseIdx((prev) => (prev + 1) % TYPED_PHRASES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, phraseIdx]);

  const activeHood = HOOD_MODES[hoodIndex];

  return (
    <AppShell>
      {/* 1. CLEAN FULL-VIEWPORT OPENING STAGE */}
      <section className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 px-4 sm:px-8 bg-white border-b border-[#473335]/10 overflow-hidden">
        {/* Floating Cursors flying in to assemble the page */}
        <FloatingCursors />

        <div className="max-w-7xl w-full mx-auto flex justify-end relative z-20" />

        {/* Centerpiece Identity + Typing Selection-Handle Headline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl w-full mx-auto flex flex-col items-center text-center my-auto py-12 relative z-20"
        >
          <div className="flex flex-col items-center gap-1.5 mb-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#548687] font-bold">
              {PROFILE.roleBadge}
            </span>
            <span className="font-sans text-xl font-bold tracking-tight text-[#473335]">
              {PROFILE.name}
            </span>
          </div>

          {/* Selection-Handle Typing Block */}
          <div className="w-full max-w-4xl space-y-3">
            <div className="flex justify-end pr-2 sm:pr-6">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#473335]/65">
                DESIGNING &amp; ENGINEERING
              </span>
            </div>

            <div className="relative inline-block px-5 sm:px-10 py-3 bg-[#548687]/10 min-w-[280px] sm:min-w-[540px]">
              {/* Left Selection Handle */}
              <motion.span
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute -top-6 left-0 bottom-0 w-[2px] bg-[#B0413E] origin-top"
              >
                <span className="absolute -top-2 -left-[7px] w-4 h-4 rounded-full bg-[#B0413E]" />
              </motion.span>

              {/* Right Selection Handle */}
              <motion.span
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute top-0 -bottom-6 right-0 w-[2px] bg-[#B0413E] origin-bottom"
              >
                <span className="absolute -bottom-2 -left-[7px] w-4 h-4 rounded-full bg-[#B0413E]" />
              </motion.span>

              <h1 className="font-sans text-3xl sm:text-6xl md:text-7xl font-medium tracking-tight text-[#473335] leading-none min-h-[1.05em] flex items-center justify-center">
                <span>{typedText}</span>
                <span className="inline-block w-[3px] h-[0.9em] bg-[#B0413E] ml-1.5 animate-pulse" />
              </h1>
            </div>

            <div className="flex justify-start pl-2 sm:pl-6 pt-2">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#473335]/65">
                UNDER THE HOOD.
              </span>
            </div>
          </div>
        </motion.div>

        {/* Bottom Anchor Row */}
        <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-20">
          {/* Bottom-Left Status */}
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#473335]/75">
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#548687]" />
              Open to Internships
            </span>
            <span className="text-[#473335]/25">|</span>
            <span>{PROFILE.targetRoles.join(" · ")}</span>
          </div>

          {/* Bottom-Right Bio + Clean Rectangular CTAs */}
          <div className="max-w-md space-y-3">
            <p className="text-xs sm:text-sm text-[#473335]/75 leading-relaxed">
              {PROFILE.heroBio}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#473335] text-white font-mono text-[11px] uppercase tracking-wider hover:bg-[#B0413E] transition-colors"
              >
                Explore Work
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#473335] border border-[#473335]/25 font-mono text-[11px] uppercase tracking-wider hover:border-[#473335] transition-colors"
              >
                View Resume
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SCROLL DETAILS: UNDER THE HOOD INSPECTOR */}
      <section className="py-20 px-4 sm:px-8 bg-[#fafafa] border-b border-[#473335]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#B0413E] font-bold">
              Under the Hood
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[#473335]">
              How my systems{" "}
              <span className="editorial-italic text-[#B0413E]">connect</span>.
            </h2>
            <p className="text-sm text-[#473335]/75 leading-relaxed">
              Toggle between my core areas to inspect the exact pipelines behind
              VibePune, Terrain, and Intervenix.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#473335]/15 rounded-xl p-6 space-y-5">
            <div className="grid grid-cols-3 gap-2">
              {HOOD_MODES.map((mode, idx) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setHoodIndex(idx)}
                  className={`py-2 px-2 rounded-lg font-mono text-[11px] border text-center transition-colors cursor-pointer ${
                    idx === hoodIndex
                      ? "bg-[#473335] text-white border-[#473335] font-medium"
                      : "bg-[#fafafa] text-[#473335] border-[#473335]/15 hover:border-[#473335]/40"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <div className="space-y-4 pt-1">
              <h3 className="font-sans text-xl font-bold text-[#473335]">
                {activeHood.title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {activeHood.pipeline.map((step, i) => (
                  <div
                    key={step}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-[#fafafa] border border-[#473335]/10 font-mono text-xs"
                  >
                    <span className="text-[#B0413E] font-bold">0{i + 1}</span>
                    <span className="text-[#473335]">{step}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#473335]/75">{activeHood.note}</p>
                <Link
                  href={activeHood.href}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#B0413E] hover:underline"
                >
                  Full case studies <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MULTI-PAGE DIRECTORY */}
      <section className="bg-white text-[#473335] py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#B0413E] font-bold">
                Directory
              </span>
              <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-tight mt-1">
                Four spaces to{" "}
                <span className="editorial-italic text-[#B0413E]">explore</span>.
              </h2>
            </div>
            <span className="font-mono text-xs text-[#473335]/65">
              Press <kbd className="px-1.5 py-0.5 rounded bg-[#fafafa] border border-[#473335]/20">Ctrl+K</kbd> anytime to jump
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/work"
              className="group bg-[#fafafa] border border-[#473335]/15 rounded-xl p-7 flex flex-col justify-between hover:border-[#B0413E] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#B0413E] font-bold">
                  01 / WORK
                </span>
                <Layers className="w-5 h-5 text-[#473335]/60 group-hover:text-[#B0413E] transition-colors" />
              </div>
              <div className="mt-6 space-y-2">
                <h3 className="font-sans text-2xl font-bold group-hover:text-[#B0413E] transition-colors">
                  Projects &amp; Case Studies ({PROJECTS.length})
                </h3>
                <p className="text-sm text-[#473335]/75">
                  Deep dives into VibePune, Terrain, Intervenix, Breadcrumb,
                  SAMAY, Algorithm Visualizer, and more.
                </p>
              </div>
            </Link>

            <Link
              href="/about"
              className="group bg-[#fafafa] border border-[#473335]/15 rounded-xl p-7 flex flex-col justify-between hover:border-[#548687] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#548687] font-bold">
                  02 / ABOUT
                </span>
                <Cpu className="w-5 h-5 text-[#473335]/60 group-hover:text-[#548687] transition-colors" />
              </div>
              <div className="mt-6 space-y-2">
                <h3 className="font-sans text-2xl font-bold group-hover:text-[#548687] transition-colors">
                  3D Scroll Timeline &amp; Stack
                </h3>
                <p className="text-sm text-[#473335]/75">
                  Fly through my 2025 to 2026 build journey across CSI, AViNYA,
                  TEDx MIT-WPU, research, and hackathons.
                </p>
              </div>
            </Link>

            <Link
              href="/lab"
              className="group bg-[#473335] text-white border border-[#473335] rounded-xl p-7 flex flex-col justify-between hover:bg-[#3a292b] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#FCAA67] font-bold">
                  03 / LAB
                </span>
                <FlaskConical className="w-5 h-5 text-[#FCAA67]" />
              </div>
              <div className="mt-6 space-y-2">
                <h3 className="font-sans text-2xl font-bold">
                  Interactive Algo &amp; Spatial{" "}
                  <span className="editorial-italic text-[#FCAA67]">Lab</span>
                </h3>
                <p className="text-sm text-white/80">
                  Run a live BFS pathfinding visualizer and tweak VibePune&apos;s
                  H3 neighbourhood scoring weights.
                </p>
              </div>
            </Link>

            <Link
              href="/contact"
              className="group bg-[#fafafa] border border-[#473335]/15 rounded-xl p-7 flex flex-col justify-between hover:border-[#B0413E] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#B0413E] font-bold">
                  04 / CONTACT
                </span>
                <Mail className="w-5 h-5 text-[#473335]/60 group-hover:text-[#B0413E] transition-colors" />
              </div>
              <div className="mt-6 space-y-2">
                <h3 className="font-sans text-2xl font-bold group-hover:text-[#B0413E] transition-colors">
                  Internships, Resume &amp; Connect
                </h3>
                <p className="text-sm text-[#473335]/75">
                  Looking for Full-Stack, AI, ML, and DL internships. Grab my
                  resume or send a quick note.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
