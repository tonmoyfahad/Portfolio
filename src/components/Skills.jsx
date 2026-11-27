import { motion } from "framer-motion";
import { Code2, Sparkles, Wrench, Cpu } from "lucide-react";
import { skillCategories } from "../data/portfolioData";

const iconMap = {
  core: Code2,
  craft: Sparkles,
  tools: Wrench,
};

const springTransition = { type: "spring", stiffness: 360, damping: 24 };

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-y border-slate-200/80 bg-slate-100/60 py-20 dark:border-slate-800/80 dark:bg-slate-950/35 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#2563EB] dark:text-blue-400">
            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Skills &amp; Tech Stack</span>
          </div>
          <h2
            id="skills-heading"
            className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
          >
            Modern tools for fast, maintainable frontends.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            A focused stack centered around React.js, Tailwind CSS, ES6+
            JavaScript, semantic HTML5/CSS3, and everyday developer tooling.
          </p>
        </motion.div>

        {/* Categorized Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const CategoryIcon = iconMap[category.id] || Code2;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-xl transition-colors hover:border-[#2563EB]/60 dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-black/40 dark:hover:border-[#2563EB]/70"
              >
                <div
                  aria-hidden="true"
                  className="bg-brand-gradient absolute inset-x-0 top-0 h-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="mb-6 flex items-center gap-3.5">
                  <div className="bg-brand-gradient flex h-11 w-11 items-center justify-center rounded-xl border border-[#2563EB]/40 text-white shadow-sm shadow-[#2563EB]/20">
                    <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  {category.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {skill.name}
                        </span>
                        <motion.span
                          whileHover={{ scale: 1.06 }}
                          whileTap={{ scale: 0.96 }}
                          transition={springTransition}
                          className="rounded-md border border-[#2563EB]/25 bg-[#2563EB]/10 px-2 py-0.5 font-mono text-[11px] font-medium text-[#2563EB] dark:border-[#2563EB]/35 dark:bg-[#2563EB]/20 dark:text-blue-300"
                        >
                          {skill.level}
                        </motion.span>
                      </div>

                      <div
                        role="progressbar"
                        aria-label={`${skill.name} proficiency`}
                        aria-valuenow={skill.percent}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
                      >
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: skill.percent / 100 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                          style={{
                            background:
                              "linear-gradient(90deg, #1E3A8A, #2563EB, #60A5FA)",
                          }}
                          className="h-full w-full origin-left rounded-full"
                        />
                      </div>

                      <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                        {skill.note}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
