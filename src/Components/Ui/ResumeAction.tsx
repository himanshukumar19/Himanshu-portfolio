import React, { useEffect, useState } from "react";
import { CloseIcon, DownloadIcon, MailIcon } from "../icons/Icons";
import {
  CONTACT_EMAIL,
  RESUME_AVAILABLE,
  RESUME_FILENAME,
  RESUME_PATH,
} from "../../utils/constants";

interface ResumeActionProps {
  variant?: "primary" | "secondary" | "nav";
  label?: string;
  className?: string;
}

const ResumeAction: React.FC<ResumeActionProps> = ({
  variant = "secondary",
  label = "Resume",
  className = "",
}) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const baseClass =
    variant === "primary"
      ? "btn-primary"
      : variant === "nav"
      ? "inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--fg)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
      : "btn-secondary";

  if (RESUME_AVAILABLE) {
    return (
      <a
        href={RESUME_PATH}
        download={RESUME_FILENAME}
        className={`${baseClass} ${className}`}
      >
        <DownloadIcon size={variant === "nav" ? 13 : 15} />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`${baseClass} ${className}`}
      >
        <DownloadIcon size={variant === "nav" ? 13 : 15} />
        <span>{label}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-dialog-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="surface-card w-full max-w-md rounded-xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow mb-1">Resume PDF</p>
                <h3
                  id="resume-dialog-title"
                  className="text-lg font-semibold text-[var(--fg)]"
                >
                  Latest resume not uploaded yet
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close dialog"
                className="rounded-md p-1.5 text-[var(--fg-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--fg)] transition-colors"
              >
                <CloseIcon size={18} />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
              The previous outdated PDF was removed intentionally instead of serving a placeholder document. Email me for the latest copy right away.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Resume%20Request%20-%20Himanshu%20Kumar`}
                className="btn-primary"
              >
                <MailIcon size={15} />
                <span>Request via Email</span>
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn-secondary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ResumeAction;
