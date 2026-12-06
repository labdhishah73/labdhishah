"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { TIMELINE, TimelineEntry } from "@/data/portfolio";

interface StickerSpec {
  id: string;
  label: string;
  bg: string;
  fg: string;
  x: string;
  y: string;
  zBase: number;
  rot: number;
  icon: "py" | "term" | "bolt" | "git" | "node" | "react" | "chip" | "db";
}

const STICKERS: StickerSpec[] = [
  { id: "s1", label: "Python", bg: "#548687", fg: "#ffffff", x: "18%", y: "26%", zBase: -450, rot: -10, icon: "py" },
  { id: "s2", label: ">_", bg: "#473335", fg: "#FCAA67", x: "80%", y: "24%", zBase: -950, rot: 12, icon: "term" },
  { id: "s3", label: "ML", bg: "#FCAA67", fg: "#473335", x: "14%", y: "70%", zBase: -1500, rot: -8, icon: "bolt" },
  { id: "s4", label: "Git", bg: "#B0413E", fg: "#ffffff", x: "84%", y: "68%", zBase: -2100, rot: 9, icon: "git" },
  { id: "s5", label: "CV", bg: "#548687", fg: "#ffffff", x: "22%", y: "28%", zBase: -2750, rot: -12, icon: "node" },
  { id: "s6", label: "React", bg: "#473335", fg: "#ffffff", x: "78%", y: "28%", zBase: -3400, rot: 11, icon: "react" },
  { id: "s7", label: "DL", bg: "#B0413E", fg: "#ffffff", x: "16%", y: "68%", zBase: -4100, rot: -7, icon: "chip" },
  { id: "s8", label: "SQL", bg: "#FCAA67", fg: "#473335", x: "82%", y: "66%", zBase: -4800, rot: 8, icon: "db" },
];

function StickerBadge({ spec, z }: { spec: StickerSpec; z: number }) {
  // Visible smoothly between Z = -2200 and +320
  let opacity = 0;
  if (z > -2200 && z <= -1200) {
    opacity = (z + 2200) / 1000;
  } else if (z > -1200 && z <= 180) {
    opacity = 1;
  } else if (z > 180 && z <= 380) {
    opacity = 1 - (z - 180) / 200;
  }

  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        left: spec.x,
        top: spec.y,
        opacity,
        transform: `translate3d(-50%, -50%, ${z}px) rotate(${spec.rot}deg)`,
      }}
      className="absolute pointer-events-none select-none"
    >
      <div
        style={{ backgroundColor: spec.bg, color: spec.fg }}
        className="px-3 py-2 rounded-xl border-2 border-white shadow-[0_6px_18px_rgba(71,51,53,0.22)] font-mono text-xs font-bold flex items-center gap-1.5"
      >
        <span className="w-2 h-2 rounded-full bg-white/80" />
        <span>{spec.label}</span>
      </div>
    </div>
  );
}

function ZEventCard({
  entry,
  index,
  z,
}: {
  entry: TimelineEntry;
  index: number;
  z: number;
}) {
  // Give each card a clean solo window:
  // Enters -1400 -> -350, holds -350 -> +120, exits +120 -> +320
  let opacity = 0;
  if (z > -1400 && z <= -350) {
    opacity = (z + 1400) / 1050;
  } else if (z > -350 && z <= 120) {
    opacity = 1;
  } else if (z > 120 && z <= 320) {
    opacity = 1 - (z - 120) / 200;
  }

  if (opacity <= 0.01) return null;

  const isLeft = index % 2 === 0;
  const xOffset = isLeft ? "-58%" : "-42%";
  const yOffset = index % 3 === 0 ? "-54%" : "-46%";

  return (
    <div
      style={{
        left: "50%",
        top: "50%",
        opacity,
        transform: `translate3d(${xOffset}, ${yOffset}, ${z}px)`,
        zIndex: Math.round(1000 + z),
      }}
      className="absolute w-[86vw] sm:w-[390px] bg-white dark:bg-[#171415] border border-[#473335]/20 dark:border-white/15 shadow-xl p-6 pointer-events-auto"
    >
      {/* Card-corner tech sticker */}
      <div
        className={`absolute -top-3 -right-3 px-2.5 py-1 rounded-lg border-2 border-white shadow-md font-mono text-[10px] font-bold text-white rotate-6 ${
          index % 2 === 0 ? "bg-[#B0413E]" : "bg-[#548687]"
        }`}
      >
        {entry.tags[0]}
      </div>

      <div className="flex items-center justify-between font-mono text-[11px] text-[#473335]/60 dark:text-[#f5efe6]/60 border-b border-[#473335]/10 dark:border-white/10 pb-2.5 mb-3">
        <span>
          <span className="text-[#B0413E] font-bold">{entry.year}</span> //{" "}
          {entry.period}
        </span>
        <span>// 0{index + 1}</span>
      </div>

      <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#473335] dark:text-[#f5efe6] leading-snug">
        {entry.title}
      </h3>
      <p className="font-mono text-[11px] text-[#548687] font-medium mt-1">
        {entry.org}
      </p>

      <p className="text-xs sm:text-sm text-[#473335]/80 dark:text-[#f5efe6]/80 mt-3 leading-relaxed">
        {entry.summary}
      </p>

      <div className="mt-4 pt-3 border-t border-[#473335]/10 dark:border-white/10 flex items-center justify-between gap-2">
        <span className="font-sans text-lg font-bold text-[#473335] dark:text-[#f5efe6]">
          {entry.metric}
        </span>
        <div className="flex flex-wrap gap-1 justify-end">
          {entry.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 font-mono text-[10px] bg-[#fafafa] dark:bg-[#0e0c0d] border border-[#473335]/15 dark:border-white/15 text-[#473335] dark:text-[#f5efe6]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const Z_SPACING = 920;

export default function ZTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [cameraZ, setCameraZ] = useState(0);

  const maxTravel = (TIMELINE.length - 1) * Z_SPACING + 200;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setCameraZ(latest * maxTravel);
  });

  // Determine closest active milestone
  const activeIndex = Math.min(
    TIMELINE.length - 1,
    Math.max(0, Math.round(cameraZ / Z_SPACING))
  );
  const activeEntry = TIMELINE[activeIndex];

  return (
    <div ref={containerRef} className="relative h-[520vh] bg-white dark:bg-[#0e0c0d]">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-between px-4 sm:px-8 pt-24 pb-8">
        {/* Top HUD */}
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between font-mono text-[11px] text-[#473335]/60 dark:text-[#f5efe6]/60">
          <span>
            [L.03/05] <span className="mx-2 text-[#473335]/25">————</span> &gt; TIMELINE
          </span>
          <span className="hidden sm:inline">Scroll slowly through each milestone</span>
        </div>

        {/* True 3D CSS Perspective Tunnel */}
        <div
          className="relative flex-1 max-w-7xl w-full mx-auto flex items-center justify-center"
          style={{ perspective: "950px", transformStyle: "preserve-3d" }}
        >
          {/* Concentric Wireframe Depth Frames */}
          {[-200, -700, -1200, -1700].map((baseZ, i) => {
            const frameZ = ((baseZ + cameraZ) % 2000) - 1600;
            return (
              <div
                key={i}
                style={{
                  transform: `translate3d(0, 0, ${frameZ}px)`,
                }}
                className="absolute w-[84%] h-[76%] border border-[#473335]/15 pointer-events-none"
              >
                <span className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-[#473335]" />
                <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-[#473335]" />
                <span className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-[#473335]" />
                <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-[#473335]" />
              </div>
            );
          })}

          {/* Giant Center Year */}
          <div className="select-none pointer-events-none text-center">
            <div className="font-sans text-[24vw] sm:text-[17vw] font-bold tracking-tighter leading-none text-[#473335]/10 dark:text-[#f5efe6]/10">
              {activeEntry.year}
            </div>
            <div className="font-mono text-[11px] text-[#473335]/45 dark:text-[#f5efe6]/45 tracking-widest mt-1">
              [{activeEntry.year}] // MILESTONE 0{activeIndex + 1}
            </div>
          </div>

          {/* Floating Tech Stickers in Z-Space */}
          {STICKERS.map((s) => (
            <StickerBadge key={s.id} spec={s} z={s.zBase + cameraZ} />
          ))}

          {/* Event Cards in Z-Space */}
          {TIMELINE.map((entry, idx) => (
            <ZEventCard
              key={`${entry.period}-${entry.title}`}
              entry={entry}
              index={idx}
              z={-idx * Z_SPACING + cameraZ}
            />
          ))}
        </div>

        {/* Bottom HUD Bar */}
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4 font-mono text-[11px] text-[#473335]/70 border-t border-[#473335]/10 pt-4">
          <div className="truncate">
            <span className="text-[#473335] font-bold">
              [{String(activeIndex + 1).padStart(2, "0")}/
              {String(TIMELINE.length).padStart(2, "0")}]
            </span>{" "}
            <span className="mx-2 text-[#473335]/30">——</span> &gt;{" "}
            <span className="uppercase">{activeEntry.title}</span>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            {TIMELINE.map((_, i) => (
              <span
                key={i}
                className={`w-2 h-2 border transition-colors ${
                  i === activeIndex
                    ? "bg-[#B0413E] border-[#B0413E]"
                    : "border-[#473335]/25"
                }`}
              />
            ))}
          </div>

          <div className="shrink-0 font-bold text-[#473335]">
            Z -{String(Math.round(cameraZ)).padStart(5, "0")}
          </div>
        </div>
      </div>
    </div>
  );
}
