import React from "react";
import { Link, useNavigate } from "react-router-dom";
import SEO from "../Components/Ui/SEO";
import { ArrowLeftIcon } from "../Components/icons/Icons";

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="container-page flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
      <SEO
        title="404 — Page Not Found | Himanshu Kumar"
        description="The page you're looking for doesn't exist."
      />
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
        Error 404
      </p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[var(--fg)] sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--fg-muted)]">
        The page you requested doesn't exist or has been moved. Return home to explore my projects and engineering background.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">
          <ArrowLeftIcon size={15} />
          <span>Back Home</span>
        </Link>
        <button type="button" onClick={() => navigate(-1)} className="btn-secondary">
          Go Back
        </button>
      </div>
    </section>
  );
};

export default NotFound;
