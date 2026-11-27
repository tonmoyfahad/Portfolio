import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Send,
  Copy,
  Check,
  Github,
  Linkedin,
  MapPin,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { personalInfo } from "../data/portfolioData";

const initialForm = {
  name: "",
  email: "",
  message: "",
};

const springTransition = { type: "spring", stiffness: 360, damping: 24 };

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message =
        "Please include a short message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setFormData(initialForm);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-slate-200/80 bg-slate-100/60 py-20 dark:border-slate-800/80 dark:bg-slate-950/35 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#2563EB] dark:text-blue-400">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Get In Touch</span>
          </div>
          <h2
            id="contact-heading"
            className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
          >
            Let&apos;s build something great together.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Looking to hire {personalInfo.name} as a Junior Frontend Developer
            or freelance UI partner? Send a message or copy my email directly.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Info & Copy-to-Clipboard */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-xl transition-colors hover:border-[#2563EB]/60 dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-black/40 dark:hover:border-[#2563EB]/70">
              <div
                aria-hidden="true"
                className="bg-brand-gradient absolute inset-x-0 top-0 h-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                Direct Contact
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Quickest way to reach {personalInfo.name} for interviews or
                project inquiries.
              </p>

              {/* Email Copy Box */}
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#0F172A]/85">
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Email Address
                </span>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="truncate font-mono text-sm font-medium text-slate-900 hover:text-[#2563EB] dark:text-slate-100 dark:hover:text-blue-400"
                  >
                    {personalInfo.email}
                  </a>
                  <motion.button
                    type="button"
                    onClick={handleCopyEmail}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    transition={springTransition}
                    aria-label="Copy email address to clipboard"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#2563EB] dark:hover:text-blue-400"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-emerald-500"
                          aria-hidden="true"
                        />
                        <span className="text-emerald-600 dark:text-emerald-400">
                          Copied!
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy
                          className="h-3.5 w-3.5 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        <span>Copy</span>
                      </>
                    )}
                  </motion.button>
                </div>
                <span className="sr-only" aria-live="polite">
                  {copied ? "Email copied to clipboard" : ""}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                <MapPin
                  className="h-4 w-4 text-[#2563EB] dark:text-blue-400"
                  aria-hidden="true"
                />
                <span>{personalInfo.location}</span>
              </div>

              {/* Social Buttons */}
              <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Social Profiles
                </p>
                <div className="flex flex-wrap gap-3">
                  {personalInfo.socials
                    .filter((s) => s.name === "GitHub" || s.name === "LinkedIn")
                    .map((social) => {
                      const Icon = social.name === "GitHub" ? Github : Linkedin;
                      return (
                        <motion.a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ y: -2, scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          transition={springTransition}
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-800 dark:bg-[#0F172A]/75 dark:text-slate-200 dark:hover:border-[#2563EB] dark:hover:text-blue-400"
                        >
                          <Icon
                            className="h-4 w-4 text-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>{social.name}</span>
                        </motion.a>
                      );
                    })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form with Validation & Toast Success */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-xl transition-colors hover:border-[#2563EB]/60 dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-black/40 dark:hover:border-[#2563EB]/70 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="bg-brand-gradient absolute inset-x-0 top-0 h-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    role="status"
                    aria-live="polite"
                    className="mb-6 flex items-start justify-between gap-3 rounded-xl border border-[#2563EB]/35 bg-[#2563EB]/10 p-4 text-sm text-slate-900 dark:text-blue-100"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB] dark:text-blue-400"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold">
                          Message ready &amp; validated!
                        </p>
                        <p className="mt-0.5 text-xs opacity-90">
                          Thanks for reaching out to {personalInfo.name}. Your
                          message has been received.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-semibold underline hover:opacity-80"
                    >
                      Dismiss
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name Field */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-semibold text-slate-900 dark:text-slate-200"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Alex Taylor"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none dark:bg-[#0F172A]/85 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#2563EB] dark:focus:bg-[#0F172A] ${
                      errors.name
                        ? "border-rose-500"
                        : "border-slate-200 dark:border-slate-800"
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      className="mt-1.5 flex items-center gap-1 text-xs text-rose-500"
                    >
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-semibold text-slate-900 dark:text-slate-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none dark:bg-[#0F172A]/85 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#2563EB] dark:focus:bg-[#0F172A] ${
                      errors.email
                        ? "border-rose-500"
                        : "border-slate-200 dark:border-slate-800"
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      className="mt-1.5 flex items-center gap-1 text-xs text-rose-500"
                    >
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Message Field */}
              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-semibold text-slate-900 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your team, role, or project..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`w-full resize-y rounded-xl border bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none dark:bg-[#0F172A]/85 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#2563EB] dark:focus:bg-[#0F172A] ${
                    errors.message
                      ? "border-rose-500"
                      : "border-slate-200 dark:border-slate-800"
                  }`}
                />
                {errors.message && (
                  <p
                    id="message-error"
                    className="mt-1.5 flex items-center gap-1 text-xs text-rose-500"
                  >
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              <motion.button
                type="submit"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={springTransition}
                className="bg-brand-gradient mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#2563EB]/40 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#2563EB]/25 transition-shadow hover:shadow-lg hover:shadow-[#2563EB]/35 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send Message</span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
