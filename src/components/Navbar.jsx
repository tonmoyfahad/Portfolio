import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Download, Terminal } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, personalInfo } from "../data/portfolioData";

const springTransition = { type: "spring", stiffness: 380, damping: 24 };

export default function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/85 shadow-sm backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#0F172A]/85 dark:shadow-black/30"
          : "border-b border-transparent bg-white/60 backdrop-blur-md dark:bg-[#0F172A]/60"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Brand Logo / Name */}
        <motion.a
          href="#top"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={springTransition}
          className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none"
          aria-label={`${personalInfo.name} — Back to top`}
        > 
          <span className="bg-brand-gradient flex h-9 w-9 items-center justify-center rounded-xl border border-[#2563EB]/40 text-white shadow-sm shadow-[#2563EB]/25 transition-transform duration-200 group-hover:scale-105">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              {personalInfo.name}
            </span>
            <span className="font-mono text-[11px] font-medium text-[#2563EB] dark:text-blue-400">
              {personalInfo.brandHandle}
            </span>
          </span>
        </motion.a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <motion.a
                href={link.href}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={springTransition}
                className="inline-block rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-[#2563EB]/10 hover:text-[#2563EB] dark:text-slate-300 dark:hover:bg-[#2563EB]/15 dark:hover:text-blue-400"
              >
                {link.label}
              </motion.a>
            </li>
          ))}
        </ul>

        {/* Right Actions: Theme Toggle + Download CV + Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <motion.button
            type="button"
            onClick={onToggleTheme}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={springTransition}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700/80 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:border-[#2563EB] dark:hover:text-blue-400"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </motion.button>

          <motion.a
            href={personalInfo.cvUrl}
            download={personalInfo.cvFileName}
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={springTransition}
            className="bg-brand-gradient hidden items-center gap-2 rounded-xl border border-[#2563EB]/40 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-[#2563EB]/20 transition-shadow hover:shadow-lg hover:shadow-[#2563EB]/30 sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download CV</span>
          </motion.a>

          <motion.button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            whileTap={{ scale: 0.94 }}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700/80 dark:bg-slate-900/90 dark:text-slate-200 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </motion.button>
        </div>
      </nav>

      {/* Mobile Hamburger Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#0F172A]/95 md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="rounded-xl px-3.5 py-2.5 text-base font-medium text-slate-700 transition-colors hover:bg-[#2563EB]/10 hover:text-[#2563EB] dark:text-slate-300 dark:hover:bg-[#2563EB]/15 dark:hover:text-blue-400"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={personalInfo.cvUrl}
                download={personalInfo.cvFileName}
                onClick={handleLinkClick}
                className="bg-brand-gradient mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-[#2563EB]/40 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
