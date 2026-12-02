import React, { useState } from "react";
import { ReflectedGlow } from "./../Shared/Glow";
import { useTheme } from "../../hooks/useTheme";
import myPfp from "../../../public/images/my_pfp_new.webp";
import myPfpDark from "../../../public/images/pfp/graduation-headshot-formal.webp";
import myLogo from "../../../public/myLogo.png";
import myResume from "../../../public/files/JOHN PHILLIP MALBAS - RESUME.pdf"

export const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
];

const NavLinks = ({ items, onItemClick, isDark, onToggleTheme, isVertical = false }) => {
  // Glass pill that glides to whichever link is hovered / focused (desktop only)
  const [pill, setPill] = useState({ left: 0, top: 0, width: 0, height: 0, visible: false });
  const [animate, setAnimate] = useState(false);

  const movePill = (e) => {
    if (isVertical) return;
    const el = e.currentTarget;
    // First appearance snaps into place; after that it glides
    setAnimate(pill.visible);
    setPill({
      left: el.offsetLeft,
      top: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
      visible: true,
    });
  };

  const hidePill = () => setPill((p) => ({ ...p, visible: false }));

  return (
    <ul
      onMouseLeave={hidePill}
      onBlur={hidePill}
      className={`relative flex ${isVertical ? "flex-col gap-y-4" : "flex-row items-center gap-x-1 md:gap-x-2"}`}
    >
      {!isVertical && (
        <span
          aria-hidden="true"
          style={{
            left: pill.left,
            top: pill.top,
            width: pill.width,
            height: pill.height,
          }}
          className={`pointer-events-none absolute z-0 rounded-full border backdrop-blur-md
            bg-sunset-amber/25 border-sunset-bright/40 shadow-[0_4px_16px_rgba(234,97,19,0.18),inset_0_1px_0_rgba(255,255,255,0.7)]
            dark:bg-sunset-bright/15 dark:border-sunset-amber/30 dark:shadow-[0_4px_20px_rgba(234,97,19,0.25),inset_0_1px_0_rgba(255,255,255,0.15)]
            ${pill.visible ? "opacity-100" : "opacity-0"}
            ${
              animate
                ? "transition-[left,top,width,height,opacity] duration-300 ease-[cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none"
                : "transition-[opacity] duration-150"
            }`}
        />
      )}

      {items.map((item) => (
        <li key={item.label} onMouseEnter={movePill} onFocus={movePill}>
          <a
            href={item.href}
            onClick={onItemClick}
            className={`cursor-none relative z-10 block text-xs md:text-2xs font-semibold uppercase tracking-widest text-neutral-700 hover:text-neutral-950 dark:text-sunset-dusk dark:hover:text-white transition-colors duration-200 ${
              isVertical ? "" : "px-4 py-2"
            }`}
          >
            {item.label}
          </a>
        </li>
      ))}

      <li className={isVertical ? "pt-2" : "pl-2"}>
        <ReflectedGlow>
          <button
            type="button"
            onClick={() => {
              if (onToggleTheme) onToggleTheme();
              if (onItemClick) onItemClick();
            }}
            aria-label="Toggle theme mode"
            className="bg-white/80 hover:bg-white text-neutral-900 border-neutral-300 dark:bg-sunset-dusk/80 dark:text-sunset-peach dark:border-white/10 dark:hover:border-sunset-deep backdrop-blur-md inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest border px-4 py-2 rounded-full transition-all duration-200 cursor-none shadow-sm"
          >
            {isDark ? (
              <>
                <svg
                  className="cursor-none w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
                <span>Light</span>
              </>
            ) : (
              <>
                <svg
                  className="cursor-none w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
                <span>Dark</span>
              </>
            )}
          </button>
        </ReflectedGlow>
      </li>
    </ul>
  );
};

const Brand = () => (
  <a href="#" className="cursor-none flex items-center gap-x-3 group">
    <div className="h-9 w-9 rounded-full overflow-hidden flex-shrink-0 transition-transform group-hover:scale-105 border border-neutral-300 dark:border-white/10">
      <img src={myLogo} alt="John Phillip Lor Malbas" className="h-full w-full object-cover" />
    </div>
    <ReflectedGlow>
      <span className="font-bold text-sm tracking-wider text-neutral-900 dark:text-sunset-bright">
        JPLM.DEV
      </span>
    </ReflectedGlow>
  </a>
);

const DesktopNavMenu = ({ items, isDark, onToggleTheme }) => (
  <nav aria-label="Desktop Navigation" className="hidden md:block">
    <NavLinks items={items} isDark={isDark} onToggleTheme={onToggleTheme} />
  </nav>
);

const MobileNavToggle = ({ isOpen, onToggle }) => (
  <button
    onClick={onToggle}
    type="button"
    aria-expanded={isOpen}
    aria-label="Toggle navigation menu"
    className="md:hidden text-neutral-800 dark:text-white focus:outline-none p-2"
  >
    <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
      {isOpen ? (
        <path fillRule="evenodd" clipRule="evenodd" d="M18.278 16.864a1 1 0 0 1-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 0 1-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 0 1 1.414-1.414l4.829 4.828 4.828-4.828a1 1 0 1 1 1.414 1.414l-4.828 4.829 4.828 4.828z" />
      ) : (
        <path fillRule="evenodd" d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z" />
      )}
    </svg>
  </button>
);

const MobileNavDrawer = ({ items, onClose, isDark, onToggleTheme }) => (
  <div className="fixed inset-x-0 top-[64px] bg-white/90 dark:bg-neutral-900/80 backdrop-blur-xl border-b border-neutral-200 dark:border-white/10 p-6 md:hidden shadow-lg z-40">
    <nav aria-label="Mobile Navigation">
      <NavLinks items={items} onItemClick={onClose} isDark={isDark} onToggleTheme={onToggleTheme} isVertical />
    </nav>
  </div>
);

export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="cursor-none sticky top-0 z-50 w-full bg-white/70 dark:bg-neutral-950/40 backdrop-blur-xl border-b border-black/5 dark:border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Brand />
        <DesktopNavMenu items={NAV_ITEMS} isDark={isDark} onToggleTheme={toggleTheme} />
        <MobileNavToggle isOpen={isMobileMenuOpen} onToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
        {isMobileMenuOpen && (
          <MobileNavDrawer items={NAV_ITEMS} onClose={() => setIsMobileMenuOpen(false)} isDark={isDark} onToggleTheme={toggleTheme} />
        )}
      </div>
    </header>
  );
};

const StatusBadge = ({ text }) => (
  <div className="inline-flex items-center gap-x-2 px-3 py-1.5 rounded-full bg-white/60 dark:bg-neutral-900/40 backdrop-blur-md border border-neutral-300/70 dark:border-sunset-deep/60 text-neutral-800 dark:text-sunset-bright text-xs font-medium mb-6 shadow-xs transition-colors duration-200">
    <span className="relative flex h-2 w-2">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
    </span>
    {text}
  </div>
);

// --- Glass button styles (shared by the hero CTAs) ---
const glassBase =
  "cursor-none inline-flex items-center justify-center whitespace-nowrap px-5 py-2 rounded-full border backdrop-blur-md font-small text-sm md:text-sm transition-all duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const glassPrimary =
  "bg-sunset-deep/70 border-white/30 text-white " +
  "shadow-[0_8px_24px_rgba(234,97,19,0.35),inset_0_1px_0_rgba(255,255,255,0.35)] " +
  "hover:bg-sunset-deep/90 hover:shadow-[0_10px_32px_rgba(234,97,19,0.55),inset_0_1px_0_rgba(255,255,255,0.45)]";

const glassSecondary =
  "bg-white/50 border-white/70 text-neutral-800 " +
  "shadow-[0_4px_16px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.8)] " +
  "hover:bg-sunset-amber/25 hover:border-sunset-bright/50 hover:text-sunset-dusk " +
  "dark:bg-white/5 dark:border-sunset-amber/30 dark:text-sunset-bright " +
  "dark:shadow-[0_4px_20px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.12)] " +
  "dark:hover:bg-sunset-bright/15 dark:hover:border-sunset-amber/50 dark:hover:text-sunset-peach";

const HeroCTA = () => (
  <div className="flex flex-wrap items-center gap-3 pt-2">
    <a
      href={myResume}
      target="_blank"
      rel="noopener noreferrer"
      className={`${glassBase} ${glassPrimary}`}
    >
      My Resume
    </a>
    <a
      href="https://github.com/Zaido219"
      target="_blank"
      rel="noopener noreferrer"
      className={`${glassBase} ${glassSecondary}`}
    >
      Github
    </a>
    <a
      href="https://www.linkedin.com/in/john-phillip-lor-malbas-16b649399/?isSelfProfile=true"
      target="_blank"
      rel="noopener noreferrer"
      className={`${glassBase} ${glassSecondary}`}
    >
      LinkedIn
    </a>
    <a
      href="mailto:johnphilliplormalbas2@gmail.com"
      className={`${glassBase} ${glassSecondary}`}
    >
      Email Me
    </a>
  </div>
);

export const HeroSection = () => {
  return (
    <section className="min-h-screen bg-transparent text-neutral-900 dark:text-white flex flex-col justify-between selection:bg-sunset-bright/20 transition-colors duration-300">
      <main className="w-full max-w-7xl mx-auto px-6 py-12 md:py-24 flex-1 flex flex-col md:flex-row items-center justify-between gap-12 md:gap-6">
        <div className="flex-1 w-full min-w-0 max-w-2xl">
          <StatusBadge text="Available for work" />
          <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-[#F88F22] mb-4 leading-none">
            John Phillip Lor Malbas
          </h1>

          <h2 className="text-xl sm:text-2xl font-semibold text-neutral-700 dark:text-sunset-bright mb-5">
            Software Developer
          </h2>

          <p className="text-neutral-600 dark:text-sunset-bright text-base sm:text-sm leading-relaxed max-w-l mb-7">
            I build data-driven web apps with Django, React, and Python, 
            and I'm learning to build the AI behind them. Currently looking for my first full-time developer role.
          </p>

          <HeroCTA />
        </div>

        <div className="flex-1 flex justify-center md:justify-end w-full">
          <div className="relative w-full max-w-md aspect-square group -translate-x-[10px]">
            <div
              aria-hidden="true"
              className="absolute -inset-1 sm:-inset-2 rounded-3xl bg-gradient-to-tr from-sunset-deep via-sunset-bright to-sunset-amber opacity-30 dark:opacity-40 blur-2xl transition duration-500 group-hover:opacity-60 dark:group-hover:opacity-70 group-hover:blur-3xl"
            />

            <div className="relative w-full h-full rounded-2xl bg-white/70 dark:bg-neutral-900/40 backdrop-blur-xl border border-black/10 dark:border-sunset-deep shadow-xl dark:shadow-2xl overflow-hidden">
              <img
                src={myPfp}
                alt="John Phillip Lor Malbas"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-100 transition-opacity duration-500 ease-in-out dark:opacity-0 motion-reduce:transition-none"
                loading="eager"
              />
              <img
                src={myPfpDark}
                alt="John Phillip Lor Malbas"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-opacity duration-500 ease-in-out dark:opacity-100 motion-reduce:transition-none"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </main>
    </section>
  );
};