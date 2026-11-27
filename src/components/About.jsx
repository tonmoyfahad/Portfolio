import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, CheckCircle2, User } from "lucide-react";
import { aboutData, educationData } from "../data/portfolioData";

const springTransition = { type: "spring", stiffness: 360, damping: 24 };

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* About Narrative + Stat Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#2563EB] dark:text-blue-400">
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{aboutData.eyebrow}</span>
            </div>

            <h2
              id="about-heading"
              className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
            >
              {aboutData.title}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {aboutData.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Key Metrics Grid */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {aboutData.highlights.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -3, scale: 1.01 }}
                  transition={springTransition}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/85 p-4 backdrop-blur-md transition-colors hover:border-[#2563EB]/60 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-[#2563EB]/70"
                >
                  <div
                    aria-hidden="true"
                    className="bg-brand-gradient absolute inset-x-0 top-0 h-0.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-950 dark:text-white">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#2563EB] dark:text-blue-400">
                    {item.subtext}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Dedicated Education Card */}
          <motion.div
            id="education"
            aria-labelledby="education-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className="lg:col-span-6"
          >
            <div className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl transition-colors hover:border-[#2563EB]/60 dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-black/40 dark:hover:border-[#2563EB]/70 sm:p-8">
              <div
                aria-hidden="true"
                className="bg-brand-gradient absolute inset-x-0 top-0 h-1 opacity-70 transition-opacity group-hover:opacity-100"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#2563EB]/15 blur-2xl"
              />

              <div className="relative flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/80 pb-6 dark:border-slate-800">
                <div className="flex items-start gap-3.5">
                  <div className="bg-brand-gradient flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#2563EB]/40 text-white shadow-md shadow-[#2563EB]/20">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
                      Education
                    </span>
                    <h3
                      id="education-heading"
                      className="mt-1 text-lg font-bold leading-snug text-slate-950 dark:text-white sm:text-xl"
                    >
                      {educationData.degree}
                    </h3>
                  </div>
                </div>

                {/* CGPA Badge */}
                <div className="inline-flex items-center gap-2 rounded-xl border border-[#2563EB]/35 bg-[#2563EB]/10 px-3.5 py-2 text-[#2563EB] dark:border-[#2563EB]/45 dark:bg-[#2563EB]/20 dark:text-blue-300">
                  <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono text-sm font-bold">
                    CGPA: {educationData.cgpa} / {educationData.cgpaScale}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {educationData.summary}
              </p>

              {/* Focus Areas */}
              <div className="mt-6">
                <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">
                  <BookOpen
                    className="h-3.5 w-3.5 text-[#2563EB] dark:text-blue-400"
                    aria-hidden="true"
                  />
                  Key Focus Areas
                </h4>
                <ul className="space-y-2.5">
                  {educationData.focusAreas.map((point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-blue-400"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Relevant Coursework Pills */}
              <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Relevant Coursework
                </h4>
                <div className="flex flex-wrap gap-2">
                  {educationData.coursework.map((course) => (
                    <motion.span
                      key={course}
                      whileHover={{ scale: 1.04 }}
                      transition={springTransition}
                      className="rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB] dark:border-slate-800 dark:bg-[#0F172A]/80 dark:text-slate-300 dark:hover:border-[#2563EB]/60 dark:hover:text-blue-300"
                    >
                      {course}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
