import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PROFILE, PROJECTS } from "../../data/portfolio";
import {
  CLOCK_UPDATE_INTERVAL,
  CONTACT_EMAIL,
  LOCATION,
  SOCIAL_LINKS,
} from "../../utils/constants";
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  XIcon,
} from "../icons/Icons";
import ResumeAction from "../Ui/ResumeAction";
import { trackSocialClick } from "../../utils/analytics";

const LiveISTClock: React.FC = () => {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const id = window.setInterval(update, CLOCK_UPDATE_INTERVAL);
    return () => window.clearInterval(id);
  }, []);

  return <span className="font-mono tabular-nums">{time} IST</span>;
};

const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border)] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
      aria-label="Introduction"
    >
      {/* Subtle architectural grid fading toward edges */}
      <div
        className="subtle-grid-bg pointer-events-none absolute inset-0 opacity-45 dark:opacity-30"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.35fr_0.9fr] lg:gap-12">
          {/* Left: Core positioning & CTAs */}
          <motion.div
            className="min-w-0"
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--fg-muted)]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
              </span>
              <span>{PROFILE.status}</span>
            </div>

            <p className="mt-6 font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              {PROFILE.roleLine}
            </p>

            <h1 className="mt-3 text-[1.95rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[var(--fg)] sm:text-[2.75rem] lg:text-[3.1rem]">
              Hi, I'm {PROFILE.name}.
            </h1>

            <p className="mt-4 max-w-2xl text-lg font-medium leading-[1.45] text-[var(--fg)]/90 sm:text-xl">
              {PROFILE.heroHeadline}
            </p>

            <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-[var(--fg-muted)]">
              {PROFILE.heroDescription}
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">
                <span>View Projects</span>
                <ArrowRightIcon size={15} />
              </a>
              <ResumeAction variant="secondary" label="Download Resume" />
              <a href="#contact" className="btn-secondary">
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social & Email Row */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-[var(--border)] pt-5 text-sm text-[var(--fg-muted)]">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSocialClick("GitHub")}
                className="inline-flex items-center gap-2 hover:text-[var(--fg)] transition-colors"
              >
                <GitHubIcon size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSocialClick("LinkedIn")}
                className="inline-flex items-center gap-2 hover:text-[var(--fg)] transition-colors"
              >
                <LinkedInIcon size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSocialClick("X")}
                className="inline-flex items-center gap-2 hover:text-[var(--fg)] transition-colors"
              >
                <XIcon size={14} />
                <span>X</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 hover:text-[var(--fg)] transition-colors cursor-pointer"
                aria-label="Copy email address"
              >
                {copied ? (
                  <CheckIcon size={15} className="text-[var(--accent)]" />
                ) : (
                  <MailIcon size={16} />
                )}
                <span className="break-all">{CONTACT_EMAIL}</span>
                {copied ? (
                  <span className="font-mono text-[11px] text-[var(--accent)]">
                    Copied
                  </span>
                ) : (
                  <CopyIcon size={13} className="opacity-60" />
                )}
              </button>
            </div>
          </motion.div>

          {/* Right: Structured Engineer Profile Card */}
          <motion.aside
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="surface-card min-w-0 rounded-2xl p-5 sm:p-6"
            aria-label="Profile overview"
          >
            <div className="flex items-center gap-4">
              <picture>
                <source srcSet={PROFILE.avatar} type="image/webp" />
                <img
                  src={PROFILE.avatarFallback}
                  alt={PROFILE.name}
                  width={68}
                  height={68}
                  loading="eager"
                  className="h-[68px] w-[68px] rounded-xl border border-[var(--border)] object-cover"
                />
              </picture>
              <div className="min-w-0">
                <p className="truncate text-base font-bold text-[var(--fg)]">
                  {PROFILE.name}
                </p>
                <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                  B.Tech CSE · IIIT Dharwad
                </p>
                <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--fg-subtle)]">
                  <MapPinIcon size={13} />
                  <span>{LOCATION}</span>
                  <span aria-hidden="true">·</span>
                  <LiveISTClock />
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 border-y border-[var(--border)] py-4 xs:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-subtle)]">
                  Core Focus
                </p>
                <p className="mt-1 text-xs font-semibold text-[var(--fg)]">
                  Backend, APIs &amp; Full-Stack
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-subtle)]">
                  Applied Focus
                </p>
                <p className="mt-1 text-xs font-semibold text-[var(--fg)]">
                  Real-Time &amp; AI/ML / RAG
                </p>
              </div>
            </div>

            <div className="mt-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-subtle)]">
                Featured Case Studies
              </p>
              <ul className="mt-2.5 divide-y divide-[var(--border)]">
                {PROJECTS.map((project) => (
                  <li key={project.slug}>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="group flex items-center justify-between gap-3 py-2.5 text-sm transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                          {project.shortTitle}
                        </p>
                        <p className="truncate font-mono text-[11px] text-[var(--fg-subtle)]">
                          {project.category}
                        </p>
                      </div>
                      <ArrowRightIcon
                        size={14}
                        className="text-[var(--fg-subtle)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

export default Hero;
