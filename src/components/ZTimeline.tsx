"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { TIMELINE, TimelineEntry } from "@/data/portfolio";
import { StickerArt } from "@/components/StickerTrail";

interface StickerSpec {
  id: string;
  logoIndex: number;
  x: string;
  y: string;
  zBase: number;
  rot: number;
}

const STICKERS: StickerSpec[] = [
  { id: "s1", logoIndex: 0, x: "16%", y: "24%", zBase: -320, rot: -12 },
  { id: "s2", logoIndex: 1, x: "82%", y: "22%", zBase: -620, rot: 14 },
  { id: "s3", logoIndex: 2, x: "14%", y: "72%", zBase: -950, rot: -9 },
  { id: "s4", logoIndex: 3, x: "85%", y: "68%", zBase: -1280, rot: 11 },
  { id: "s5", logoIndex: 4, x: "20%", y: "28%", zBase: -1650, rot: -14 },
  { id: "s6", logoIndex: 5, x: "79%", y: "25%", zBase: -2050, rot: 10 },
  { id: "s7", logoIndex: 6, x: "15%", y: "66%", zBase: -2450, rot: -8 },
  { id: "s8", logoIndex: 7, x: "83%", y: "70%", zBase: -2850, rot: 12 },
  { id: "s9", logoIndex: 8, x: "18%", y: "25%", zBase: -3250, rot: -11 },
  { id: "s10", logoIndex: 9, x: "80%", y: "26%", zBase: -3650, rot: 9 },
  { id: "s11", logoIndex: 10, x: "14%", y: "70%", zBase: -4050, rot: -13 },
  { id: "s12", logoIndex: 11, x: "84%", y: "66%", zBase: -4450, rot: 12 },
  { id: "s13", logoIndex: 12, x: "21%", y: "26%", zBase: -4850, rot: -10 },
  { id: "s14", logoIndex: 13, x: "78%", y: "24%", zBase: -5250, rot: 15 },
  { id: "s15", logoIndex: 0, x: "16%", y: "68%", zBase: -5650, rot: -9 },
  { id: "s16", logoIndex: 3, x: "82%", y: "68%", zBase: -6050, rot: 11 },
  { id: "s17", logoIndex: 1, x: "19%", y: "27%", zBase: -6450, rot: -12 },
  { id: "s18", logoIndex: 6, x: "81%", y: "25%", zBase: -6850, rot: 10 },
];

function StickerBadge({ spec, z }: { spec: StickerSpec; z: number }) {
  let opacity = 0;
  if (z > -2400 && z <= -1200) {
    opacity = (z + 2400) / 1200;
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
        filter:
          "drop-shadow(0 0 2.5px #ffffff) drop-shadow(0 10px 18px rgba(0,0,0,0.2))",
      }}
      className="absolute pointer-events-none select-none"
    >
      <StickerArt index={spec.logoIndex} sizeClass="w-14 h-14" />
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
      {/* Card-corner designer logo sticker */}
      <div
        style={{
          filter:
            "drop-shadow(0 0 2px #ffffff) drop-shadow(0 6px 12px rgba(0,0,0,0.18))",
        }}
        className="absolute -top-5 -right-5 rotate-12 pointer-events-none"
      >
        <StickerArt index={index} sizeClass="w-11 h-11" />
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

const Z_SPACING = 900;

export default function ZTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Spring-smoothed scroll progress for buttery Z-tunnel motion
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 24,
    mass: 0.45,
  });

  const [cameraZ, setCameraZ] = useState(0);
  const maxTravel = (TIMELINE.length - 1) * Z_SPACING + 200;

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    setCameraZ(latest * maxTravel);
  });

  const activeIndex = Math.min(
    TIMELINE.length - 1,
    Math.max(0, Math.round(cameraZ / Z_SPACING))
  );
  const activeEntry = TIMELINE[activeIndex];

  return (
    <div ref={containerRef} className="relative h-[600vh] bg-white dark:bg-[#0e0c0d]">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-between px-4 sm:px-8 pt-24 pb-8">
        {/* Top HUD */}
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between font-mono text-[11px] text-[#473335]/60 dark:text-[#f5efe6]/60">
          <span>
            [L.03/05] <span className="mx-2 text-[#473335]/25 dark:text-white/25">————</span> &gt; TIMELINE
          </span>
          <span className="hidden sm:inline">Scroll through each build</span>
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
                className="absolute w-[84%] h-[76%] border border-[#473335]/15 dark:border-white/15 pointer-events-none"
              >
                <span className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-[#473335] dark:bg-white" />
                <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-[#473335] dark:bg-white" />
                <span className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-[#473335] dark:bg-white" />
                <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-[#473335] dark:bg-white" />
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

          {/* Scattered Designer Logo Stickers in Z-Space */}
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
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4 font-mono text-[11px] text-[#473335]/70 dark:text-[#f5efe6]/70 border-t border-[#473335]/10 dark:border-white/10 pt-4">
          <div className="truncate">
            <span className="text-[#473335] dark:text-[#f5efe6] font-bold">
              [{String(activeIndex + 1).padStart(2, "0")}/
              {String(TIMELINE.length).padStart(2, "0")}]
            </span>{" "}
            <span className="mx-2 opacity-30">——</span> &gt;{" "}
            <span className="uppercase">{activeEntry.title}</span>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            {TIMELINE.map((_, i) => (
              <span
                key={i}
                className={`w-2 h-2 border transition-colors ${
                  i === activeIndex
                    ? "bg-[#B0413E] border-[#B0413E]"
                    : "border-[#473335]/25 dark:border-white/25"
                }`}
              />
            ))}
          </div>

          <div className="shrink-0 font-bold text-[#473335] dark:text-[#f5efe6]">
            Z -{String(Math.round(cameraZ)).padStart(5, "0")}
          </div>
        </div>
      </div>
    </div>
  );
}
