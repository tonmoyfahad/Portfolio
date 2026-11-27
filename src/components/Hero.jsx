import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Github,
  Linkedin,
  GraduationCap,
  Code2,
} from "lucide-react";
import { personalInfo } from "../data/portfolioData";

const socialIconMap = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Email: Mail,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const springTransition = { type: "spring", stiffness: 360, damping: 24 };

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-200/80 bg-grid-pattern py-16 dark:border-slate-800/80 sm:py-24 lg:py-28"
    >
      {/* Primary Brand Gradient Ambient Glow & Overlay */}
      <div
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(135deg, rgba(15, 23, 42, 0.18), rgba(37, 99, 235, 0.14))",
        }}
        className="pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        style={{ background: "linear-gradient(135deg, #0F172A, #2563EB)" }}
        className="pointer-events-none absolute -top-40 right-1/4 h-96 w-96 rounded-full opacity-20 blur-3xl dark:opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 left-1/4 h-80 w-80 rounded-full bg-[#2563EB]/15 blur-3xl dark:bg-[#2563EB]/20"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column: Staggered Text & CTAs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          {/* Availability Badge */}
          <motion.div
            variants={itemVariants}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#2563EB]/35 bg-[#2563EB]/10 px-3.5 py-1.5 text-xs font-medium text-[#2563EB] backdrop-blur-md dark:border-[#2563EB]/45 dark:bg-[#2563EB]/15 dark:text-blue-300"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2563EB] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2563EB]" />
            </span>
            <span>{personalInfo.availability}</span>
          </motion.div>

          {/* Name Intro + Bold Headline */}
          <motion.p
            variants={itemVariants}
            className="mb-3 font-mono text-sm font-semibold text-[#2563EB] dark:text-blue-400 sm:text-base"
          >
            Hi, I&apos;m {personalInfo.name} — {personalInfo.role}
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={itemVariants}
            className="text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]"
          >
            {personalInfo.headlinePrefix}{" "}
            <span className="bg-gradient-to-r from-[#2563EB] via-blue-500 to-sky-400 bg-clip-text text-transparent">
              {personalInfo.headlineAccent}
            </span>{" "}
            {personalInfo.headlineSuffix}
          </motion.h1>

          {/* Bio */}
          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
          >
            {personalInfo.bio}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={springTransition}
              className="bg-brand-gradient group inline-flex items-center gap-2 rounded-xl border border-[#2563EB]/40 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition-shadow hover:shadow-xl hover:shadow-[#2563EB]/35"
            >
              <span>View Projects</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={springTransition}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-6 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur-md transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-100 dark:hover:border-[#2563EB] dark:hover:text-blue-400"
            >
              <Mail className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              <span>Contact Me</span>
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <span className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Connect:
            </span>
            {personalInfo.socials.map((social) => {
              const Icon = socialIconMap[social.name] || Mail;
              const isExternal = social.href.startsWith("http");
              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={springTransition}
                  aria-label={`${social.name}: ${social.handle}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700 backdrop-blur-sm transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-[#2563EB] dark:hover:text-blue-400"
                >
                  <Icon className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>{social.name}</span>
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Right Column: Floating Profile Image Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.02 }}
            className="relative w-full max-w-[360px]"
          >
            {/* Glowing Backdrop Aura */}
            <div
              aria-hidden="true"
              style={{ background: "linear-gradient(135deg, #0F172A, #2563EB)" }}
              className="absolute -inset-3 rounded-3xl opacity-45 blur-2xl dark:opacity-65"
            />

            {/* Gradient Border Ring */}
            <div
              style={{ background: "linear-gradient(135deg, #0F172A, #2563EB)" }}
              className="relative rounded-2xl p-[3px] shadow-2xl shadow-[#2563EB]/25"
            >
              <div className="relative overflow-hidden rounded-[13px] bg-slate-900">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={personalInfo.profileImage}
                    alt={`${personalInfo.name} — ${personalInfo.role}`}
                    width={480}
                    height={600}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* Subtle Bottom Gradient Overlay & Role Badge */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F172A]/95 via-[#0F172A]/60 to-transparent" />

                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#0F172A]/85 px-3.5 py-2.5 backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2563EB]/20 text-blue-400">
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-white">
                        {personalInfo.name}
                      </p>
                      <p className="font-mono text-[10px] text-blue-300">
                        React • Tailwind • ES6+
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-[#2563EB]/40 bg-[#2563EB]/20 px-2 py-1 font-mono text-[10px] font-semibold text-blue-200">
                    <GraduationCap className="h-3 w-3" aria-hidden="true" />
                    3.40
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
