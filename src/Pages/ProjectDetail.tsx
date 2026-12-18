import React from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { PROJECTS } from "../data/portfolio";
import { SITE_URL } from "../utils/constants";
import SEO from "../Components/Ui/SEO";
import ArchitectureDiagram from "../Components/Ui/ArchitectureDiagram";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ExternalLinkIcon,
  GitHubIcon,
  PlayIcon,
} from "../Components/icons/Icons";

const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;

  if (!project) {
    return (
      <section className="container-page py-24 text-center">
        <SEO
          title="Case Study Not Found — Himanshu Kumar"
          description="The requested project case study could not be found."
        />
        <p className="eyebrow">404</p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--fg)]">
          Case study not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-[var(--fg-muted)]">
          This project route doesn't exist. Browse the featured engineering case studies on the homepage.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/#projects" className="btn-primary">
            <ArrowLeftIcon size={15} />
            <span>Back to Projects</span>
          </Link>
        </div>
      </section>
    );
  }

  const prevProject =
    projectIndex > 0 ? PROJECTS[projectIndex - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject =
    projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : PROJECTS[0];

  return (
    <article className="pb-12 pt-10 sm:pt-14">
      <SEO
        title={`${project.shortTitle} Case Study — Himanshu Kumar`}
        description={project.summary}
        image={project.screenshot}
        url={`${SITE_URL}/projects/${project.slug}`}
        type="article"
      />

      <div className="container-page">
        {/* Back Link */}
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
        >
          <ArrowLeftIcon size={15} />
          <span>Back to all projects</span>
        </Link>

        {/* Header */}
        <motion.header
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="mt-6 border-b border-[var(--border)] pb-8"
        >
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            <span>{project.category}</span>
            <span className="text-[var(--border-strong)]" aria-hidden="true">
              /
            </span>
            <span className="text-[var(--fg-subtle)]">{project.role}</span>
          </div>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl">
            {project.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <ExternalLinkIcon size={15} />
                <span>Live Demo</span>
              </a>
            )}
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <GitHubIcon size={15} />
              <span>View Source</span>
            </a>
            {project.links.video && (
              <a
                href={project.links.video}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <PlayIcon size={15} />
                <span>Video Demo</span>
              </a>
            )}
          </div>
        </motion.header>

        {/* Hero Screenshot */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3 sm:p-4">
          <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
            <div className="flex items-center gap-1.5 border-b border-[var(--border)] bg-[var(--surface)] px-3.5 py-2">
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
              <span className="ml-2 truncate font-mono text-[11px] text-[var(--fg-subtle)]">
                {project.links.live ?? project.links.github}
              </span>
            </div>
            <div className="aspect-[16/10] w-full">
              <img
                src={project.screenshot}
                alt={project.screenshotAlt}
                width={1280}
                height={800}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Overview, Problem & Goals */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-bold tracking-tight text-[var(--fg)]">
                Project Overview
              </h2>
              <p className="mt-3 text-[15px] leading-[1.75] text-[var(--fg-muted)]">
                {project.caseStudy.overview}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold tracking-tight text-[var(--fg)]">
                Problem Statement
              </h2>
              <p className="mt-3 text-[15px] leading-[1.75] text-[var(--fg-muted)]">
                {project.caseStudy.problemStatement}
              </p>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="surface-card rounded-xl p-5">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Goals &amp; Requirements
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                {project.caseStudy.goals.map((goal) => (
                  <li key={goal} className="flex gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card rounded-xl p-5">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Technology Stack
              </h2>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Architecture Overview + Diagram */}
        <section className="mt-14">
          <p className="eyebrow">Architecture</p>
          <h2 className="section-heading mt-1.5">How the system fits together</h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-[1.75] text-[var(--fg-muted)]">
            {project.caseStudy.architectureSummary}
          </p>

          <div className="mt-6">
            <ArchitectureDiagram slug={project.slug} />
          </div>

          {project.caseStudy.keyEndpointsOrEvents && (
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.caseStudy.keyEndpointsOrEvents.map((entry) => (
                <div
                  key={entry.value}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                      {entry.label}
                    </span>
                    <code className="font-mono text-xs font-medium text-[var(--fg)]">
                      {entry.value}
                    </code>
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--fg-muted)]">
                    {entry.note}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Key Features */}
        <section className="mt-14">
          <p className="eyebrow">Capabilities</p>
          <h2 className="section-heading mt-1.5">Key Features</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {project.caseStudy.features.map((group) => (
              <div key={group.group} className="surface-card rounded-xl p-5">
                <h3 className="text-sm font-bold text-[var(--fg)]">
                  {group.group}
                </h3>
                <ul className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-[var(--fg-muted)]">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Decisions */}
        <section className="mt-14">
          <p className="eyebrow">Engineering Decisions</p>
          <h2 className="section-heading mt-1.5">Why it was built this way</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {project.caseStudy.technicalDecisions.map((decision) => (
              <div key={decision.title} className="surface-card rounded-xl p-5">
                <h3 className="text-sm font-bold text-[var(--fg)]">
                  {decision.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {decision.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Challenges & Solutions */}
        <section className="mt-14">
          <p className="eyebrow">Trade-offs &amp; Problem Solving</p>
          <h2 className="section-heading mt-1.5">Challenges &amp; Solutions</h2>
          <div className="mt-6 space-y-4">
            {project.caseStudy.challenges.map((item) => (
              <div
                key={item.challenge}
                className="surface-card grid grid-cols-1 gap-4 rounded-xl p-5 md:grid-cols-2 md:gap-8"
              >
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--fg-subtle)]">
                    Challenge
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-[var(--fg)]">
                    {item.challenge}
                  </p>
                </div>
                <div className="border-t border-[var(--border)] pt-3 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    Solution
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {item.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Prev / Next Project Navigation */}
        <nav
          aria-label="Other case studies"
          className="mt-16 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
        >
          <Link
            to={`/projects/${prevProject.slug}`}
            className="surface-card surface-card-hover flex items-center gap-3 rounded-xl p-4"
          >
            <ArrowLeftIcon size={16} className="text-[var(--accent)]" />
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-subtle)]">
                Previous
              </p>
              <p className="truncate text-sm font-bold text-[var(--fg)]">
                {prevProject.shortTitle}
              </p>
            </div>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="surface-card surface-card-hover flex items-center justify-end gap-3 rounded-xl p-4 text-right"
          >
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-subtle)]">
                Next
              </p>
              <p className="truncate text-sm font-bold text-[var(--fg)]">
                {nextProject.shortTitle}
              </p>
            </div>
            <ArrowRightIcon size={16} className="text-[var(--accent)]" />
          </Link>
        </nav>
      </div>
    </article>
  );
};

export default ProjectDetail;
