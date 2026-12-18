import React from "react";
import { motion } from "framer-motion";
import { PROFILE, TECHNICAL_JOURNEY } from "../../data/portfolio";

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
      aria-labelledby="about-heading"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          {/* Left: Bio */}
          <motion.div
            className="min-w-0"
            initial={{ opacity: 1, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <p className="eyebrow">About</p>
            <h2 id="about-heading" className="section-heading mt-2">
              Engineering complete products from API to interface.
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[var(--fg-muted)]">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Right: Technical Journey (Project-Grounded) */}
          <motion.div
            className="min-w-0"
            initial={{ opacity: 1, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <p className="eyebrow">Technical Journey</p>
            <h3 className="mt-2 text-lg font-bold tracking-tight text-[var(--fg)]">
              What I have built across engineering domains
            </h3>

            <ol className="mt-6 space-y-5 border-l border-[var(--border)] pl-5">
              {TECHNICAL_JOURNEY.map((item) => (
                <li key={item.title} className="relative">
                  <span
                    className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)]"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--accent)]">
                    {item.phase}
                  </p>
                  <h4 className="mt-1 text-[15px] font-semibold text-[var(--fg)]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {item.description}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tech-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
