"use client";

const links = [
  { label: "GitHub", href: "https://github.com/talibmohammad" },
  { label: "LinkedIn", href: "https://linkedin.com/in/talib-mohammad" },
  { label: "Email", href: "mailto:talibmohammad3003@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-[#030712]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-blue/20 to-transparent" />
      <div className="section-container py-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-electric-blue to-neon-purple">
              <span className="text-sm font-bold text-white">TM</span>
            </div>
            <span className="font-[var(--font-space-grotesk)] text-sm font-semibold text-white">
              talib<span className="text-electric-blue">.dev</span>
            </span>
          </div>

          {/* Copyright */}
          <p className="font-[var(--font-jetbrains-mono)] text-xs text-[#475569]">
            <span className="text-electric-blue">$</span> built with Next.js &amp; TypeScript — © {new Date().getFullYear()}
          </p>

          {/* Links */}
          <div className="flex gap-5">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-sm text-[#64748b] transition-colors duration-200 hover:text-electric-blue"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
