import { motion } from "framer-motion";
import { ArrowUp, Terminal } from "lucide-react";
import { navLinks, personalInfo } from "../data/portfolioData";

const springTransition = { type: "spring", stiffness: 360, damping: 24 };

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white py-10 dark:border-slate-800/80 dark:bg-[#0F172A]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        {/* Brand & Copyright */}
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <div className="flex items-center gap-2">
            <Terminal
              className="h-4 w-4 text-[#2563EB] dark:text-blue-400"
              aria-hidden="true"
            />
            <span className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
              {personalInfo.name}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            &copy; {currentYear} {personalInfo.name}. Built with React, Tailwind
            CSS &amp; Lucide.
          </p>
        </div>

        {/* Quick Links */}
        <nav aria-label="Footer Navigation">
          <ul className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-300">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-[#2563EB] dark:hover:text-blue-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Back to Top Button */}
        <motion.button
          type="button"
          onClick={scrollToTop}
          whileHover={{ y: -2, scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          transition={springTransition}
          aria-label="Back to top"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-[#2563EB] dark:hover:text-blue-400"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
        </motion.button>
      </div>
    </footer>
  );
}
