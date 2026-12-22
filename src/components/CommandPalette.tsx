"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Copy, Check } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

const ITEMS = [
  { id: "home", label: "Go to Home", tag: "PAGE", href: "/" },
  { id: "work", label: "Go to Work & Case Studies", tag: "PAGE", href: "/work" },
  { id: "about", label: "Go to About & 3D Timeline", tag: "PAGE", href: "/about" },
  { id: "lab", label: "Open Interactive Lab", tag: "PAGE", href: "/lab" },
  { id: "resume", label: "View / Download Resume", tag: "PAGE", href: "/resume" },
  { id: "contact", label: "Go to Contact", tag: "PAGE", href: "/contact" },
  { id: "copy-email", label: `Copy Email (${PROFILE.email})`, tag: "ACTION", href: "" },
];

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const filtered = ITEMS.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        handleSelect(filtered[selectedIndex]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleSelect = (item: (typeof ITEMS)[number]) => {
    if (item.id === "copy-email") {
      navigator.clipboard?.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        onClose();
      }, 600);
      return;
    }
    if (item.href) {
      router.push(item.href);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-black/50 flex items-start justify-center pt-[14vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[620px] bg-white dark:bg-[#171415] text-[#473335] dark:text-[#f5efe6] border border-[#473335]/30 dark:border-white/25 overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#473335]/15 dark:border-white/15 bg-[#fafafa] dark:bg-[#0e0c0d]">
              <Search className="w-4 h-4 text-[#B0413E]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a page or action..."
                className="w-full bg-transparent outline-none font-mono text-sm placeholder:text-[#473335]/40 dark:placeholder:text-white/40"
              />
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 border border-[#473335]/25 dark:border-white/20 bg-white dark:bg-[#171415]">
                ESC
              </kbd>
            </div>

            <div className="max-h-72 overflow-y-auto divide-y divide-[#473335]/10 dark:divide-white/10">
              {filtered.map((item, idx) => {
                const active = idx === selectedIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => handleSelect(item)}
                    className={`w-full grid grid-cols-12 items-center px-4 py-3 text-left font-mono text-xs transition-colors cursor-pointer ${
                      active
                        ? "bg-[#B0413E] text-white"
                        : "hover:bg-[#fafafa] dark:hover:bg-white/5"
                    }`}
                  >
                    <span className="col-span-2 text-[10px] opacity-75">
                      {item.tag}
                    </span>
                    <span className="col-span-8 flex items-center gap-2">
                      {item.id === "copy-email" &&
                        (copied ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        ))}
                      <span>{item.label}</span>
                    </span>
                    <span className="col-span-2 text-right">↗</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between px-4 py-2 border-t border-[#473335]/15 dark:border-white/15 bg-[#fafafa] dark:bg-[#0e0c0d] font-mono text-[11px] text-[#473335]/65 dark:text-[#f5efe6]/65">
              <span>Psst: try typing &quot;404&quot; or &quot;oreo&quot;</span>
              <span>⌘ / Ctrl + K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
