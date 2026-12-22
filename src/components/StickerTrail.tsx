"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface TrailItem {
  id: number;
  x: number;
  y: number;
  rot: number;
  logoIndex: number;
}

export const STICKER_COUNT = 14;

export function StickerArt({
  index,
  sizeClass = "w-12 h-12",
}: {
  index: number;
  sizeClass?: string;
}) {
  switch (index % STICKER_COUNT) {
    case 0: // Python
      return (
        <svg viewBox="0 0 24 24" className={sizeClass}>
          <path
            fill="#3776AB"
            d="M11.9 2c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H6.1S3 6.2 3 10.6s2.7 4.2 2.7 4.2h1.6v-2.1s-.1-2.7 2.7-2.7h4.2s2.5 0 2.5-2.4V4.5S17 2 11.9 2zm-2.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c4.4 0 4.1-1.9 4.1-1.9v-2H12v-.6h5.9s3.1.3 3.1-4.1-2.7-4.2-2.7-4.2h-1.6v2.1s.1 2.7-2.7 2.7H9.8s-2.5 0-2.5 2.4v3.1S7 22 12.1 22zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0-1.6z"
          />
        </svg>
      );
    case 1: // React
      return (
        <svg viewBox="0 0 24 24" className={sizeClass}>
          <circle cx="12" cy="12" r="2.2" fill="#00D8FF" />
          <g stroke="#00D8FF" strokeWidth="1.5" fill="none">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case 2: // Pixel Lightning Bolt
      return (
        <svg viewBox="0 0 16 16" className={sizeClass} shapeRendering="crispEdges">
          <path fill="#18181b" d="M7 1h5v2h-2v2h3v2h-2v2H9v2H7v2H5v2H3v-4h2V9H3V7h2V5h2V1z" />
          <path fill="#FACC15" d="M8 2h3v1H9v2h3v1h-2v2H8v2H6v2H4v-2h2V8H4V7h2V5h2V2z" />
        </svg>
      );
    case 3: // Figma
      return (
        <svg viewBox="0 0 24 24" className={sizeClass}>
          <path fill="#F24E1E" d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 0 1 0-6.5z" />
          <path fill="#FF7262" d="M12 2h3.5a3.25 3.25 0 0 1 0 6.5H12V2z" />
          <path fill="#A259FF" d="M8.5 8.5H12V15H8.5a3.25 3.25 0 0 1 0-6.5z" />
          <path fill="#1ABCFE" d="M15.5 11.75a3.25 3.25 0 1 1-6.5 0 3.25 3.25 0 0 1 6.5 0z" />
          <path fill="#0ACF83" d="M8.5 15H12v3.25a3.25 3.25 0 1 1-3.5-3.25z" />
        </svg>
      );
    case 4: // Pixel GitHub Octocat
      return (
        <svg viewBox="0 0 16 16" className={sizeClass} shapeRendering="crispEdges">
          <path fill="#18181b" d="M4 2h2v1h4V2h2v2h1v6h-1v2h-2v2H6v-2H4v-2H3V4h1V2z" />
          <path fill="#ffffff" d="M5 5h6v5H9v3H7v-3H5V5zm1 1v2h1V6H6zm3 0v2h1V6H9z" />
        </svg>
      );
    case 5: // Tailwind CSS
      return (
        <svg viewBox="0 0 24 24" className={sizeClass}>
          <path
            fill="#06B6D4"
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.5 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.5 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.5 12 7 12z"
          />
        </svg>
      );
    case 6: // PyTorch
      return (
        <svg viewBox="0 0 24 24" className={sizeClass}>
          <path
            fill="#EE4C2C"
            d="M17.6 6.4a8 8 0 1 1-11.2 0l3.7-3.7v2.8l-2.3 2.3a6 6 0 1 0 8.4 0l1.4-1.4zM14.7 4.7a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0z"
          />
        </svg>
      );
    case 7: // FastAPI
      return (
        <svg viewBox="0 0 24 24" className={sizeClass}>
          <circle cx="12" cy="12" r="10.5" fill="#009688" />
          <path fill="#ffffff" d="M12.9 4.5 6.5 13.4h4.7l-1 6.1 6.7-8.9h-4.8z" />
        </svg>
      );
    case 8: // TypeScript
      return (
        <svg viewBox="0 0 24 24" className={sizeClass}>
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
          <path
            fill="#ffffff"
            d="M7.2 12.1H5.1v-1.5h6v1.5H9v6.4H7.2v-6.4zm5.1 4.6c.5.3 1.2.5 1.9.5.8 0 1.2-.3 1.2-.8 0-.5-.4-.7-1.4-1.1-1.3-.5-2.1-1.2-2.1-2.3 0-1.3 1.1-2.3 2.8-2.3.8 0 1.5.2 1.9.4l-.4 1.4c-.4-.2-.9-.4-1.5-.4-.7 0-1.1.3-1.1.7 0 .5.4.7 1.5 1.1 1.4.5 2 1.2 2 2.4 0 1.3-1 2.4-3 2.4-.9 0-1.8-.2-2.3-.5l.5-1.5z"
          />
        </svg>
      );
    case 9: // Docker
      return (
        <svg viewBox="0 0 24 24" className={sizeClass}>
          <path
            fill="#2496ED"
            d="M13 5h2.4v2.2H13V5zm-3 0h2.4v2.2H10V5zm-3 0h2.4v2.2H7V5zm0 2.8h2.4V10H7V7.8zm3 0h2.4V10H10V7.8zm3 0h2.4V10H13V7.8zm3 0h2.4V10H16V7.8zm-9 2.8h2.4v2.2H7v-2.2zm3 0h2.4v2.2H10v-2.2zm3 0h2.4v2.2H13v-2.2zm9.4 1.3c-.5-.3-1.6-.4-2.4-.2-.1-.9-.7-1.7-1.4-2.2l-.3-.2-.2.3c-.4.6-.5 1.6-.3 2.3-.4.2-1 .3-1.4.3H2.6l-.1.5c-.2 1.6.1 3.2.9 4.5 1.1 1.7 2.9 2.6 5.4 2.6 4.7 0 8.5-2.1 10.3-6.6.7 0 2.2.1 3-.9.1-.1.3-.4.4-.6l.2-.3-.3-.5z"
          />
        </svg>
      );
    case 10: // Next.js
      return (
        <svg viewBox="0 0 24 24" className={sizeClass}>
          <circle cx="12" cy="12" r="10.5" fill="#18181b" />
          <path
            fill="#ffffff"
            d="M8.5 16.5V7.5h1.4l5.8 7.5V7.5H17v9h-1.3L9.8 8.9v7.6H8.5z"
          />
        </svg>
      );
    case 11: // H3 Hexagon Spatial Grid
      return (
        <svg viewBox="0 0 24 24" className={sizeClass}>
          <polygon
            points="12,2 21,7 21,17 12,22 3,17 3,7"
            fill="#B0413E"
            stroke="#ffffff"
            strokeWidth="1.5"
          />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="7"
            fontWeight="bold"
            fontFamily="monospace"
          >
            H3
          </text>
        </svg>
      );
    case 12: // Pixel Terminal >_
      return (
        <svg viewBox="0 0 16 16" className={sizeClass} shapeRendering="crispEdges">
          <rect x="1" y="2" width="14" height="12" fill="#18181b" rx="2" />
          <path fill="#22c55e" d="M4 5h1v1h1v1h1v1H6v1H5v1H4V9h1V8h1V7H5V6H4V5zm4 5h4v1H8v-1z" />
        </svg>
      );
    default: // Pixel Star
      return (
        <svg viewBox="0 0 16 16" className={sizeClass} shapeRendering="crispEdges">
          <path
            fill="#F59E0B"
            d="M7 1h2v3h2v1h3v2h-2v2h1v3h-2v1H9v-2H7v2H5v-1H3V9h1V7H2V5h3V4h2V1z"
          />
        </svg>
      );
  }
}

export function useStickerTrail() {
  const [items, setItems] = useState<TrailItem[]>([]);
  const lastPos = useRef({ x: 0, y: 0, time: 0 });
  const idRef = useRef(0);
  const indexRef = useRef(0);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const now = Date.now();

    const dist = Math.hypot(x - lastPos.current.x, y - lastPos.current.y);
    if (dist < 44 || now - lastPos.current.time < 45) return;

    lastPos.current = { x, y, time: now };
    const logoIndex = indexRef.current++;
    const id = ++idRef.current;
    const rot = (Math.random() - 0.5) * 28;

    setItems((prev) => [...prev.slice(-14), { id, x, y, rot, logoIndex }]);

    setTimeout(() => {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }, 950);
  }, []);

  return { items, onMouseMove };
}

export function StickerTrailLayer({ items }: { items: TrailItem[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-10 hidden md:block">
      <AnimatePresence>
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.55, y: -2, rotate: item.rot - 10 }}
            animate={{ opacity: 1, scale: 1.05, y: 10, rotate: item.rot }}
            exit={{ opacity: 0, scale: 0.7, y: 26 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
              left: item.x,
              top: item.y,
              filter:
                "drop-shadow(0 0 2px #ffffff) drop-shadow(0 6px 12px rgba(0,0,0,0.22))",
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 select-none"
          >
            <StickerArt index={item.logoIndex} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
