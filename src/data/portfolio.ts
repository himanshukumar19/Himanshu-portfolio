import type {
  AdditionalProject,
  JourneyItem,
  ProjectCaseStudy,
  SkillCategory,
} from "../Types";
import { CODING_PROFILES } from "../utils/constants";

export const PROFILE = {
  name: "Himanshu Kumar",
  shortName: "Himanshu",
  roleLine: "Full-Stack Developer | Backend Engineering | AI/ML Applications",
  heroHeadline: "Full-Stack Developer building scalable web applications and intelligent backend systems.",
  heroDescription:
    "I enjoy turning complex ideas into practical products, from responsive user interfaces and robust backend architectures to AI-powered applications and real-time systems.",
  status: "Open to SWE internships & full-stack roles",
  avatar: "/PfLogo.webp",
  avatarFallback: "/PfLogo.png",
  aboutParagraphs: [
    "I'm a Computer Science undergraduate at IIIT Dharwad with a strong interest in full-stack development, backend engineering, and applied AI/ML.",
    "I enjoy building end-to-end applications and solving engineering problems involving APIs, databases, authentication, asynchronous workflows, real-time communication, and intelligent systems.",
    "Through my projects, I have worked with modern JavaScript frameworks, backend technologies, databases, cloud services, and AI/ML integrations.",
    "I'm continuously learning, experimenting with new technologies, and looking for opportunities to contribute to meaningful software products.",
  ],
} as const;

export const TECHNICAL_JOURNEY: JourneyItem[] = [
  {
    phase: "Frontend Systems",
    title: "Reusable UI Components & State Architecture",
    description:
      "Built accessible pixel-art feedback components, interactive docs, and a multi-filter Redux shopping experience as part of the collaborative Pixel UI library.",
    tags: ["Next.js", "TypeScript", "Radix UI", "Redux"],
  },
  {
    phase: "Real-Time Backend",
    title: "Geospatial Matching & WebSocket Lifecycle",
    description:
      "Engineered RaahiGo's two-role MERN backend with MongoDB 2dsphere $nearSphere driver allocation, 30-second cascading failover, OTP ride gating, and Socket.IO reconnection.",
    tags: ["Node.js", "Express", "MongoDB", "Socket.IO"],
  },
  {
    phase: "Applied AI/ML",
    title: "Multi-Service Inference & Grounded RAG",
    description:
      "Architected GlowGuide across Next.js, Firebase, a containerized FastAPI ONNX Runtime inference service, and a Qdrant + LangChain skincare assistant with web search fallback.",
    tags: ["FastAPI", "ONNX Runtime", "LangChain", "Qdrant"],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "glowguide",
    title: "GlowGuide — AI-Powered Skincare & E-Commerce Platform",
    shortTitle: "GlowGuide",
    category: "Full-Stack · AI/ML · RAG",
    role: "Creator & Full-Stack / ML Engineer",
    tagline: "Multi-service AI skin diagnostics, RAG assistant & curated marketplace",
    summary:
      "An AI-powered skincare platform combining personalized skin analysis, intelligent recommendations, a RAG-based skincare assistant, and an integrated product marketplace.",
    screenshot: "/projects/glowguide.webp",
    screenshotAlt:
      "GlowGuide live homepage featuring skincare education, facial analysis entry point, and clean navigation",
    accentLabel: "Featured Case Study",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Firebase Auth",
      "Firestore",
      "FastAPI",
      "Python",
      "ONNX Runtime",
      "Cloudinary",
      "Razorpay",
      "LangChain",
      "Qdrant",
      "Docker",
    ],
    highlights: [
      "Full-stack platform combining six-image live photo capture and a 7-question lifestyle quiz with personalized skin insights and morning/night routine tracking.",
      "RAG-based skincare chatbot using LangChain and Qdrant for source-grounded answers, with live web search fallback via Tavily.",
      "Standalone FastAPI ML service running converted ONNX Runtime models, with image validation, Firestore persistence, and quiz-based fallback when ML is unavailable.",
      "Complete marketplace (19 products) with multi-faceted filtering, cart, wishlist, admin dashboard, and Razorpay checkout integration (test mode).",
    ],
    links: {
      live: "https://glowguide-web.vercel.app/",
      github: "https://github.com/himanshukumar19/GlowGuide",
      video: "https://www.youtube.com/watch?v=hBuuVrcXdOA",
    },
    caseStudy: {
      overview:
        "GlowGuide separates user-facing web workflows from compute-heavy machine learning inference. A Next.js 14 App Router application manages public education pages, authenticated customer dashboards, admin tooling, and e-commerce flows, while a containerized Python FastAPI service handles computer-vision inference via ONNX Runtime.",
      problemStatement:
        "Generic skincare storefronts sell products without context, forcing shoppers to guess ingredients that fit their skin type. Running heavy ML models directly inside serverless web routes also causes timeouts and bloats deployments.",
      goals: [
        "Deliver structured skin insights from combined photo capture and lifestyle questionnaire data.",
        "Decouple ML inference into an independently deployable Dockerized FastAPI service.",
        "Ground chatbot responses in curated skincare knowledge before falling back to live web search.",
        "Keep core customer flows resilient when the ML service is waking up or unavailable.",
      ],
      features: [
        {
          group: "AI Skin Analysis & Education",
          items: [
            "Two-step analysis flow combining a 7-question lifestyle quiz with multi-angle live photo capture.",
            "Skin Health Score (0–100), concern breakdown, analysis history (3 free / 12-month paid tier), and morning/night routine tracking.",
            "Public education surfaces: searchable Firestore-backed ingredient index, terminology glossary, and five skin-type guides.",
            "Daily Vercel Cron reconciliation job (/api/analysis/reconcile) protected with CRON_SECRET.",
          ],
        },
        {
          group: "RAG Skincare Assistant",
          items: [
            "LangChain + Qdrant vector retrieval for source-grounded skincare and product recommendations.",
            "Tavily web search integration as a live fallback when curated knowledge lacks context.",
            "Per-tier usage handling (10 queries/day on free tier, unlimited on paid tier).",
          ],
        },
        {
          group: "Marketplace & Admin Platform",
          items: [
            "19-product catalog with category, price, brand, skin-type, rating, discount, and stock filters plus sorting.",
            "Zustand-persisted cart and wishlist with promo codes, GST calculation, and Razorpay checkout (test mode).",
            "Dedicated admin route group for managing products, orders, ingredients, and educational content.",
          ],
        },
      ],
      architectureSummary:
        "Clients authenticate via Firebase Auth (Email/Google), exchanging an ID token at POST /api/auth/session for an HTTP-only session cookie checked by Next.js middleware. Images upload to Cloudinary, skin analysis requests dispatch to the FastAPI ONNX Runtime service on Render, results persist in Firestore, and the chatbot retrieves context from Qdrant via LangChain with Tavily fallback.",
      technicalDecisions: [
        {
          title: "Standalone FastAPI + ONNX Runtime Service",
          detail:
            "Converting Vision Transformer models to ONNX Runtime (quantized from FP32 to INT8 via optimum[onnxruntime] and onnxconverter-common) reduces runtime overhead and isolates Python/OpenCV dependencies inside a Docker container on Render.",
        },
        {
          title: "Firebase Auth + HTTP-Only Session Cookies",
          detail:
            "Combining client-side Firebase Auth with server-minted HTTP-only cookies lets Next.js middleware protect dashboard and admin routes before rendering sensitive views.",
        },
        {
          title: "Hybrid State Split (Zustand + TanStack Query)",
          detail:
            "Cart, wishlist, and transient UI/analysis state stay snappy in Zustand, while Firestore-backed catalog and account requests use TanStack Query for caching and invalidation.",
        },
        {
          title: "Graceful Fallback & Recovery Cron",
          detail:
            "A quiz-based fallback keeps the experience usable when the ML service is unreachable, and a scheduled /api/analysis/reconcile cron job recovers stuck analysis jobs.",
        },
      ],
      challenges: [
        {
          challenge: "Cold starts and dependency size for vision models on hosted platforms.",
          solution:
            "Separated inference into a dedicated FastAPI service using ONNX Runtime and opencv-python-headless, added a /api/wake endpoint, and kept a quiz fallback path.",
        },
        {
          challenge: "Preventing hallucinated ingredient advice in the skincare assistant.",
          solution:
            "Built a retrieval-first flow with Qdrant vector storage and LangChain, reserving Tavily live web search for gaps outside curated documents.",
        },
        {
          challenge: "Protecting admin and customer routes consistently in App Router.",
          solution:
            "Grouped routes into (marketing), (dashboard), and (admin) segments guarded by HTTP-only session cookie verification and Firebase Admin role checks.",
        },
      ],
      keyEndpointsOrEvents: [
        { label: "POST", value: "/api/auth/session", note: "Mints HTTP-only session cookie from Firebase ID token" },
        { label: "POST", value: "/api/skin-analysis", note: "Dispatches quiz + captured images to FastAPI ML service" },
        { label: "GET", value: "/api/analysis/reconcile", note: "Bearer-protected daily Vercel Cron recovery endpoint" },
        { label: "GET", value: "/api/wake", note: "Warms the external Render ML container" },
      ],
    },
  },
  {
    slug: "raahigo",
    title: "RaahiGo — Real-Time Ride-Sharing Platform",
    shortTitle: "RaahiGo",
    category: "Full-Stack · Real-Time · Geospatial",
    role: "Creator & Full-Stack Backend Engineer",
    tagline: "Two-role MERN platform with geospatial matching, Socket.IO tracking & OTP gating",
    summary:
      "A full-stack ride-sharing application with separate rider and captain experiences, real-time GPS tracking, intelligent driver allocation, OTP verification, and dynamic fare calculation.",
    screenshot: "/projects/raahigo.webp",
    screenshotAlt:
      "RaahiGo live landing page showing rider/captain mode toggle, pickup/dropoff booking inputs, and Hubli-Dharwad artwork",
    accentLabel: "Featured Case Study",
    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Socket.IO",
      "Leaflet",
      "OpenStreetMap",
      "OSRM",
      "Tailwind CSS",
    ],
    highlights: [
      "Separate rider and captain auth/workflows with JWT authentication, TTL-based token blacklisting on logout, and protected route wrappers.",
      "Nearest-driver allocation using MongoDB GeoJSON 2dsphere index and $nearSphere within a 5 km radius, cascading with a 30-second per-driver timeout.",
      "Real-time ride lifecycle and live GPS tracking over Socket.IO with automatic re-join on reconnect to eliminate stale socketId state.",
      "Dynamic fare estimation (Car, Auto, Moto) via OSRM distance/duration, 6-digit OTP start gating, payment confirmation events, and 500 m proximity completion gate.",
    ],
    links: {
      live: "https://raahigo55.vercel.app/",
      github: "https://github.com/himanshukumar19/RaahiGo",
    },
    caseStudy: {
      overview:
        "RaahiGo models a complete ride-hailing lifecycle using React 19, Express 5, MongoDB/Mongoose 9, and Socket.IO. It avoids paid map API keys by proxying OpenStreetMap Nominatim geocoding and OSRM routing through the backend while rendering live routes in Leaflet.",
      problemStatement:
        "Real-time dispatch apps break quickly when sockets reconnect with new IDs, drivers ignore requests, or rides are started/ended without physical verification. RaahiGo focuses on making those state transitions reliable end to end.",
      goals: [
        "Separate rider and captain sessions cleanly with server-side JWT validation and logout revocation.",
        "Assign the nearest active captain automatically with timeout-based failover.",
        "Keep live map markers, route polylines, and ride states synchronized after network drops.",
        "Avoid third-party API lock-in using OpenStreetMap, Nominatim, and OSRM.",
      ],
      features: [
        {
          group: "Dispatch & Ride Lifecycle",
          items: [
            "MongoDB GeoJSON Point storage with 2dsphere indexing and $nearSphere lookup within 5 km.",
            "Cascading nearest-first driver queue: emits new-ride, waits 30 seconds, advances to next captain, or emits no-drivers-accepted.",
            "6-digit OTP stored with select: false; required for captain to transition accepted → ongoing.",
            "Proximity-gated completion: captain must be within 500 m of destination to finish a ride.",
          ],
        },
        {
          group: "Maps, Pricing & Payments",
          items: [
            "Server-side proxy for Nominatim forward/reverse geocoding and autocomplete to prevent CORS issues.",
            "OSRM distance/duration routing driving backend fare calculation: Car (₹50 base), Auto (₹30), Moto (₹20).",
            "Interactive Leaflet map click-to-select pickup/destination and live route/ETA overlays.",
            "Socket-based payment confirmation flow notifying the captain before final completion.",
          ],
        },
        {
          group: "Reliability & Auth",
          items: [
            "SocketContext caches the last join payload and automatically re-emits it on reconnect.",
            "Fallback HTTP polling (GET /rides/status/:rideId every 5 s) during active rides.",
            "BlacklistToken collection with MongoDB TTL expiration revokes logged-out 24 h JWTs.",
            "Captain stats tracking: total rides, earnings, distance, and hours online.",
          ],
        },
      ],
      architectureSummary:
        "The React/Vite frontend communicates over REST (Axios) for auth, fare quotes, and state transitions, and over a shared Socket.IO connection for live location streams and ride events. Express 5 routes delegate to dedicated service modules that coordinate MongoDB models (User, Captain, Ride, BlacklistToken), Nominatim, and OSRM.",
      technicalDecisions: [
        {
          title: "Backend-Proxied Nominatim & OSRM",
          detail:
            "Proxying geocoding and routing requests through /maps/* removes browser CORS problems, enables shared authUserOrCaptain middleware, and keeps fare calculations authoritative on the server.",
        },
        {
          title: "GeoJSON 2dsphere + Cascading Timeout",
          detail:
            "Indexing captain coordinates directly in MongoDB enables fast proximity sorting without external geo services, while a 30-second per-driver cascade avoids broadcasting spam to every driver.",
        },
        {
          title: "Auto Re-Join Socket Pattern",
          detail:
            "Because the backend persists socketId on User/Captain documents, re-emitting join automatically on reconnect prevents silent event drops after mobile network hiccups.",
        },
        {
          title: "Status Polling Fallback",
          detail:
            "A lightweight 5-second GET /rides/status/:rideId poll backs up WebSocket ride-ended delivery so active riders are never stuck on the riding screen.",
        },
      ],
      challenges: [
        {
          challenge: "Stale socketId values after temporary disconnections.",
          solution:
            "Stored the last join payload inside a ref in SocketContext and re-emitted join on every connect event; added a disconnect handler that marks captains inactive immediately.",
        },
        {
          challenge: "Preventing premature or unauthorized ride starts and completions.",
          solution:
            "Enforced a 6-digit OTP gate on /rides/start-ride and a 500-meter proximity check before captains can finish an active trip.",
        },
        {
          challenge: "Avoiding CORS failures from OpenStreetMap Nominatim in the browser.",
          solution:
            "Routed forward geocoding, reverse geocoding, and autocomplete requests through Express backend map endpoints.",
        },
      ],
      keyEndpointsOrEvents: [
        { label: "POST", value: "/rides/create", note: "Creates ride and starts 5 km $nearSphere captain cascade" },
        { label: "GET", value: "/rides/get-fare", note: "Calculates Car / Auto / Moto fares from OSRM metrics" },
        { label: "SOCKET", value: "update-location-captain", note: "Updates GeoJSON location & streams to active rider" },
        { label: "SOCKET", value: "user-requests-end-ride", note: "Triggers user-payment-confirmed event to captain" },
      ],
    },
  },
  {
    slug: "pixel-ui",
    title: "Pixel UI — Pixel-Art React Component Library",
    shortTitle: "Pixel UI",
    category: "Open Source · Design Systems · Frontend",
    role: "Core Contributor (Team Parashuram)",
    tagline: "Accessible 8-bit component library, interactive docs & Redux-filtered shop",
    summary:
      "A collaborative pixel-art UI component library with reusable React components, interactive documentation, and a Redux-powered product filtering experience.",
    screenshot: "/projects/pixelui.webp",
    screenshotAlt:
      "Pixel UI live homepage displaying bold 8-bit typography, component navigation, and retro game pattern preview",
    accentLabel: "Team Contribution",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "Redux",
    ],
    highlights: [
      "Created 4 reusable feedback components — PixelRating, PixelWarningTooltip, PixelUndoChip, and PixelAIBubble — with interactive previews and documentation.",
      "Built the Redux-powered Pixel Shop filtering system with real-time search, multi-select category filters, price-range filtering, and 5 sorting options.",
      "Fixed missing live previews and code examples across 6 existing components (Drawer, AlertDialog, Toast, Sonner, Navigation Menu, Command).",
      "Improved keyboard and ARIA accessibility across the Pixel Shop experience.",
    ],
    links: {
      live: "https://pixel8-ui.vercel.app",
      github: "https://github.com/Team-Parashuram/Pixel-art-8-bit",
    },
    caseStudy: {
      overview:
        "Pixel UI is a collaborative Next.js 16 retro 8-bit component library built by Team Parashuram on top of Radix UI primitives, TypeScript, and Tailwind CSS v4. My contributions focused on reusable feedback components, documentation reliability, accessibility, and complex client-side filtering state in Redux.",
      problemStatement:
        "UI libraries break down quickly when docs drift out of sync with component code, interactive demos lack real state patterns, or stylized retro aesthetics overlook keyboard and screen-reader accessibility.",
      goals: [
        "Ship reusable, themeable feedback components matching the library's crisp pixel-border design system.",
        "Provide a realistic Redux filtering showcase inside the Pixel Shop demo.",
        "Restore broken component documentation previews and copy-ready code examples.",
        "Ensure shop controls meet accessibility expectations with proper ARIA semantics.",
      ],
      features: [
        {
          group: "Contributed Feedback Components",
          items: [
            "PixelRating — interactive retro rating control.",
            "PixelWarningTooltip — accessible warning tooltip built with consistent pixel framing.",
            "PixelUndoChip — compact feedback chip supporting undo actions.",
            "PixelAIBubble — conversational message bubble styled for 8-bit interfaces.",
          ],
        },
        {
          group: "Pixel Shop Redux Filtering",
          items: [
            "Real-time text search across catalog items.",
            "Multi-select category filtering combined cleanly with price-range constraints.",
            "Five deterministic sort modes powered by predictable Redux state.",
          ],
        },
        {
          group: "Documentation & Accessibility Fixes",
          items: [
            "Restored missing previews and code snippets for Drawer, AlertDialog, Toast, Sonner, Navigation Menu, and Command.",
            "Audited and resolved accessibility issues across the Pixel Shop interface.",
          ],
        },
      ],
      architectureSummary:
        "Pixel UI follows a registry-driven Next.js App Router structure where component source files live under components/ui/pixel/, metadata resides in registry/components.json, and dynamic documentation routes (/docs/components/[slug]) pair live interactive previews with copyable syntax-highlighted snippets. My work integrated seamlessly into this component/docs contract alongside the Redux-backed shop route.",
      technicalDecisions: [
        {
          title: "Radix UI Primitives + Retro Token Layer",
          detail:
            "Relying on Radix primitives preserved focus management and keyboard interactions while custom CSS variables and 4 px .pixel-borders utilities delivered the 8-bit visual language.",
        },
        {
          title: "Centralized Redux Filter Pipeline",
          detail:
            "Consolidating search text, multi-select categories, price range, and sort order in Redux made combined filtering predictable and easy to reason about.",
        },
        {
          title: "Docs-First Component Delivery",
          detail:
            "Every contributed component shipped with live interactive previews and copy-ready usage examples matching repository conventions (forwardRef, strict TypeScript types, cn() merging).",
        },
      ],
      challenges: [
        {
          challenge: "Keeping 4 new components visually authentic without sacrificing usability.",
          solution:
            "Followed the repository's 8 px spacing scale, instant duration-0 state shifts, and crisp pixel shadows while maintaining legible contrast and accessible semantics.",
        },
        {
          challenge: "Coordinating simultaneous search, category, price, and sort filters cleanly.",
          solution:
            "Structured the Pixel Shop filters inside Redux so each filter composes predictably without conflicting local component state.",
        },
        {
          challenge: "Six existing docs pages missing live previews or code examples.",
          solution:
            "Tracked down each broken entry across Drawer, AlertDialog, Toast, Sonner, Navigation Menu, and Command and restored both preview rendering and copyable snippets.",
        },
      ],
      keyEndpointsOrEvents: [
        { label: "UI", value: "PixelRating / PixelUndoChip", note: "Reusable feedback components added to registry" },
        { label: "UI", value: "PixelWarningTooltip / PixelAIBubble", note: "Interactive previews + full docs entries" },
        { label: "STATE", value: "Redux Filter Slice", note: "Search + multi-category + price range + 5 sorts" },
        { label: "DOCS", value: "/docs/components/[slug]", note: "Fixed 6 missing previews & code examples" },
      ],
    },
  },
  {
    slug: "droply",
    title: "Droply — Cloud File Management Platform",
    shortTitle: "Droply",
    category: "Full-Stack · Cloud Storage · Serverless",
    role: "Creator & Full-Stack Engineer",
    tagline: "Next.js 15 cloud workspace with Clerk auth, Drizzle ORM & ImageKit CDN",
    summary:
      "A full-stack cloud file workspace with nested folder organization, drag-and-drop uploads for images and PDFs, star/trash workflows, Clerk authentication, and ImageKit CDN delivery backed by Neon serverless PostgreSQL.",
    screenshot: "/projects/droply.webp",
    screenshotAlt:
      "Droply live homepage featuring dark cloud storage hero, Store your images with ease headline, and Sign In / Sign Up navigation",
    accentLabel: "Featured Case Study",
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Drizzle ORM",
      "Neon Postgres",
      "Clerk",
      "ImageKit",
      "Tailwind CSS",
      "HeroUI",
      "Zod",
    ],
    highlights: [
      "Unified self-referencing PostgreSQL schema in Drizzle ORM (parentId → files.id) powering both files and nested folders with star and soft-trash flags.",
      "Protected Next.js 15 App Router API routes and dashboard guarded by Clerk middleware with per-user ownership checks on every file and folder operation.",
      "Server-side ImageKit upload pipeline restricting files to images and PDFs, assigning collision-free UUID keys while preserving original filenames in Postgres.",
      "Coordinated ImageKit + database deletion using Promise.allSettled on empty-trash so a failed CDN deletion never blocks database cleanup.",
    ],
    links: {
      live: "https://droply-nine.vercel.app/",
      github: "https://github.com/himanshukumar19/Droply",
    },
    caseStudy: {
      overview:
        "Droply is a cloud file management workspace built on Next.js 15 (App Router + Turbopack), React 19, TypeScript, and HeroUI. Authentication is delegated to Clerk, metadata lives in Neon serverless PostgreSQL accessed through Drizzle ORM, and binary media uploads/thumbnails are delivered through ImageKit CDN.",
      problemStatement:
        "Cloud storage apps need clean hierarchy modeling, strict per-user authorization across nested folders, and reliable synchronization between relational metadata and external object storage when files are uploaded or permanently deleted.",
      goals: [
        "Model files and nested folders cleanly inside a single relational schema with type-safe Drizzle queries.",
        "Enforce authentication and ownership checks across dashboard pages and every /api/files and /api/folders endpoint.",
        "Prevent filename collisions in cloud storage while keeping original filenames visible to users.",
        "Keep permanent deletions and empty-trash operations resilient against partial external CDN failures.",
      ],
      features: [
        {
          group: "File & Media Uploads",
          items: [
            "Upload images and PDFs through POST /api/files/upload with MIME-type validation and ImageKit CDN storage.",
            "Collision-free UUID filenames under /droply/{userId}/[folder/{parentId}/] while retaining the original name in Postgres.",
            "Automatic thumbnail URLs, download actions, and responsive list/empty/loading states.",
          ],
        },
        {
          group: "Folders & Organization",
          items: [
            "Nested folder creation (POST /api/folders/create) with parent folder ownership verification and UUID path hierarchy.",
            "Root-level (isNull(parentId)) vs folder-scoped listing with breadcrumb navigation.",
            "Star/unstar toggling, soft move-to-trash, restore from trash, and confirmation-guarded permanent delete.",
          ],
        },
        {
          group: "Auth & Interface",
          items: [
            "Clerk v6 middleware (clerkMiddleware + createRouteMatcher) protecting /dashboard and API routes.",
            "Automatic redirect of signed-in users from /sign-in and /sign-up directly to /dashboard.",
            "Zod + React Hook Form validation schemas, custom toast notifications, and stacked portal confirmation modals.",
          ],
        },
      ],
      architectureSummary:
        "Requests pass through Clerk middleware, which permits public landing/auth pages while guarding /dashboard and all /api/* handlers. Authenticated API routes verify userId and parentId ownership against Neon serverless PostgreSQL via Drizzle ORM, streaming validated uploads directly to ImageKit and storing returned CDN/thumbnail URLs and imagekitFileId references for future cleanup.",
      technicalDecisions: [
        {
          title: "Single Self-Referencing files Table",
          detail:
            "Storing both files and folders in one PostgreSQL table with a nullable parentId relation (filesRelations) keeps listing, starring, trashing, and root vs nested queries uniform with Drizzle ORM.",
        },
        {
          title: "Clerk Middleware + Route-Level Ownership Checks",
          detail:
            "Combining clerkMiddleware protection with explicit and(eq(files.userId, userId), ...) clauses inside every query ensures users can only inspect, create inside, or delete their own records.",
        },
        {
          title: "UUID Storage Keys with Original DB Names",
          detail:
            "Uploading objects under {uuid}.{ext} inside user-scoped ImageKit folders eliminates overwrites and unsafe path characters while preserving user-facing filenames inside PostgreSQL.",
        },
        {
          title: "Resilient Empty-Trash Cleanup",
          detail:
            "Using Promise.allSettled across ImageKit deleteFile calls lets the backend log remote errors without leaving trashed rows permanently stuck in PostgreSQL.",
        },
      ],
      challenges: [
        {
          challenge: "Keeping relational metadata and external ImageKit assets in sync on permanent deletes.",
          solution:
            "Stored imagekitFileId alongside each file row and ran ImageKit deletion before removing DB records, using Promise.allSettled on bulk empty-trash.",
        },
        {
          challenge: "Preventing overlapping confirmation dialogs and feedback overlays in the file browser.",
          solution:
            "Built custom ModalPortal and ConfirmationModal components with dedicated stacking, backdrop blur, and toast container management.",
        },
        {
          challenge: "Guarding nested folder uploads against cross-user parentId spoofing.",
          solution:
            "Validated parentId against userId and isFolder: true in both /api/files/upload and /api/folders/create before persisting or uploading.",
        },
      ],
      keyEndpointsOrEvents: [
        { label: "POST", value: "/api/files/upload", note: "Validates image/PDF, uploads to ImageKit & inserts DB row" },
        { label: "POST", value: "/api/folders/create", note: "Creates nested folder with ownership verification" },
        { label: "GET", value: "/api/files", note: "Lists root or folder-scoped items for the authenticated user" },
        { label: "DELETE", value: "/api/files/empty-trash", note: "Batch-cleans ImageKit assets via Promise.allSettled & DB" },
      ],
    },
  },
];

export const ADDITIONAL_PROJECTS: AdditionalProject[] = [];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core problem-solving & application languages",
    skills: ["C++", "Java", "JavaScript", "TypeScript", "SQL"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Accessible interfaces & predictable client state",
    skills: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS", "Redux", "Zustand"],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "APIs, auth flows, real-time & async systems",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "Socket.IO",
      "Authentication & Authorization",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Relational, document, geospatial & vector stores",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Firebase Firestore", "Qdrant"],
  },
  {
    id: "ai-ml",
    title: "AI / ML",
    description: "Practical inference services & grounded RAG",
    skills: [
      "Python",
      "LangChain",
      "Retrieval-Augmented Generation (RAG)",
      "ONNX Runtime",
      "LLM Integration",
    ],
  },
  {
    id: "devops",
    title: "Tools & DevOps",
    description: "Containers, delivery pipelines & media hosting",
    skills: ["Git", "GitHub", "Docker", "Kubernetes", "Jenkins", "Vercel", "Cloudinary", "Postman"],
  },
];

export const EDUCATION = {
  institution: "Indian Institute of Information Technology Dharwad",
  degree: "B.Tech in Computer Science and Engineering",
  duration: "August 2023 – July 2027",
  cgpa: "8.17",
  location: "Dharwad, Karnataka, India",
} as const;

export const ACHIEVEMENTS = [
  {
    icon: "trophy" as const,
    title: "Champion — 1st Place, Tech-Odyssey",
    context: "Avinya, IIIT Dharwad",
    detail:
      "Won a multi-stage technical competition involving debugging and CTF challenges; identified an ID validation flaw using Browser DevTools.",
  },
  {
    icon: "code" as const,
    title: "600+ DSA Problems Solved",
    context: "LeetCode & GeeksforGeeks",
    detail:
      "Solved 600+ algorithmic problems across data structures, algorithms, and competitive programming.",
    links: [
      { label: "LeetCode", href: CODING_PROFILES.leetcode },
      { label: "GeeksforGeeks", href: CODING_PROFILES.geeksforgeeks },
    ],
  },
  {
    icon: "badge" as const,
    title: "Qualified GATE 2026 — Computer Science & Information Technology",
    context: "CS & IT · 2026",
    detail: "Qualified the national-level examination in Computer Science & Information Technology (CS).",
  },
] as const;

export const NAV_ITEMS = [
  { id: "about", label: "About", href: "/#about" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "education", label: "Education", href: "/#education" },
  { id: "achievements", label: "Achievements", href: "/#achievements" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;
