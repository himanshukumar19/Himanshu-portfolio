import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "../../utils/constants";
import { isEmailJSConfigured } from "../../utils/validateEnv";
import { trackContactFormSubmit, trackSocialClick } from "../../utils/analytics";
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  XIcon,
} from "../icons/Icons";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

const COOLDOWN_MS = 10_000;

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    website: "", // honeypot field for spam bots
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [cooldownMessage, setCooldownMessage] = useState<string | null>(null);
  const [lastSubmitTime, setLastSubmitTime] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (status !== "success") return;
    const timer = window.setTimeout(() => setStatus("idle"), 6000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!formData.name.trim()) {
      next.name = "Please enter your name.";
    } else if (formData.name.trim().length < 2) {
      next.name = "Name must be at least 2 characters.";
    }

    if (!formData.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      next.email = "Please enter a valid email address.";
    }

    if (!formData.message.trim()) {
      next.message = "Please enter a message.";
    } else if (formData.message.trim().length < 10) {
      next.message = "Message must be at least 10 characters.";
    }

    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (cooldownMessage) setCooldownMessage(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check: silently ignore automated submissions.
    if (formData.website.trim() !== "") {
      setStatus("success");
      setFormData({ name: "", email: "", message: "", website: "" });
      return;
    }

    const now = Date.now();
    if (now - lastSubmitTime < COOLDOWN_MS) {
      const remaining = Math.ceil((COOLDOWN_MS - (now - lastSubmitTime)) / 1000);
      setStatus("idle");
      setCooldownMessage(`Please wait ${remaining}s before sending another message.`);
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setStatus("idle");
    setCooldownMessage(null);
    setErrors({});
    setLastSubmitTime(now);

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS is not configured.");
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        },
        publicKey
      );

      trackContactFormSubmit(true);
      setStatus("success");
      setFormData({ name: "", email: "", message: "", website: "" });
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error("Contact form error:", error);
      }
      trackContactFormSubmit(false);
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (hasError?: boolean) =>
    `w-full rounded-lg border bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] transition-colors focus:outline-none ${
      hasError
        ? "border-red-500/70 focus:border-red-500"
        : "border-[var(--border)] focus:border-[var(--accent)]"
    }`;

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.1fr] lg:gap-14">
          {/* Left: Direct Channels */}
          <motion.div
            className="min-w-0"
            initial={{ opacity: 1, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.32, ease: "easeOut" }}
          >
            <p className="eyebrow">Contact</p>
            <h2 id="contact-heading" className="section-heading mt-2">
              Let's Build Something Together.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--fg-muted)]">
              I'm always interested in discussing software engineering, interesting technical problems, and opportunities to build meaningful products.
            </p>

            <div className="mt-8 space-y-3">
              <div className="surface-card flex items-center justify-between gap-3 rounded-xl px-4 py-3.5">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
                >
                  <MailIcon size={17} className="text-[var(--accent)]" />
                  <span className="truncate">{CONTACT_EMAIL}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer"
                >
                  {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackSocialClick("GitHub")}
                  className="surface-card surface-card-hover flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium text-[var(--fg)]"
                >
                  <GitHubIcon size={17} className="text-[var(--accent)]" />
                  <span>GitHub</span>
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackSocialClick("LinkedIn")}
                  className="surface-card surface-card-hover flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium text-[var(--fg)]"
                >
                  <LinkedInIcon size={17} className="text-[var(--accent)]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={SOCIAL_LINKS.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackSocialClick("X")}
                  className="surface-card surface-card-hover flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium text-[var(--fg)]"
                >
                  <XIcon size={15} className="text-[var(--accent)]" />
                  <span>X</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 1, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.32, ease: "easeOut" }}
            className="surface-card min-w-0 rounded-2xl p-5 sm:p-7"
          >
            {status === "success" ? (
              <div
                role="status"
                aria-live="polite"
                className="flex min-h-[340px] flex-col items-center justify-center text-center"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                  <CheckIcon size={22} />
                </span>
                <h3 className="mt-4 text-xl font-bold text-[var(--fg)]">
                  Message sent
                </h3>
                <p className="mt-2 max-w-sm text-sm text-[var(--fg-muted)]">
                  Thanks for reaching out. I'll reply as soon as I can — usually within a day.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="btn-secondary mt-6"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {!isEmailJSConfigured() && (
                  <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-700 dark:text-amber-300">
                    Email delivery is not configured in this environment. Please email{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                      {CONTACT_EMAIL}
                    </a>{" "}
                    directly.
                  </p>
                )}

                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold text-[var(--fg)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      disabled={isSubmitting}
                      className={inputClass(Boolean(errors.name))}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold text-[var(--fg)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      disabled={isSubmitting}
                      className={inputClass(Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-semibold text-[var(--fg)]"
                    >
                      Message
                    </label>
                    <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
                      {formData.message.length}/1000
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    maxLength={1000}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about the role, project, or problem you'd like to discuss."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    disabled={isSubmitting}
                    className={`${inputClass(Boolean(errors.message))} resize-y`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {cooldownMessage && (
                  <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-700 dark:text-amber-300">
                    {cooldownMessage}
                  </p>
                )}

                {status === "error" && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-600 dark:text-red-400"
                  >
                    Message could not be sent right now. Please try again or email{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                      {CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Sending message..." : "Send Message"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
