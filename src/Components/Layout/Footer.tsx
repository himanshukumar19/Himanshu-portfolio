import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { NAV_ITEMS, PROFILE } from "../../data/portfolio";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "../../utils/constants";
import { GitHubIcon, LinkedInIcon, MailIcon, XIcon } from "../icons/Icons";
import { trackSocialClick } from "../../utils/analytics";

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    if (location.pathname === "/") {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `/#${id}`);
      }
      return;
    }
    navigate(`/#${id}`);
  };

  return (
    <footer className="mt-20 border-t border-[var(--border)] bg-[var(--surface)]/60">
      <div className="container-page py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.5fr_1fr_auto]">
          {/* Identity */}
          <div className="max-w-sm">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-sm font-bold text-[var(--fg)]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded bg-[var(--accent)] font-mono text-[10px] font-semibold text-[var(--accent-fg)]">
                HK
              </span>
              <span>{PROFILE.name}</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
              Full-Stack Developer building scalable web applications, backend workflows, and practical AI/ML systems.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-subtle)]">
              Sections
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleSectionClick(e, item.id)}
                    className="text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-subtle)]">
              Connect
            </p>
            <div className="mt-3 flex items-center gap-2">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSocialClick("GitHub")}
                aria-label="GitHub profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)] transition-colors"
              >
                <GitHubIcon size={16} />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSocialClick("LinkedIn")}
                aria-label="LinkedIn profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)] transition-colors"
              >
                <LinkedInIcon size={16} />
              </a>
              <a
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSocialClick("X")}
                aria-label="X profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)] transition-colors"
              >
                <XIcon size={14} />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label="Send email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)] transition-colors"
              >
                <MailIcon size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--fg-subtle)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
          <p className="font-mono">Hubballi, India · B.Tech CSE, IIIT Dharwad</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
