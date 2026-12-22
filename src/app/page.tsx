"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Layers,
  FlaskConical,
  Mail,
  Camera,
  Satellite,
  Database,
  BrainCircuit,
  MapPin,
  Server,
} from "lucide-react";
import AppShell from "@/components/AppShell";
import { StickerTrailLayer, useStickerTrail } from "@/components/StickerTrail";
import { PROFILE, PROJECTS } from "@/data/portfolio";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*";
const HERO_STATES = [
  { lead: "Systems that", accent: "scale.", color: "#B0413E", sub: "FULL-STACK & DISTRIBUTED" },
  { lead: "Models that", accent: "reason.", color: "#548687", sub: "APPLIED AI & DEEP LEARNING" },
  { lead: "Vision that", accent: "maps.", color: "#d97706", sub: "COMPUTER VISION & SPATIAL" },
  { lead: "Code that", accent: "ships.", color: "#7c3aed", sub: "FROM RESEARCH TO PRODUCTION" },
];

const HOOD_MODES = [
  {
    id: "vision",
    label: "01 · VISION",
    title: "Street-Level Spatial Intelligence",
    nodes: [
      { title: "Mapillary + GTFS", sub: "Street Imagery & Transit", icon: Camera, color: "#548687" },
      { title: "SegFormer + YOLOv8", sub: "CLIP Feature Extraction", icon: BrainCircuit, color: "#B0413E" },
      { title: "H3 Hex Grid", sub: "Pune Neighbourhood Score", icon: MapPin, color: "#FCAA67" },
    ],
    note: "Powers VibePune: turning raw street photos, GTFS transit, and WAQI into neighbourhood rankings.",
    href: "/work",
  },
  {
    id: "climate",
    label: "02 · CLIMATE ML",
    title: "Satellite Rainfall Bias Correction",
    nodes: [
      { title: "IMERG + CHIRPS", sub: "Satellite & Ground Truth", icon: Satellite, color: "#548687" },
      { title: "DPBA + XGBoost", sub: "RF & Bayesian Averaging", icon: BrainCircuit, color: "#B0413E" },
      { title: "River Basins", sub: "Tapi & Godavari Forecasts", icon: MapPin, color: "#FCAA67" },
    ],
    note: "Powers Terrain: evaluating and correcting satellite precipitation across Tapi & Godavari basins.",
    href: "/work",
  },
  {
    id: "fullstack",
    label: "03 · FULL-STACK",
    title: "Production ML APIs & Interfaces",
    nodes: [
      { title: "PostgreSQL", sub: "62 Applicant Features", icon: Database, color: "#548687" },
      { title: "Random Forest", sub: "Low / Med / High Risk", icon: BrainCircuit, color: "#B0413E" },
      { title: "FastAPI + React", sub: "RBAC Analyst Dashboard", icon: Server, color: "#FCAA67" },
    ],
    note: "Powers the Loan Risk Prediction Platform: bridging Scikit-learn inference with role-based web dashboards.",
    href: "/work",
  },
];

export default function HomePage() {
  const [stateIdx, setStateIdx] = useState(0);
  const [scrambledSub, setScrambledSub] = useState(HERO_STATES[0].sub);
  const [hoodIndex, setHoodIndex] = useState(0);
  const { items: trailItems, onMouseMove: handleHeroMouseMove } = useStickerTrail();

  useEffect(() => {
    const interval = setInterval(() => {
      setStateIdx((prev) => (prev + 1) % HERO_STATES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const target = HERO_STATES[stateIdx].sub;
    let frame = 0;
    const totalFrames = 14;
    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const decoded = target
        .split("")
        .map((ch, idx) => {
          if (ch === " " || ch === "&") return ch;
          if (idx / target.length < progress) return ch;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join("");
      setScrambledSub(decoded);
      if (frame >= totalFrames) clearInterval(timer);
    }, 32);
    return () => clearInterval(timer);
  }, [stateIdx]);

  const activeHero = HERO_STATES[stateIdx];
  const activeHood = HOOD_MODES[hoodIndex];

  return (
    <AppShell>
      {/* 1. GRAPH-PAPER OPENING STAGE */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 px-4 sm:px-8 bg-white dark:bg-[#0e0c0d] line-grid border-b border-[#473335]/15 dark:border-white/10 overflow-hidden"
      >
        <StickerTrailLayer items={trailItems} />

        <div className="max-w-7xl w-full mx-auto flex justify-between items-center font-mono text-[11px] text-[#473335]/55 dark:text-[#f5efe6]/55 relative z-20">
          <span>[L.01/05]</span>
          <span>18.5204° N, 73.8567° E</span>
        </div>

        {/* Centerpiece Identity + Architectural Crop-Mark Kinetic Headline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="max-w-5xl w-full mx-auto flex flex-col items-center text-center my-auto py-12 relative z-20"
        >
          <div className="flex flex-col items-center gap-1.5 mb-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#548687] font-bold">
              {PROFILE.roleBadge}
            </span>
            <span className="font-sans text-xl font-bold tracking-[-0.03em]">
              {PROFILE.name}
            </span>
          </div>

          <div className="relative px-8 sm:px-14 py-8 sm:py-10 bg-white/80 dark:bg-[#0e0c0d]/80 border border-[#473335]/15 dark:border-white/15">
            {/* Signature Corner Squares */}
            <span className="absolute top-1.5 left-1.5 w-2.5 h-2.5 bg-[#B0413E]" />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#B0413E]" />
            <span className="absolute bottom-1.5 left-1.5 w-2.5 h-2.5 bg-[#548687]" />
            <span className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 bg-[#548687]" />

            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#473335]/65 dark:text-[#f5efe6]/65 mb-4">
              {scrambledSub}
            </div>

            <motion.h1
              key={activeHero.lead + activeHero.accent}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="font-sans text-4xl sm:text-7xl md:text-8xl font-medium tracking-[-0.05em] text-[#473335] dark:text-[#f5efe6] leading-none"
            >
              {activeHero.lead}{" "}
              <span
                style={{ color: activeHero.color }}
                className="editorial-italic font-normal"
              >
                {activeHero.accent}
              </span>
            </motion.h1>

            <div className="flex items-center justify-center gap-1.5 mt-6">
              {HERO_STATES.map((st, idx) => (
                <button
                  key={st.sub}
                  type="button"
                  onClick={() => setStateIdx(idx)}
                  aria-label={`Show ${st.lead} ${st.accent}`}
                  style={{
                    backgroundColor: idx === stateIdx ? st.color : undefined,
                  }}
                  className={`h-1.5 transition-all cursor-pointer ${
                    idx === stateIdx
                      ? "w-6"
                      : "w-2 bg-[#473335]/20 dark:bg-white/20 hover:bg-[#473335]/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom Anchor Row with Sharp 48px Mechanical Buttons */}
        <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-20">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#473335]/75 dark:text-[#f5efe6]/75">
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 bg-[#548687]" />
              OPEN TO INTERNSHIPS
            </span>
            <span className="opacity-30">|</span>
            <span>{PROFILE.targetRoles.join(" · ").toUpperCase()}</span>
          </div>

          <div className="max-w-md space-y-3">
            <p className="text-xs sm:text-sm text-[#473335]/75 dark:text-[#f5efe6]/75 leading-relaxed max-w-[52ch]">
              {PROFILE.heroBio}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/work"
                className="group h-12 inline-flex items-center gap-3 px-5 bg-[#473335] dark:bg-[#B0413E] text-white font-mono text-xs font-medium uppercase tracking-[0.02em] hover:bg-[#B0413E] dark:hover:bg-[#548687] active:translate-y-px transition-colors"
              >
                <span className="w-2 h-2 bg-white transition-transform duration-150 group-hover:translate-x-0.5 group-hover:scale-125" />
                <span>Explore Work</span>
              </Link>
              <Link
                href="/resume"
                className="group h-12 inline-flex items-center gap-2 px-5 bg-white dark:bg-[#171415] text-[#473335] dark:text-[#f5efe6] border border-[#473335]/30 dark:border-white/25 font-mono text-xs font-medium uppercase tracking-[0.02em] hover:bg-[#473335] hover:text-white dark:hover:bg-white dark:hover:text-[#0e0c0d] active:translate-y-px transition-colors"
              >
                <span>View Resume</span>
                <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PICTORIAL "HOW MY SYSTEMS CONNECT" DIAGRAM */}
      <section className="py-20 px-4 sm:px-8 bg-[#fafafa] dark:bg-[#141112] border-b border-[#473335]/15 dark:border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Section Index Line */}
          <div className="flex items-center gap-3 font-mono text-xs uppercase text-[#473335]/75 dark:text-[#f5efe6]/75">
            <span className="font-bold text-[#473335] dark:text-[#f5efe6]">[L.01/05]</span>
            <span className="w-6 h-px bg-[#473335]/30 dark:bg-white/30" />
            <span>&gt; UNDER THE HOOD</span>
            <span className="flex-1 h-px bg-[#473335]/15 dark:bg-white/15" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-sans text-3xl sm:text-5xl font-medium tracking-[-0.04em]">
              How my systems{" "}
              <span className="editorial-italic text-[#B0413E]">connect</span>.
            </h2>

            {/* Sharp Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {HOOD_MODES.map((mode, idx) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setHoodIndex(idx)}
                  className={`py-2 px-3.5 font-mono text-xs uppercase tracking-[0.02em] border transition-colors cursor-pointer ${
                    idx === hoodIndex
                      ? "bg-[#B0413E] text-white border-[#B0413E] font-medium"
                      : "bg-white dark:bg-[#171415] text-[#473335] dark:text-[#f5efe6] border-[#473335]/20 dark:border-white/15 hover:border-[#473335] dark:hover:border-white"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dot-Grid Visual Architecture Canvas */}
          <div className="relative bg-white dark:bg-[#171415] dot-grid border border-[#473335]/20 dark:border-white/15 p-6 sm:p-10 space-y-8">
            <span className="absolute top-1.5 left-1.5 w-2 h-2 bg-[#473335] dark:bg-white" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#473335] dark:bg-white" />
            <span className="absolute bottom-1.5 left-1.5 w-2 h-2 bg-[#473335] dark:bg-white" />
            <span className="absolute bottom-1.5 right-1.5 w-2 h-2 bg-[#473335] dark:bg-white" />

            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-sans text-xl sm:text-2xl font-medium tracking-[-0.03em]">
                {activeHood.title}
              </h3>
              <Link
                href={activeHood.href}
                className="group inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#B0413E] hover:underline"
              >
                <span>INSPECT CASE STUDIES</span>
                <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 items-center gap-2">
              {activeHood.nodes.map((node, i) => {
                const Icon = node.icon;
                return (
                  <div key={node.title} className="contents">
                    <motion.div
                      key={activeHood.id + node.title}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2, delay: i * 0.06 }}
                      className="md:col-span-1 p-5 bg-white dark:bg-[#0e0c0d] border border-[#473335]/20 dark:border-white/15 flex flex-col items-center text-center gap-3 relative"
                    >
                      <span className="absolute top-1.5 right-2 font-mono text-[10px] text-[#473335]/45 dark:text-[#f5efe6]/45">
                        // 0{i + 1}
                      </span>
                      <div
                        style={{ backgroundColor: node.color }}
                        className="w-10 h-10 text-white flex items-center justify-center"
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-sans font-medium text-sm tracking-[-0.02em]">
                          {node.title}
                        </div>
                        <div className="font-mono text-[11px] text-[#473335]/65 dark:text-[#f5efe6]/65 mt-0.5">
                          {node.sub}
                        </div>
                      </div>
                    </motion.div>

                    {i < activeHood.nodes.length - 1 && (
                      <div className="md:col-span-1 flex items-center justify-center py-1">
                        <div className="hidden md:flex items-center w-full">
                          <div className="flex-1 border-t border-dashed border-[#473335]/35 dark:border-white/30" />
                          <ArrowRight className="w-4 h-4 text-[#B0413E] -ml-1 shrink-0" />
                        </div>
                        <span className="md:hidden font-mono text-xs text-[#B0413E]">↓</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="text-xs sm:text-sm text-[#473335]/75 dark:text-[#f5efe6]/75 border-t border-[#473335]/15 dark:border-white/10 pt-4 max-w-[60ch]">
              {activeHood.note}
            </p>
          </div>
        </div>
      </section>

      {/* 3. MULTI-PAGE DIRECTORY: TIGHT 8PX ARCHITECTURAL GRID CELLS */}
      <section className="relative bg-white dark:bg-[#0e0c0d] py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Section Index Line */}
          <div className="flex items-center gap-3 font-mono text-xs uppercase text-[#473335]/75 dark:text-[#f5efe6]/75">
            <span className="font-bold text-[#473335] dark:text-[#f5efe6]">[L.02/05]</span>
            <span className="w-6 h-px bg-[#473335]/30 dark:bg-white/30" />
            <span>&gt; DIRECTORY</span>
            <span className="flex-1 h-px bg-[#473335]/15 dark:bg-white/15" />
            <span className="hidden sm:inline text-[11px]">⌘K TO JUMP</span>
          </div>

          <h2 className="font-sans text-3xl sm:text-5xl font-medium tracking-[-0.04em]">
            Four spaces to{" "}
            <span className="editorial-italic text-[#B0413E]">explore</span>.
          </h2>

          {/* Tight 8px (gap-2) Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {[
              {
                href: "/work",
                idx: "001",
                tag: "WORK",
                icon: Layers,
                title: `Projects & Case Studies (${PROJECTS.length})`,
                desc: "Deep dives into VibePune, Terrain, Loan Risk Prediction, Breadcrumb, SAMAY, Algorithm Visualizer, and more.",
                darkCard: false,
              },
              {
                href: "/about",
                idx: "002",
                tag: "ABOUT",
                icon: Cpu,
                title: "3D Scroll Timeline & Stack",
                desc: "Fly through my 2025 to 2026 build journey across CSI, AViNYA, TEDx MIT-WPU, research, and hackathons.",
                darkCard: false,
              },
              {
                href: "/lab",
                idx: "003",
                tag: "LAB",
                icon: FlaskConical,
                title: "Interactive Algo & Spatial Lab",
                desc: "Run all 10 sorting & pathfinding visualizers and tweak VibePune's H3 neighbourhood scoring weights.",
                darkCard: true,
              },
              {
                href: "/contact",
                idx: "004",
                tag: "CONTACT",
                icon: Mail,
                title: "Internships, Resume & Connect",
                desc: "Looking for Full-Stack, AI, ML, and DL internships. Grab my resume or send a quick note.",
                darkCard: false,
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className={`group p-6 border flex flex-col justify-between transition-colors ${
                    card.darkCard
                      ? "bg-[#473335] text-white border-[#473335] hover:bg-[#3a292b]"
                      : "bg-[#fafafa] dark:bg-[#171415] border-[#473335]/15 dark:border-white/15 hover:border-[#473335] dark:hover:border-white"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 opacity-75 transition-transform duration-150 group-hover:rotate-6 group-hover:text-[#B0413E]" />
                      <span className="font-bold">{card.tag}</span>
                    </div>
                    <span className="opacity-50 group-hover:opacity-100 group-hover:text-[#B0413E] transition-colors">
                      // {card.idx}
                    </span>
                  </div>

                  <div className="mt-8 space-y-2">
                    <h3 className="font-sans text-2xl font-medium tracking-[-0.03em] flex items-center justify-between gap-2">
                      <span>{card.title}</span>
                      <span className="font-mono text-sm inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        ↗
                      </span>
                    </h3>
                    <p
                      className={`text-sm max-w-[54ch] ${
                        card.darkCard
                          ? "text-white/80"
                          : "text-[#473335]/75 dark:text-[#f5efe6]/75"
                      }`}
                    >
                      {card.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
