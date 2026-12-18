import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ADDITIONAL_PROJECTS, PROJECTS } from "../../data/portfolio";
import {
  ArrowRightIcon,
  ExternalLinkIcon,
  GitHubIcon,
  PlayIcon,
} from "../icons/Icons";

const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
      aria-labelledby="projects-heading"
    >
      <div className="container-page">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Selected Work</p>
            <h2 id="projects-heading" className="section-heading mt-2">
              Featured Projects &amp; Case Studies
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--fg-muted)]">
            Production-style applications and open-source contributions. Open any case study for architecture diagrams and technical decisions.
          </p>
        </div>

        {/* Primary 3 Case Studies */}
        <div className="mt-10 space-y-6">
          {PROJECTS.map((project, index) => {
            const reverseDesktop = index % 2 === 1;
            const visibleTech = project.technologies.slice(0, 6);
            const remainingTech = project.technologies.length - visibleTech.length;

            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 1, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="surface-card surface-card-hover min-w-0 overflow-hidden rounded-2xl"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] ${
                    reverseDesktop ? "lg:grid-cols-[1fr_1.08fr]" : ""
                  }`}
                >
                  {/* Screenshot frame */}
                  <div
                    className={`flex min-w-0 items-center border-b border-[var(--border)] bg-[var(--surface-subtle)] p-4 sm:p-5 lg:border-b-0 ${
                      reverseDesktop
                        ? "lg:order-2 lg:border-l"
                        : "lg:border-r"
                    }`}
                  >
                    <Link
                      to={`/projects/${project.slug}`}
                      className="group block w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)] shadow-sm"
                      aria-label={`View ${project.shortTitle} case study`}
                    >
                      {/* Minimal browser top chrome */}
                      <div className="flex items-center gap-1.5 border-b border-[var(--border)] bg-[var(--surface)] px-3 py-2">
                        <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
                        <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
                        <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
                        <span className="ml-2 truncate font-mono text-[10px] text-[var(--fg-subtle)]">
                          {(project.links.live ?? project.links.github).replace(/^https?:\/\//, "").replace(/\/$/, "")}
                        </span>
                      </div>
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={project.screenshot}
                          alt={project.screenshotAlt}
                          loading={index === 0 ? "eager" : "lazy"}
                          width={1280}
                          height={800}
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                    </Link>
                  </div>

                  {/* Content column */}
                  <div className="flex min-w-0 flex-col justify-center p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--accent)]">
                        {project.category}
                      </span>
                      <span className="text-xs text-[var(--fg-subtle)]">
                        {project.role}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-[var(--fg)] sm:text-xl">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="hover:text-[var(--accent)] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--fg-muted)] line-clamp-2">
                      {project.summary}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-[12.5px] leading-snug text-[var(--fg-muted)]">
                      {project.highlights.slice(0, 2).map((highlight) => (
                        <li key={highlight} className="flex gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Stack */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {visibleTech.map((tech) => (
                        <span key={tech} className="tech-chip">
                          {tech}
                        </span>
                      ))}
                      {remainingTech > 0 && (
                        <span className="tech-chip">+{remainingTech} more</span>
                      )}
                    </div>

                    {/* Links */}
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="btn-primary !px-3.5 !py-2 !text-xs"
                      >
                        <span>Case Study</span>
                        <ArrowRightIcon size={13} />
                      </Link>

                      {project.links.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary !px-3 !py-2 !text-xs"
                        >
                          <ExternalLinkIcon size={13} />
                          <span>Live Demo</span>
                        </a>
                      )}

                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary !px-3 !py-2 !text-xs"
                      >
                        <GitHubIcon size={13} />
                        <span>GitHub</span>
                      </a>

                      {project.links.video && (
                        <a
                          href={project.links.video}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-1.5 py-2 text-xs font-semibold text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
                        >
                          <PlayIcon size={14} />
                          <span>Video</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Additional Verified Project */}
        {ADDITIONAL_PROJECTS.length > 0 && (
          <div className="mt-10">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-subtle)]">
              Additional Engineering Work
            </p>
            <div className="mt-3 grid grid-cols-1 gap-4">
              {ADDITIONAL_PROJECTS.map((item) => (
                <article
                  key={item.id}
                  className="surface-card surface-card-hover flex flex-col justify-between gap-4 rounded-xl p-5 sm:flex-row sm:items-center sm:p-6"
                >
                  <div className="min-w-0 max-w-2xl">
                    <h3 className="text-base font-bold text-[var(--fg)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                      {item.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <span key={tech} className="tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                    <a
                      href={item.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary !px-3.5 !py-2 !text-xs"
                    >
                      <ExternalLinkIcon size={13} />
                      <span>Live Demo</span>
                    </a>
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary !px-3.5 !py-2 !text-xs"
                    >
                      <GitHubIcon size={13} />
                      <span>GitHub</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
