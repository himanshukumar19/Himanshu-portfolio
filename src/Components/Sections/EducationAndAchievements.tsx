import React from "react";
import { motion } from "framer-motion";
import { ACHIEVEMENTS, EDUCATION } from "../../data/portfolio";
import {
  BadgeCheckIcon,
  CodeIcon,
  ExternalLinkIcon,
  GraduationCapIcon,
  TrophyIcon,
} from "../icons/Icons";

const achievementIcons = {
  trophy: TrophyIcon,
  code: CodeIcon,
  badge: BadgeCheckIcon,
} as const;

const EducationAndAchievements: React.FC = () => {
  return (
    <section
      className="border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
      aria-label="Education and Achievements"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Education */}
          <motion.div
            id="education"
            className="min-w-0"
            initial={{ opacity: 1, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.32, ease: "easeOut" }}
          >
            <p className="eyebrow">Education</p>
            <h2 className="section-heading mt-2">Academic Background</h2>

            <div className="surface-card mt-6 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                  <GraduationCapIcon size={19} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-bold leading-snug text-[var(--fg)]">
                    {EDUCATION.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--fg-muted)]">
                    {EDUCATION.degree}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="tech-chip">{EDUCATION.duration}</span>
                    <span className="tech-chip !border-[var(--accent)]/40 !bg-[var(--accent-soft)] !text-[var(--accent)]">
                      CGPA: {EDUCATION.cgpa}
                    </span>
                  </div>
                  <p className="mt-4 text-xs text-[var(--fg-subtle)]">
                    {EDUCATION.location}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            id="achievements"
            className="min-w-0"
            initial={{ opacity: 1, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.32, ease: "easeOut" }}
          >
            <p className="eyebrow">Achievements</p>
            <h2 className="section-heading mt-2">Highlights &amp; Recognition</h2>

            <ul className="mt-6 space-y-3">
              {ACHIEVEMENTS.map((item) => {
                const Icon = achievementIcons[item.icon] ?? TrophyIcon;
                return (
                <li
                  key={item.title}
                  className="surface-card flex items-start gap-3.5 rounded-xl p-4 sm:p-5"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--accent)]">
                    <Icon size={15} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <h3 className="text-sm font-bold text-[var(--fg)]">
                        {item.title}
                      </h3>
                      <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
                        {item.context}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)] sm:text-[13px]">
                      {item.detail}
                    </p>
                    {"links" in item && item.links && (
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {item.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
                          >
                            <span>{link.label}</span>
                            <ExternalLinkIcon size={11} />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EducationAndAchievements;
