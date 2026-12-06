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

function BrandLogo({ index }: { index: number }) {
  switch (index % 8) {
    case 0: // Python
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path
            fill="#3776AB"
            d="M11.9 2c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H6.1S3 6.2 3 10.6s2.7 4.2 2.7 4.2h1.6v-2.1s-.1-2.7 2.7-2.7h4.2s2.5 0 2.5-2.4V4.5S17 2 11.9 2zm-2.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c4.4 0 4.1-1.9 4.1-1.9v-2H12v-.6h5.9s3.1.3 3.1-4.1-2.7-4.2-2.7-4.2h-1.6v2.1s.1 2.7-2.7 2.7H9.8s-2.5 0-2.5 2.4v3.1S7 22 12.1 22zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
          />
        </svg>
      );
    case 1: // React
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <circle cx="12" cy="12" r="2.1" fill="#00D8FF" />
          <g stroke="#00D8FF" strokeWidth="1.2" fill="none">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case 2: // GitHub
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#181717">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
        </svg>
      );
    case 3: // FastAPI
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <circle cx="12" cy="12" r="10.5" fill="#009688" />
          <path fill="#ffffff" d="M12.9 4.5 6.5 13.4h4.7l-1 6.1 6.7-8.9h-4.8z" />
        </svg>
      );
    case 4: // TypeScript
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
          <path
            fill="#ffffff"
            d="M7.2 12.1H5.1v-1.5h6v1.5H9v6.4H7.2v-6.4zm5.1 4.6c.5.3 1.2.5 1.9.5.8 0 1.2-.3 1.2-.8 0-.5-.4-.7-1.4-1.1-1.3-.5-2.1-1.2-2.1-2.3 0-1.3 1.1-2.3 2.8-2.3.8 0 1.5.2 1.9.4l-.4 1.4c-.4-.2-.9-.4-1.5-.4-.7 0-1.1.3-1.1.7 0 .5.4.7 1.5 1.1 1.4.5 2 1.2 2 2.4 0 1.3-1 2.4-3 2.4-.9 0-1.8-.2-2.3-.5l.5-1.5z"
          />
        </svg>
      );
    case 5: // Docker
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path
            fill="#2496ED"
            d="M13 5h2.4v2.2H13V5zm-3 0h2.4v2.2H10V5zm-3 0h2.4v2.2H7V5zm0 2.8h2.4V10H7V7.8zm3 0h2.4V10H10V7.8zm3 0h2.4V10H13V7.8zm3 0h2.4V10H16V7.8zm-9 2.8h2.4v2.2H7v-2.2zm3 0h2.4v2.2H10v-2.2zm3 0h2.4v2.2H13v-2.2zm9.4 1.3c-.5-.3-1.6-.4-2.4-.2-.1-.9-.7-1.7-1.4-2.2l-.3-.2-.2.3c-.4.6-.5 1.6-.3 2.3-.4.2-1 .3-1.4.3H2.6l-.1.5c-.2 1.6.1 3.2.9 4.5 1.1 1.7 2.9 2.6 5.4 2.6 4.7 0 8.5-2.1 10.3-6.6.7 0 2.2.1 3-.9.1-.1.3-.4.4-.6l.2-.3-.3-.5z"
          />
        </svg>
      );
    case 6: // PyTorch
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path
            fill="#EE4C2C"
            d="M17.6 6.4a8 8 0 1 1-11.2 0l3.7-3.7v2.8l-2.3 2.3a6 6 0 1 0 8.4 0l1.4-1.4zM14.7 4.7a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0z"
          />
        </svg>
      );
    default: // Next.js
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <circle cx="12" cy="12" r="10.5" fill="#000000" />
          <path
            fill="#ffffff"
            d="M8.5 16.5V7.5h1.4l5.8 7.5V7.5H17v9h-1.3L9.8 8.9v7.6H8.5z"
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
    if (dist < 56 || now - lastPos.current.time < 60) return;

    lastPos.current = { x, y, time: now };
    const logoIndex = indexRef.current++;
    const id = ++idRef.current;
    const rot = (Math.random() - 0.5) * 26;

    setItems((prev) => [...prev.slice(-11), { id, x, y, rot, logoIndex }]);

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
            initial={{ opacity: 0, scale: 0.45, y: 0, rotate: item.rot }}
            animate={{ opacity: 1, scale: 1, y: 8, rotate: item.rot }}
            exit={{ opacity: 0, scale: 0.75, y: 24 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            style={{ left: item.x, top: item.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-xl bg-white border border-black/10 shadow-[0_8px_20px_rgba(0,0,0,0.12)] select-none"
          >
            <BrandLogo index={item.logoIndex} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
