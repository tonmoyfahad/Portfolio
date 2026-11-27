import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderGit2,
  ExternalLink,
  Github,
  ShoppingBag,
  CheckSquare,
  CloudSun,
  LayoutGrid,
} from "lucide-react";
import { projects, projectCategories } from "../data/portfolioData";

const springTransition = { type: "spring", stiffness: 360, damping: 24 };

function ProjectPreview({ type, accent }) {
  return (
    <div
      className={`relative h-48 w-full overflow-hidden border-b border-slate-200/80 bg-gradient-to-br ${accent} p-4 dark:border-slate-800`}
      aria-hidden="true"
    >
      {/* Subtle UI Mockup Frame */}
      <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/30 bg-white/85 shadow-md backdrop-blur-md dark:border-slate-700/70 dark:bg-[#0F172A]/90">
        <div className="flex items-center justify-between border-b border-slate-200/80 px-3 py-2 dark:border-slate-800">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono text-[10px] text-slate-400">
            preview.app
          </span>
        </div>

        <div className="flex flex-1 items-center justify-center p-3">
          {type === "ecommerce" && (
            <div className="grid w-full grid-cols-3 gap-2">
              <div className="col-span-2 space-y-2 rounded-lg bg-slate-100 p-2.5 dark:bg-slate-900">
                <div className="h-2.5 w-20 rounded bg-[#2563EB]/45" />
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="h-12 rounded-md bg-white dark:bg-slate-800" />
                  <div className="h-12 rounded-md bg-white dark:bg-slate-800" />
                </div>
              </div>
              <div className="flex flex-col items-center justify-center gap-1.5 rounded-lg border border-[#2563EB]/35 bg-[#2563EB]/10 p-2">
                <ShoppingBag className="h-5 w-5 text-[#2563EB] dark:text-blue-400" />
                <span className="font-mono text-[10px] font-semibold text-[#2563EB] dark:text-blue-300">
                  Cart (3)
                </span>
              </div>
            </div>
          )}

          {type === "tasks" && (
            <div className="grid w-full grid-cols-3 gap-2">
              {["To Do", "Active", "Done"].map((col, idx) => (
                <div
                  key={col}
                  className="space-y-1.5 rounded-lg bg-slate-100 p-2 dark:bg-slate-900"
                >
                  <div className="flex items-center gap-1">
                    <CheckSquare
                      className={`h-3 w-3 ${
                        idx === 2 ? "text-[#2563EB]" : "text-slate-400"
                      }`}
                    />
                    <span className="font-mono text-[9px] font-semibold text-slate-600 dark:text-slate-300">
                      {col}
                    </span>
                  </div>
                  <div className="h-5 rounded bg-white dark:bg-slate-800" />
                  <div className="h-5 rounded bg-white/75 dark:bg-slate-800/75" />
                </div>
              ))}
            </div>
          )}

          {type === "weather" && (
            <div className="flex w-full items-center justify-between gap-3 rounded-lg bg-slate-100 px-4 py-3 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <CloudSun className="h-8 w-8 text-[#2563EB] dark:text-blue-400" />
                <div>
                  <p className="font-mono text-lg font-bold text-slate-900 dark:text-white">
                    24°C
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    Clear Sky • 5-Day API
                  </p>
                </div>
              </div>
              <div className="flex gap-1.5">
                {[22, 25, 21].map((temp, i) => (
                  <div
                    key={i}
                    className="rounded-md bg-white px-2 py-1.5 text-center font-mono text-[10px] text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {temp}°
                  </div>
                ))}
              </div>
            </div>
          )}

          {type === "saas" && (
            <div className="grid w-full grid-cols-4 gap-2">
              <div className="col-span-2 flex flex-col justify-between rounded-lg bg-slate-100 p-2.5 dark:bg-slate-900">
                <LayoutGrid className="h-4 w-4 text-[#2563EB]" />
                <div className="space-y-1">
                  <div className="h-2 w-16 rounded bg-slate-300 dark:bg-slate-700" />
                  <div className="h-2 w-12 rounded bg-[#2563EB]/45" />
                </div>
              </div>
              <div className="col-span-2 space-y-1.5">
                <div className="h-9 rounded-lg bg-slate-100 dark:bg-slate-900" />
                <div className="h-9 rounded-lg border border-[#2563EB]/35 bg-[#2563EB]/15" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#2563EB] dark:text-blue-400">
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Featured Work</span>
            </div>
            <h2
              id="projects-heading"
              className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
            >
              Projects built for clarity &amp; speed.
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Explore practical frontend applications solving real user-flow
              problems with clean state management and responsive UI.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="group"
            aria-label="Filter projects by technology"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-200/90 bg-white/85 p-1.5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75"
          >
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <motion.button
                  key={category}
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={springTransition}
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "text-white"
                      : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="bg-brand-gradient absolute inset-0 rounded-xl shadow-sm shadow-[#2563EB]/30"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mt-10 grid gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -5 }}
                transition={springTransition}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 shadow-lg shadow-slate-900/5 backdrop-blur-xl transition-colors hover:border-[#2563EB]/65 dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-black/40 dark:hover:border-[#2563EB]/75"
              >
                <div
                  aria-hidden="true"
                  className="bg-brand-gradient absolute inset-x-0 top-0 z-10 h-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <ProjectPreview
                  type={project.previewType}
                  accent={project.accent}
                />

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-lg border border-[#2563EB]/30 bg-[#2563EB]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#2563EB] dark:border-[#2563EB]/40 dark:bg-[#2563EB]/20 dark:text-blue-300">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="bg-brand-gradient rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium text-white">
                        Featured
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-slate-950 transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-blue-400">
                    {project.title}
                  </h3>

                  <div className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    <p>
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        Problem:{" "}
                      </span>
                      {project.problem}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        Solution:{" "}
                      </span>
                      {project.solution}
                    </p>
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ scale: 1.05 }}
                        transition={springTransition}
                        className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-[#0F172A]/85 dark:text-slate-300"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="mt-6 flex items-center gap-3 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -1, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      transition={springTransition}
                      aria-label={`Live Demo for ${project.title}`}
                      className="bg-brand-gradient inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#2563EB]/40 px-4 py-2.5 text-xs font-semibold text-white shadow-sm shadow-[#2563EB]/20 transition-shadow hover:shadow-md hover:shadow-[#2563EB]/30 sm:text-sm"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>Live Demo</span>
                    </motion.a>

                    <motion.a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -1, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      transition={springTransition}
                      aria-label={`GitHub repository for ${project.title}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#0F172A]/75 dark:text-slate-200 dark:hover:border-[#2563EB] dark:hover:text-blue-400 sm:text-sm"
                    >
                      <Github className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                      <span>GitHub Repo</span>
                    </motion.a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
