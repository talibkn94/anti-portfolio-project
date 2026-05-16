"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Fintech", href: "#fintech" },
  { label: "Streaming", href: "#streaming" },
  { label: "Projects", href: "#projects" },
  { label: "System Design", href: "#system-design" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Intersection observer for active section highlighting
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.3, rootMargin: "-80px 0px -40% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/[0.06] bg-[#0a0e1a]/80 shadow-[0_4px_30px_rgba(0,0,0,0.4)] backdrop-blur-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="section-container flex h-16 items-center justify-between">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-electric-blue to-neon-purple shadow-[0_0_16px_rgba(0,212,255,0.3)]">
              <span className="font-[var(--font-space-grotesk)] text-xs font-bold text-white">TM</span>
            </div>
            <span className="font-[var(--font-space-grotesk)] text-sm font-semibold tracking-wide text-white">
              talib<span className="text-electric-blue">.dev</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-0.5 xl:flex">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-lg px-3 py-2 text-[13px] font-medium transition-all duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-[#94a3b8] hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-x-2 bottom-0.5 h-0.5 rounded-full bg-electric-blue"
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Desktop CTA + mobile button row */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden rounded-lg bg-gradient-to-r from-electric-blue to-neon-purple px-6 py-2.5 text-xs font-semibold text-white shadow-[0_0_16px_rgba(0,212,255,0.2)] transition-all duration-300 hover:shadow-[0_0_24px_rgba(0,212,255,0.4)] xl:block"
            >
              Hire Me
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/[0.08] xl:hidden"
            >
              <span
                className={`h-px w-5 bg-white transition-all duration-300 ${
                  mobileOpen ? "translate-y-[3px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-5 bg-white transition-all duration-300 ${
                  mobileOpen ? "opacity-0 scale-x-0" : ""
                }`}
              />
              <span
                className={`h-px w-5 bg-white transition-all duration-300 ${
                  mobileOpen ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 border-b border-white/[0.06] bg-[#0a0e1a]/95 backdrop-blur-2xl xl:hidden"
          >
            <div className="section-container flex flex-col py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-[#94a3b8] transition-colors hover:bg-white/[0.04] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="mt-3 rounded-lg bg-gradient-to-r from-electric-blue to-neon-purple px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
