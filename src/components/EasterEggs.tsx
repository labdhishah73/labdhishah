"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface CatBody {
  id: number;
  pose: number;
  color: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  size: number;
}

const CAT_COLORS = ["#473335", "#2b1e20", "#B0413E", "#548687", "#FCAA67"];

function CatSilhouette({ pose, color, size }: { pose: number; color: string; size: number }) {
  // 5 distinct solid cat silhouettes (sitting, loafing, stretching, curled, tall-tail)
  switch (pose % 5) {
    case 0: // Sitting cat
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill={color}>
          <path d="M22 14 L18 4 L27 11 L35 11 L44 4 L40 14 C44 17 46 22 45 28 L47 46 C47 52 42 56 36 56 L26 56 C20 56 17 52 18 45 L20 28 C19 22 20 17 22 14 Z" />
          <path d="M45 48 C54 48 58 40 55 32 C54 29 50 30 51 33 C53 38 50 43 44 43 Z" />
        </svg>
      );
    case 1: // Loafing cat
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill={color}>
          <path d="M12 40 C12 29 22 24 34 24 C45 24 54 30 54 41 C54 48 49 52 41 52 L21 52 C15 52 12 47 12 40 Z" />
          <path d="M16 27 L14 15 L23 22 L30 21 L34 14 L35 25 Z" />
          <path d="M52 44 C59 43 61 36 57 31 C55 29 52 32 54 34 C56 37 54 40 50 40 Z" />
        </svg>
      );
    case 2: // Stretching cat
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill={color}>
          <path d="M10 46 L22 36 C28 30 38 26 46 28 L52 18 L55 26 L59 22 L57 32 C56 38 52 44 50 52 L44 52 L44 40 C36 39 28 42 20 50 L12 50 Z" />
          <path d="M14 40 C8 34 8 24 14 18 C16 16 19 19 17 21 C13 26 13 33 18 37 Z" />
        </svg>
      );
    case 3: // Curled sleeping cat
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill={color}>
          <ellipse cx="32" cy="38" rx="22" ry="15" />
          <circle cx="24" cy="30" r="9" />
          <path d="M17 24 L15 14 L23 21 Z" />
          <path d="M26 21 L32 14 L32 24 Z" />
          <path d="M50 38 C56 42 54 51 44 52 C36 53 31 50 33 47 C38 48 46 47 48 41 Z" />
        </svg>
      );
    default: // Walking / playful tall-tail cat
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill={color}>
          <path d="M16 32 C16 26 22 24 34 24 L42 24 L44 14 L49 20 L55 15 L54 25 C56 28 56 33 52 36 L50 52 L45 52 L45 38 L27 38 L24 52 L19 52 L20 38 C17 37 16 35 16 32 Z" />
          <path d="M17 30 C10 26 9 14 15 10 C17 8 20 11 18 13 C14 17 15 24 20 27 Z" />
        </svg>
      );
  }
}

export default function EasterEggs() {
  const [show404, setShow404] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [catMode, setCatMode] = useState(false);
  const [cats, setCats] = useState<CatBody[]>([]);

  const bufferRef = useRef("");
  const mouseRef = useRef({ x: -999, y: -999, vx: 0, vy: 0 });
  const catsRef = useRef<CatBody[]>([]);

  // Global key buffer listener for "404" and "oreo"
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.length !== 1) return;

      bufferRef.current = (bufferRef.current + e.key.toLowerCase()).slice(-10);

      if (bufferRef.current.endsWith("404")) {
        bufferRef.current = "";
        setCountdown(5);
        setShow404(true);
      } else if (bufferRef.current.endsWith("oreo")) {
        bufferRef.current = "";
        setCatMode((prev) => !prev);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // 5-second countdown & auto-restore for 404 mode
  useEffect(() => {
    if (!show404) return;
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setShow404(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [show404]);

  // Toggle paw cursor class + spawn cats when catMode turns on
  useEffect(() => {
    if (catMode) {
      document.body.classList.add("oreo-cat-mode");
      const w = window.innerWidth;
      const h = window.innerHeight;
      const spawned: CatBody[] = Array.from({ length: 10 }).map((_, i) => ({
        id: i,
        pose: i,
        color: CAT_COLORS[i % CAT_COLORS.length],
        x: Math.max(60, Math.min(w - 80, (w / 10) * i + 40)),
        y: Math.max(90, Math.min(h - 90, 120 + ((i * 137) % (h - 220)))),
        vx: (Math.random() - 0.5) * 1.4,
        vy: (Math.random() - 0.5) * 1.4,
        rot: (Math.random() - 0.5) * 18,
        vrot: 0,
        size: 52 + (i % 3) * 12,
      }));
      catsRef.current = spawned;
      setCats(spawned);
    } else {
      document.body.classList.remove("oreo-cat-mode");
      catsRef.current = [];
      setCats([]);
    }
    return () => {
      document.body.classList.remove("oreo-cat-mode");
    };
  }, [catMode]);

  // 2D Physics loop for Oreo Cat Mode
  useEffect(() => {
    if (!catMode) return;

    const onMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - mouseRef.current.x;
      const dy = e.clientY - mouseRef.current.y;
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY,
        vx: Math.max(-25, Math.min(25, dx)),
        vy: Math.max(-25, Math.min(25, dy)),
      };
    };
    window.addEventListener("mousemove", onMouseMove);

    let rafId = 0;
    const step = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      const next = catsRef.current.map((cat) => {
        let { x, y, vx, vy, rot, vrot } = cat;
        const radius = cat.size * 0.55;

        // Nudge away from mouse cursor with momentum transfer
        const dx = x - mx;
        const dy = y - my;
        const dist = Math.hypot(dx, dy);
        if (dist < radius + 55 && dist > 0.1) {
          const force = (radius + 55 - dist) * 0.085;
          vx += (dx / dist) * force + mouseRef.current.vx * 0.18;
          vy += (dy / dist) * force + mouseRef.current.vy * 0.18;
          vrot += (Math.random() - 0.5) * 2.2;
        }

        // Gentle ambient float + friction
        vx *= 0.965;
        vy *= 0.965;
        vrot *= 0.94;

        x += vx;
        y += vy;
        rot += vrot;

        // Viewport edge bounce
        if (x < radius) {
          x = radius;
          vx = Math.abs(vx) * 0.8 + 0.5;
        } else if (x > w - radius) {
          x = w - radius;
          vx = -Math.abs(vx) * 0.8 - 0.5;
        }
        if (y < radius + 50) {
          y = radius + 50;
          vy = Math.abs(vy) * 0.8 + 0.5;
        } else if (y > h - radius) {
          y = h - radius;
          vy = -Math.abs(vy) * 0.8 - 0.5;
        }

        return { ...cat, x, y, vx, vy, rot, vrot };
      });

      catsRef.current = next;
      setCats(next);
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [catMode]);

  return (
    <>
      {/* 404 5-SECOND BLACKOUT OVERLAY */}
      <AnimatePresence>
        {show404 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[100] bg-[#161011] text-[#FFFFC7] flex flex-col items-center justify-center p-6 text-center select-none"
          >
            <div className="max-w-lg space-y-5 border-2 border-[#B0413E] p-8 sm:p-12 bg-[#1e1516]">
              <span className="font-mono text-xs uppercase tracking-widest text-[#FCAA67]">
                SYSTEM_INTERRUPT // 404
              </span>
              <h2 className="font-sans text-6xl sm:text-8xl font-bold tracking-tight text-[#B0413E]">
                404
              </h2>
              <p className="font-mono text-sm sm:text-base text-[#FFFFC7]/90">
                Page not found in this timeline.
              </p>
              <div className="pt-4 border-t border-[#FFFFC7]/15 font-mono text-xs text-[#548687]">
                Restoring portfolio in <span className="text-[#FCAA67] font-bold">{countdown}s</span>...
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* OREO CAT PHYSICS LAYER */}
      {catMode && (
        <>
          <div className="fixed inset-0 z-30 pointer-events-none overflow-hidden">
            {cats.map((cat) => (
              <div
                key={cat.id}
                style={{
                  transform: `translate3d(${cat.x - cat.size / 2}px, ${
                    cat.y - cat.size / 2
                  }px, 0) rotate(${cat.rot}deg)`,
                }}
                className="absolute top-0 left-0 will-change-transform drop-shadow-sm"
              >
                <CatSilhouette pose={cat.pose} color={cat.color} size={cat.size} />
              </div>
            ))}
          </div>

          {/* Subtle status badge */}
          <div className="fixed bottom-4 left-4 z-40 px-3.5 py-1.5 bg-[#473335] text-[#FFFFC7] border-2 border-[#FCAA67] font-mono text-[11px] flex items-center gap-2 shadow-md">
            <span>🐾 OREO CAT MODE</span>
            <span className="text-[#FCAA67]">·</span>
            <span className="text-[#FFFFC7]/80">nudge with mouse · type &quot;oreo&quot; to exit</span>
          </div>
        </>
      )}
    </>
  );
}
