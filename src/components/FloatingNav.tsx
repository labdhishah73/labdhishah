"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X, Sun, Moon } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface FloatingNavProps {
  onOpenPalette: () => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

const NAV_LINKS = [
  { num: "01", label: "HOME", href: "/" },
  { num: "02", label: "WORK", href: "/work" },
  { num: "03", label: "ABOUT", href: "/about" },
  { num: "04", label: "LAB", href: "/lab" },
  { num: "05", label: "RESUME", href: "/resume" },
];

export default function FloatingNav({
  onOpenPalette,
  darkMode,
  onToggleDark,
}: FloatingNavProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        setLocalTime(
          new Date().toLocaleTimeString("en-US", {
            timeZone: PROFILE.timezone,
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })
        );
      } catch {
        setLocalTime(new Date().toLocaleTimeString());
      }
    };
    updateClock();
    const id = setInterval(updateClock, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* Hanging Folder-Tab Navigation flush to top viewport edge */}
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-start justify-between gap-3">
          {/* Hanging Segmented Tabs (Desktop) */}
          <nav className="pointer-events-auto hidden md:flex items-start bg-white dark:bg-[#171415] border-x border-b border-[#473335]/20 dark:border-white/15 divide-x divide-[#473335]/20 dark:divide-white/15">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 font-mono text-[12px] tracking-[0.02em] transition-colors ${
                    active
                      ? "bg-[#B0413E] text-white font-bold pt-2 pb-2.5"
                      : "text-[#473335] dark:text-[#f5efe6] py-1.5 hover:bg-[#fafafa] dark:hover:bg-white/5"
                  }`}
                >
                  {active ? `<${item.label}>` : item.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Brand + Menu */}
          <div className="pointer-events-auto flex md:hidden items-start gap-px">
            <Link
              href="/"
              className="font-mono text-xs font-bold px-3 py-2 bg-white dark:bg-[#171415] border-x border-b border-[#473335]/20 dark:border-white/15 text-[#473335] dark:text-[#f5efe6]"
            >
              {PROFILE.brand}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="px-3.5 py-2 bg-[#473335] text-white font-mono text-xs uppercase cursor-pointer"
            >
              Menu
            </button>
          </div>

          {/* Right Hanging Utility Cells */}
          <div className="pointer-events-auto flex items-start gap-px bg-[#473335]/20 dark:bg-white/15 border-x border-b border-[#473335]/20 dark:border-white/15">
            <button
              type="button"
              onClick={onToggleDark}
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Toggle dark mode"
              className="inline-flex items-center justify-center px-3 py-2 bg-white dark:bg-[#171415] text-[#473335] dark:text-[#f5efe6] hover:bg-[#473335] hover:text-white dark:hover:bg-white dark:hover:text-[#0e0c0d] transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5 text-[#FCAA67]" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={onOpenPalette}
              title="Command Palette (Ctrl+K)"
              className="hidden sm:inline-flex items-center px-3 py-1.5 bg-white dark:bg-[#171415] text-[#473335] dark:text-[#f5efe6] font-mono text-[12px] tracking-[0.02em] hover:bg-[#473335] hover:text-white dark:hover:bg-white dark:hover:text-[#0e0c0d] transition-colors cursor-pointer"
            >
              ⌘K
            </button>

            <Link
              href="/contact"
              className={`group inline-flex items-center gap-1.5 px-4 py-1.5 font-mono text-[12px] tracking-[0.02em] transition-colors ${
                pathname === "/contact"
                  ? "bg-[#B0413E] text-white pt-2 pb-2.5"
                  : "bg-white dark:bg-[#171415] text-[#473335] dark:text-[#f5efe6] hover:bg-[#473335] hover:text-white dark:hover:bg-white dark:hover:text-[#0e0c0d]"
              }`}
            >
              <span>CONTACT</span>
              <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Full-screen Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[60] bg-white dark:bg-[#0e0c0d] text-[#473335] dark:text-[#f5efe6] flex flex-col justify-between p-6 sm:p-12 overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-lg">{PROFILE.brand}</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 font-mono text-xs uppercase border border-[#473335]/25 dark:border-white/20 px-4 py-2 cursor-pointer"
              >
                <X className="w-4 h-4" />
                Close
              </button>
            </div>

            <nav className="my-10 space-y-2">
              {[...NAV_LINKS, { num: "06", label: "CONTACT", href: "/contact" }].map(
                (item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline gap-4 py-3 border-b border-[#473335]/10 dark:border-white/10"
                  >
                    <span className="font-mono text-xs text-[#B0413E] font-bold">
                      // {item.num}
                    </span>
                    <span className="font-mono text-3xl font-bold tracking-tight">
                      {item.label}
                    </span>
                  </Link>
                )
              )}
            </nav>

            <div className="flex flex-col gap-3 pt-6 border-t border-[#473335]/10 dark:border-white/10 font-mono text-xs">
              <a href={`mailto:${PROFILE.email}`} className="font-bold">
                {PROFILE.email}
              </a>
              <div className="flex gap-4">
                {PROFILE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-[#B0413E] font-bold"
                  >
                    {s.label} ↗
                  </a>
                ))}
              </div>
              <span>
                {PROFILE.location} · {localTime}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
