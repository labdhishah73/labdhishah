"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#B0413E] focus:text-white focus:font-mono focus:text-xs"
      >
        Skip to content
      </a>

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

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-[#473335]/15 dark:border-white/10 bg-[#fafafa] dark:bg-[#141112] text-[#473335] dark:text-[#f5efe6] px-4 sm:px-8 py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-6 space-y-2">
            <div className="font-sans text-4xl sm:text-5xl font-bold tracking-[-0.04em]">
              {PROFILE.footerBrand}
            </div>
            <p className="font-mono text-xs text-[#473335]/70 dark:text-[#f5efe6]/65">
              {PROFILE.name} · {PROFILE.location} · {PROFILE.email}
            </p>
            <p className="font-mono text-[11px] text-[#548687]">
              Easter eggs: type &quot;404&quot; or &quot;oreo&quot; anywhere on the page
            </p>
          </div>

          {/* Dotted Leader Link List */}
          <div className="md:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5 font-mono text-xs">
            {[
              { label: "HOME", href: "/" },
              { label: "WORK", href: "/work" },
              { label: "ABOUT", href: "/about" },
              { label: "LAB", href: "/lab" },
              { label: "RESUME", href: "/resume" },
              { label: "CONTACT", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center gap-2 hover:text-[#B0413E] transition-colors"
              >
                <span>{link.label}</span>
                <span className="flex-1 border-b border-dashed border-[#473335]/20 dark:border-white/20" />
                <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
