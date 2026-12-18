import React from "react";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "../../data/portfolio";
import {
  CodeIcon,
  CpuIcon,
  DatabaseIcon,
  LayoutIcon,
  ServerIcon,
  TerminalIcon,
} from "../icons/Icons";

const categoryIcons: Record<string, React.FC<{ size?: number; className?: string }>> = {
  languages: CodeIcon,
  frontend: LayoutIcon,
  backend: ServerIcon,
  databases: DatabaseIcon,
  "ai-ml": CpuIcon,
  devops: TerminalIcon,
};

const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
      aria-labelledby="skills-heading"
    >
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Technical Skills</p>
          <h2 id="skills-heading" className="section-heading mt-2">
            Tools and technologies I build with
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
            Grouped by engineering layer — covering languages, frontend frameworks, backend services, data stores, applied AI/ML, and deployment tooling.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = categoryIcons[category.id] ?? CodeIcon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 1, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.3,
                  ease: "easeOut",
                }}
                className="surface-card surface-card-hover flex min-w-0 flex-col rounded-xl p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon size={17} />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--fg)]">
                      {category.title}
                    </h3>
                    <p className="text-xs text-[var(--fg-subtle)]">
                      {category.description}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                  {category.skills.map((skill) => (
                    <li key={skill} className="tech-chip !text-[var(--fg)]/85">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
