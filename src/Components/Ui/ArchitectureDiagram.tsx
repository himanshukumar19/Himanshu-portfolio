import React from "react";
import type { ProjectCaseStudy } from "../../Types";

interface NodeProps {
  title: string;
  subtitle: string;
  highlight?: boolean;
}

const DiagramNode: React.FC<NodeProps> = ({ title, subtitle, highlight }) => (
  <div
    className={`rounded-lg border px-3.5 py-2.5 text-left ${
      highlight
        ? "border-[var(--accent)] bg-[var(--accent-soft)]"
        : "border-[var(--border)] bg-[var(--surface-subtle)]"
    }`}
  >
    <p
      className={`text-xs font-semibold leading-snug ${
        highlight ? "text-[var(--accent)]" : "text-[var(--fg)]"
      }`}
    >
      {title}
    </p>
    <p className="mt-0.5 font-mono text-[11px] leading-snug text-[var(--fg-subtle)]">
      {subtitle}
    </p>
  </div>
);

const FlowArrow: React.FC<{ label?: string }> = ({ label }) => (
  <div className="flex flex-col items-center justify-center gap-0.5 py-1 md:py-0">
    {label && (
      <span className="font-mono text-[10px] text-[var(--fg-subtle)]">
        {label}
      </span>
    )}
    <span
      className="font-mono text-xs text-[var(--accent)] md:hidden"
      aria-hidden="true"
    >
      ↓
    </span>
    <span
      className="hidden font-mono text-xs text-[var(--accent)] md:inline"
      aria-hidden="true"
    >
      →
    </span>
  </div>
);

interface ArchitectureDiagramProps {
  slug: ProjectCaseStudy["slug"];
}

const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ slug }) => {
  if (slug === "glowguide") {
    return (
      <div className="surface-card rounded-xl p-5 sm:p-6">
        <p className="eyebrow mb-4">System Architecture Flow</p>

        {/* Primary Web + Auth + Analysis Pipeline */}
        <div className="grid grid-cols-1 items-center gap-2 md:grid-cols-[1fr_auto_1.1fr_auto_1fr]">
          <DiagramNode
            title="Next.js 14 Client"
            subtitle="Quiz · Capture · Shop · Admin"
          />
          <FlowArrow label="HTTPS / Cookie" />
          <DiagramNode
            title="Next.js API Layer"
            subtitle="/api/auth · /skin-analysis · Cron"
            highlight
          />
          <FlowArrow label="REST" />
          <DiagramNode
            title="FastAPI ML Service"
            subtitle="Docker · ONNX Runtime · OpenCV"
          />
        </div>

        {/* Supporting Services Layer */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-dashed border-[var(--border)] pt-4 sm:grid-cols-2 lg:grid-cols-4">
          <DiagramNode
            title="Firebase Auth + Firestore"
            subtitle="Session cookies · profiles · history"
          />
          <DiagramNode
            title="Cloudinary CDN"
            subtitle="Captured photo & asset storage"
          />
          <DiagramNode
            title="LangChain + Qdrant RAG"
            subtitle="Vector search · Tavily fallback"
          />
          <DiagramNode
            title="Razorpay (Test Mode)"
            subtitle="Checkout & plan verification"
          />
        </div>
      </div>
    );
  }

  if (slug === "raahigo") {
    return (
      <div className="surface-card rounded-xl p-5 sm:p-6">
        <p className="eyebrow mb-4">Real-Time Dispatch & Ride Architecture</p>

        <div className="grid grid-cols-1 items-center gap-2 md:grid-cols-[1fr_auto_1.15fr_auto_1fr]">
          <div className="space-y-2">
            <DiagramNode title="Rider App (React)" subtitle="Booking · OTP · Live map" />
            <DiagramNode title="Captain App (React)" subtitle="GPS stream · Accept · Finish" />
          </div>

          <FlowArrow label="REST + WSS" />

          <DiagramNode
            title="Express 5 + Socket.IO"
            subtitle="JWT auth · 30 s cascade · OTP gate"
            highlight
          />

          <FlowArrow label="Queries" />

          <div className="space-y-2">
            <DiagramNode
              title="MongoDB + 2dsphere"
              subtitle="$nearSphere (5 km) · TTL blacklist"
            />
            <DiagramNode
              title="Nominatim & OSRM"
              subtitle="Proxied geocode · routes · fares"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-dashed border-[var(--border)] pt-4 font-mono text-[11px] text-[var(--fg-muted)]">
          <span className="tech-chip">pending</span>
          <span aria-hidden="true">→</span>
          <span className="tech-chip">accepted (30s timeout)</span>
          <span aria-hidden="true">→</span>
          <span className="tech-chip">ongoing (6-digit OTP)</span>
          <span aria-hidden="true">→</span>
          <span className="tech-chip">completed (≤500 m gate)</span>
        </div>
      </div>
    );
  }

  if (slug === "droply") {
    return (
      <div className="surface-card rounded-xl p-5 sm:p-6">
        <p className="eyebrow mb-4">Cloud File Storage &amp; Auth Architecture</p>

        <div className="grid grid-cols-1 items-center gap-2 md:grid-cols-[1fr_auto_1.15fr_auto_1fr]">
          <DiagramNode
            title="Next.js 15 + HeroUI"
            subtitle="Dashboard · Tabs · Modals · Forms"
          />
          <FlowArrow label="Clerk Auth" />
          <DiagramNode
            title="App Router API Routes"
            subtitle="/api/files · /folders · Ownership checks"
            highlight
          />
          <FlowArrow label="SDK / SQL" />
          <div className="space-y-2">
            <DiagramNode
              title="Neon PostgreSQL"
              subtitle="Drizzle ORM · Self-ref files table"
            />
            <DiagramNode
              title="ImageKit CDN"
              subtitle="UUID uploads · Thumbnails · Delete sync"
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-dashed border-[var(--border)] pt-4 sm:grid-cols-3">
          <DiagramNode
            title="Clerk Middleware"
            subtitle="Guards /dashboard & all /api/* routes"
          />
          <DiagramNode
            title="Nested Folder Tree"
            subtitle="parentId → files.id · Breadcrumbs"
          />
          <DiagramNode
            title="Trash & Sync Cleanup"
            subtitle="Soft trash · Promise.allSettled purge"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="surface-card rounded-xl p-5 sm:p-6">
      <p className="eyebrow mb-4">Component Library & Shop Architecture</p>

      <div className="grid grid-cols-1 items-center gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <DiagramNode
          title="Radix UI + Tailwind v4"
          subtitle="Accessible primitives · 8 px tokens"
        />
        <FlowArrow label="wrap" />
        <DiagramNode
          title="Pixel UI Components"
          subtitle="Rating · Tooltip · UndoChip · AIBubble"
          highlight
        />
        <FlowArrow label="register" />
        <DiagramNode
          title="Docs & Pixel Shop"
          subtitle="Live previews · Redux filter slice"
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-dashed border-[var(--border)] pt-4 sm:grid-cols-3">
        <DiagramNode title="Registry Metadata" subtitle="registry/components.json" />
        <DiagramNode title="Redux Filtering" subtitle="Search · categories · price · 5 sorts" />
        <DiagramNode title="6 Docs Fixes" subtitle="Drawer · Dialog · Toast · Sonner · Cmd · Nav" />
      </div>
    </div>
  );
};

export default ArchitectureDiagram;
