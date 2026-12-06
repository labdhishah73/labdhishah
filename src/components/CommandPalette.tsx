"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ArrowRight, Copy, Check, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

const ITEMS = [
  { id: "home", label: "Go to Home", tag: "page", href: "/" },
  { id: "work", label: "Go to Work & Case Studies", tag: "page", href: "/work" },
  { id: "about", label: "Go to About & 3D Timeline", tag: "page", href: "/about" },
  { id: "lab", label: "Open Interactive Lab", tag: "page", href: "/lab" },
  { id: "resume", label: "View / Print Resume", tag: "page", href: "/resume" },
  { id: "contact", label: "Go to Contact", tag: "page", href: "/contact" },
  { id: "copy-email", label: `Copy Email (${PROFILE.email})`, tag: "action", href: "" },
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
          className="fixed inset-0 z-50 bg-[#473335]/35 backdrop-blur-sm flex items-start justify-center pt-[14vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white text-[#473335] border border-[#473335]/20 rounded-xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#473335]/10 bg-[#fafafa]">
              <Search className="w-4 h-4 text-[#473335]/60" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a page or action..."
                className="w-full bg-transparent outline-none font-mono text-sm placeholder:text-[#473335]/40"
              />
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 border border-[#473335]/20 rounded bg-white">
                ESC
              </kbd>
            </div>

            <div className="max-h-72 overflow-y-auto p-2 space-y-1">
              {filtered.map((item, idx) => {
                const active = idx === selectedIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => handleSelect(item)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left font-mono text-xs transition-colors cursor-pointer ${
                      active
                        ? "bg-[#473335] text-white"
                        : "hover:bg-[#fafafa] text-[#473335]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.id === "copy-email" ? (
                        copied ? (
                          <Check className="w-3.5 h-3.5 text-[#FCAA67]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )
                      ) : (
                        <Sparkles className="w-3.5 h-3.5 text-[#B0413E]" />
                      )}
                      <span>{item.label}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <span
                        className={`text-[10px] uppercase px-1.5 py-0.5 rounded ${
                          active
                            ? "bg-white/15 text-white/90"
                            : "bg-black/5 text-[#473335]/60"
                        }`}
                      >
                        {item.tag}
                      </span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between px-4 py-2 border-t border-[#473335]/10 bg-[#fafafa] font-mono text-[10px] text-[#473335]/65">
              <span>Psst: try typing &quot;404&quot; or &quot;oreo&quot;</span>
              <span>Cmd / Ctrl + K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
