"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FloatingNav from "@/components/FloatingNav";
import CommandPalette from "@/components/CommandPalette";
import EasterEggs from "@/components/EasterEggs";
import { PROFILE } from "@/data/portfolio";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("labdhi-theme");
    if (saved === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDark = () => {
    setDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("labdhi-theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("labdhi-theme", "light");
      }
      return next;
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey || e.altKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0e0c0d] text-[#473335] dark:text-[#f5efe6] transition-colors">
      <FloatingNav
        onOpenPalette={() => setPaletteOpen(true)}
        darkMode={darkMode}
        onToggleDark={toggleDark}
      />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />
      <EasterEggs />

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[#473335]/15 dark:border-white/10 bg-[#fafafa] dark:bg-[#141112] text-[#473335] dark:text-[#f5efe6] px-4 sm:px-8 py-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <div>
            <div className="font-sans text-4xl sm:text-5xl font-bold tracking-tight">
              {PROFILE.footerBrand}
            </div>
            <p className="font-mono text-xs text-[#473335]/70 dark:text-[#f5efe6]/65 mt-2">
              {PROFILE.name} · {PROFILE.location} · {PROFILE.email}
            </p>
            <p className="font-mono text-[11px] text-[#548687] mt-1">
              Easter eggs: type &quot;404&quot; or &quot;oreo&quot; anywhere on the page
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono text-xs font-medium">
            <Link href="/" className="hover:text-[#B0413E] transition-colors">
              Home
            </Link>
            <Link href="/work" className="hover:text-[#B0413E] transition-colors">
              Work
            </Link>
            <Link href="/about" className="hover:text-[#B0413E] transition-colors">
              About
            </Link>
            <Link href="/lab" className="hover:text-[#B0413E] transition-colors">
              Lab
            </Link>
            <Link href="/resume" className="hover:text-[#B0413E] transition-colors">
              Resume
            </Link>
            <Link href="/contact" className="hover:text-[#B0413E] transition-colors">
              Contact
            </Link>
            <a
              href="https://github.com/labdhishah73"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#B0413E] hover:underline"
            >
              GitHub <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
