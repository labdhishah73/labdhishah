"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface CursorActor {
  id: string;
  label: string;
  color: string;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
}

const ACTORS: CursorActor[] = [
  {
    id: "labdhi",
    label: "Labdhi",
    color: "#473335",
    startX: -10,
    startY: 18,
    targetX: 22,
    targetY: 28,
  },
  {
    id: "breadcrumb",
    label: "Breadcrumb",
    color: "#B0413E",
    startX: 110,
    startY: 15,
    targetX: 76,
    targetY: 24,
  },
  {
    id: "aidev",
    label: "AI Developer",
    color: "#548687",
    startX: 105,
    startY: 88,
    targetX: 74,
    targetY: 72,
  },
];

export default function FloatingCursors() {
  const [enabled, setEnabled] = useState(true);
  const [entered, setEntered] = useState(false);
  const [offsets, setOffsets] = useState<Record<string, { x: number; y: number }>>({
    labdhi: { x: 0, y: 0 },
    breadcrumb: { x: 0, y: 0 },
    aidev: { x: 0, y: 0 },
  });

  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 150);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: MouseEvent) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const nx = e.clientX / vw;
      const ny = e.clientY / vh;

      const next: Record<string, { x: number; y: number }> = {};
      ACTORS.forEach((a) => {
        const ax = a.targetX / 100;
        const ay = a.targetY / 100;
        const dx = ax - nx;
        const dy = ay - ny;
        const dist = Math.hypot(dx, dy);
        if (dist < 0.25 && dist > 0.001) {
          const push = (0.25 - dist) * 130;
          next[a.id] = { x: (dx / dist) * push, y: (dy / dist) * push };
        } else {
          next[a.id] = { x: 0, y: 0 };
        }
      });
      setOffsets(next);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled]);

  return (
    <>
      {enabled && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden hidden md:block z-10">
          {ACTORS.map((actor, idx) => {
            const off = offsets[actor.id] ?? { x: 0, y: 0 };
            return (
              <motion.div
                key={actor.id}
                initial={{
                  left: `${actor.startX}%`,
                  top: `${actor.startY}%`,
                  opacity: 0,
                }}
                animate={{
                  left: entered ? `${actor.targetX}%` : `${actor.startX}%`,
                  top: entered ? `${actor.targetY}%` : `${actor.startY}%`,
                  opacity: entered ? 1 : 0,
                  x: [off.x - 10, off.x + 14, off.x - 6],
                  y: [off.y - 8, off.y + 12, off.y - 8],
                }}
                transition={{
                  left: { duration: 1.1 + idx * 0.2, ease: [0.22, 1, 0.36, 1] },
                  top: { duration: 1.1 + idx * 0.2, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.6, delay: idx * 0.12 },
                  x: { duration: 6 + idx * 1.4, repeat: Infinity, ease: "easeInOut" },
                  y: { duration: 5 + idx * 1.4, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute flex items-start gap-1"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill={actor.color}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                >
                  <path d="M4 3l16 8.5-7 2-3.5 7z" />
                </svg>
                <span
                  style={{ backgroundColor: actor.color }}
                  className="mt-3 px-2.5 py-0.5 text-white font-mono text-[11px] font-medium rounded-full shadow-sm whitespace-nowrap"
                >
                  {actor.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={() => setEnabled((v) => !v)}
        className="hidden md:inline-flex items-center gap-1.5 self-end w-auto font-mono text-[11px] px-3 py-1 rounded-full border border-[#473335]/20 bg-white text-[#473335] hover:border-[#473335]/50 transition-colors cursor-pointer relative z-20"
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            enabled ? "bg-[#548687]" : "bg-[#473335]/30"
          }`}
        />
        {enabled ? "Cursors: On" : "Cursors: Off"}
      </button>
    </>
  );
}
