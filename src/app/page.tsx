"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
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
    label: "01 · Vision",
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
    label: "02 · Climate ML",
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
    label: "03 · Full-Stack",
    title: "Production ML APIs & Interfaces",
    nodes: [
      { title: "PostgreSQL", sub: "62 Applicant Features", icon: Database, color: "#548687" },
      { title: "Random Forest", sub: "Low / Med / High Risk", icon: BrainCircuit, color: "#B0413E" },
      { title: "FastAPI + React", sub: "RBAC Analyst Dashboard", icon: Server, color: "#FCAA67" },
    ],
    note: "Powers Intervenix: bridging Scikit-learn inference with role-based web dashboards.",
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
      {/* 1. CLEAN FULL-VIEWPORT OPENING STAGE */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 px-4 sm:px-8 bg-white dark:bg-[#0e0c0d] border-b border-[#473335]/10 dark:border-white/10 overflow-hidden"
      >
        {/* Mouse Hover Company Logo Trail */}
        <StickerTrailLayer items={trailItems} />

        <div className="max-w-7xl w-full mx-auto flex justify-end relative z-20" />

        {/* Centerpiece Identity + Architectural Crop-Mark Kinetic Headline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl w-full mx-auto flex flex-col items-center text-center my-auto py-12 relative z-20"
        >
          <div className="flex flex-col items-center gap-1.5 mb-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#548687] font-bold">
              {PROFILE.roleBadge}
            </span>
            <span className="font-sans text-xl font-bold tracking-tight">
              {PROFILE.name}
            </span>
          </div>

          <div className="relative px-8 sm:px-14 py-8 sm:py-10">
            <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#B0413E]" />
            <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#B0413E]" />
            <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#548687]" />
            <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#548687]" />

            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#473335]/60 dark:text-[#f5efe6]/60 mb-4">
              {scrambledSub}
            </div>

            <motion.h1
              key={activeHero.lead + activeHero.accent}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="font-sans text-4xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-none"
            >
              {activeHero.lead}{" "}
              <span
                style={{ color: activeHero.color }}
                className="editorial-italic font-normal"
              >
                {activeHero.accent}
              </span>
            </motion.h1>

            <div className="flex items-center justify-center gap-2 mt-6">
              {HERO_STATES.map((st, idx) => (
                <button
                  key={st.sub}
                  type="button"
                  onClick={() => setStateIdx(idx)}
                  aria-label={`Show ${st.lead} ${st.accent}`}
                  style={{
                    backgroundColor: idx === stateIdx ? st.color : undefined,
                  }}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === stateIdx
                      ? "w-6"
                      : "w-1.5 bg-[#473335]/20 dark:bg-white/20 hover:bg-[#473335]/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom Anchor Row */}
        <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-20">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#473335]/75 dark:text-[#f5efe6]/75">
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#548687]" />
              Open to Internships
            </span>
            <span className="opacity-30">|</span>
            <span>{PROFILE.targetRoles.join(" · ")}</span>
          </div>

          <div className="max-w-md space-y-3">
            <p className="text-xs sm:text-sm text-[#473335]/75 dark:text-[#f5efe6]/75 leading-relaxed">
              {PROFILE.heroBio}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#473335] dark:bg-[#B0413E] text-white font-mono text-[11px] uppercase tracking-wider hover:bg-[#B0413E] dark:hover:bg-[#548687] transition-colors"
              >
                Explore Work
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-[#171415] text-[#473335] dark:text-[#f5efe6] border border-[#473335]/25 dark:border-white/20 font-mono text-[11px] uppercase tracking-wider hover:border-[#473335] dark:hover:border-white transition-colors"
              >
                View Resume
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PICTORIAL "HOW MY SYSTEMS CONNECT" DIAGRAM */}
      <section className="py-20 px-4 sm:px-8 bg-[#fafafa] dark:bg-[#141112] border-b border-[#473335]/10 dark:border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#B0413E] font-bold">
                Under the Hood
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight">
                How my systems{" "}
                <span className="editorial-italic text-[#B0413E]">connect</span>.
              </h2>
            </div>

            {/* Mode Switcher */}
            <div className="flex flex-wrap gap-2">
              {HOOD_MODES.map((mode, idx) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setHoodIndex(idx)}
                  className={`py-2 px-4 rounded-full font-mono text-xs border transition-colors cursor-pointer ${
                    idx === hoodIndex
                      ? "bg-[#473335] dark:bg-[#B0413E] text-white border-[#473335] dark:border-[#B0413E] font-medium"
                      : "bg-white dark:bg-[#171415] text-[#473335] dark:text-[#f5efe6] border-[#473335]/15 dark:border-white/15 hover:border-[#473335]/40"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          {/* Visual Node-and-Arrow Architecture Canvas */}
          <div className="bg-white dark:bg-[#171415] border border-[#473335]/15 dark:border-white/15 rounded-2xl p-6 sm:p-10 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-sans text-xl sm:text-2xl font-bold">
                {activeHood.title}
              </h3>
              <Link
                href={activeHood.href}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#B0413E] hover:underline"
              >
                Inspect case studies <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 items-center gap-4">
              {activeHood.nodes.map((node, i) => {
                const Icon = node.icon;
                return (
                  <div key={node.title} className="contents">
                    <motion.div
                      key={activeHood.id + node.title}
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25, delay: i * 0.08 }}
                      className="md:col-span-1 p-5 rounded-xl bg-[#fafafa] dark:bg-[#0e0c0d] border border-[#473335]/15 dark:border-white/15 flex flex-col items-center text-center gap-3"
                    >
                      <div
                        style={{ backgroundColor: node.color }}
                        className="w-11 h-11 rounded-xl text-white flex items-center justify-center shadow-sm"
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-sans font-bold text-sm">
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
                          <div className="flex-1 border-t-2 border-dashed border-[#473335]/30 dark:border-white/25" />
                          <ArrowRight className="w-4 h-4 text-[#B0413E] -ml-1 shrink-0" />
                        </div>
                        <span className="md:hidden font-mono text-xs text-[#B0413E]">↓</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="text-xs sm:text-sm text-[#473335]/75 dark:text-[#f5efe6]/75 border-t border-[#473335]/10 dark:border-white/10 pt-4">
              {activeHood.note}
            </p>
          </div>
        </div>
      </section>

      {/* 3. MULTI-PAGE DIRECTORY */}
      <section className="relative bg-white dark:bg-[#0e0c0d] py-24 px-4 sm:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-12 relative z-10">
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
            <span className="font-mono text-xs text-[#473335]/65 dark:text-[#f5efe6]/65">
              Press <kbd className="px-1.5 py-0.5 rounded bg-[#fafafa] dark:bg-[#171415] border border-[#473335]/20 dark:border-white/20">Ctrl+K</kbd> anytime to jump
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                href: "/work",
                tag: "01 / WORK",
                tagColor: "text-[#B0413E]",
                icon: Layers,
                title: `Projects & Case Studies (${PROJECTS.length})`,
                desc: "Deep dives into VibePune, Terrain, Intervenix, Breadcrumb, SAMAY, Algorithm Visualizer, and more.",
                darkCard: false,
              },
              {
                href: "/about",
                tag: "02 / ABOUT",
                tagColor: "text-[#548687]",
                icon: Cpu,
                title: "3D Scroll Timeline & Stack",
                desc: "Fly through my 2025 to 2026 build journey across CSI, AViNYA, TEDx MIT-WPU, research, and hackathons.",
                darkCard: false,
              },
              {
                href: "/lab",
                tag: "03 / LAB",
                tagColor: "text-[#FCAA67]",
                icon: FlaskConical,
                title: "Interactive Algo & Spatial Lab",
                desc: "Run all 10 sorting & pathfinding visualizers and tweak VibePune's H3 neighbourhood scoring weights.",
                darkCard: true,
              },
              {
                href: "/contact",
                tag: "04 / CONTACT",
                tagColor: "text-[#B0413E]",
                icon: Mail,
                title: "Internships, Resume & Connect",
                desc: "Looking for Full-Stack, AI, ML, and DL internships. Grab my resume or send a quick note.",
                darkCard: false,
              },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.href}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                >
                  <Link
                    href={card.href}
                    className={`group h-full border rounded-xl p-7 flex flex-col justify-between transition-colors ${
                      card.darkCard
                        ? "bg-[#473335] text-white border-[#473335] hover:bg-[#3a292b]"
                        : "bg-[#fafafa] dark:bg-[#171415] border-[#473335]/15 dark:border-white/15 hover:border-[#B0413E]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-mono text-xs font-bold ${card.tagColor}`}>
                        {card.tag}
                      </span>
                      <Icon className="w-5 h-5 opacity-70" />
                    </div>
                    <div className="mt-6 space-y-2">
                      <h3 className="font-sans text-2xl font-bold">{card.title}</h3>
                      <p
                        className={`text-sm ${
                          card.darkCard
                            ? "text-white/80"
                            : "text-[#473335]/75 dark:text-[#f5efe6]/75"
                        }`}
                      >
                        {card.desc}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
