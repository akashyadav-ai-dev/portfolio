// Update email and resumeUrl below with real values when ready.
// Empty contact fields are simply not rendered.
export const profile = {
  name: "Akash Yadav",
  title: "AI First Full Stack Developer",
  role: "Software Engineer",
  company: "Trilogy",
  location: "Gurugram, Haryana, India",
  experienceYears: "5+ years",
  connections: "500+ connections · 4,800+ followers",
  siteUrl: "https://akashyadav-ai-dev.github.io/portfolio",
  linkedin: "https://www.linkedin.com/in/akash-yadav-b29915230/",
  email: "",
  github: "https://github.com/akashyadav-ai-dev",
  resumeUrl: "",
  tagline:
    "Building autonomous, AI-driven platforms and tools. I turn large, messy data into clear systems and ship production-grade GenAI products end to end.",
  about:
    "Software engineer with 5+ years building production GenAI systems and the data platforms behind them — fluent across Python, PySpark and SQL.",
  aboutParagraphs: [
    "I'm a software engineer who builds production GenAI systems and the data platforms behind them. Over the last five years I've moved from data engineering at global consultancies to architecting autonomous, AI-driven products end to end.",
    "My core strength is turning large, messy data into clear, decision-ready systems — RAG pipelines, vector search, non-hallucinating prompts, and the FastAPI backends that serve them. I care about correctness, cost, and shipping.",
    "Managers describe me as proactive and detail-oriented; teammates value clear communication. I thrive in Agile teams and happily pick up cross-team work like test coordination and peer reviews.",
  ],
  highlights: [
    { label: "Years of experience", value: "5+" },
    { label: "Products shipped @ Trilogy", value: "4" },
    { label: "AI training conversations", value: "100K+" },
    { label: "Published papers", value: "2" },
  ],
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/akash-yadav-b29915230/",
    },
  ],
} as const

export type Experience = {
  company: string
  role: string
  period: string
  startDate: string
  endDate: string
  location: string
  type?: string
  current?: boolean
  concurrentNote?: string
  summary?: string
  points: string[]
  stack?: string[]
  /** Shipped projects owned by this experience (grouped from `projects` by org). */
  projects?: Project[]
}

export const experiences: Experience[] = [
  {
    company: "Trilogy",
    role: "AI First Full Stack Developer",
    period: "Dec 2024 — Present",
    startDate: "2024-12",
    endDate: "",
    location: "Austin, Texas, US (Remote)",
    type: "Specialist · Engineering",
    current: true,
    summary:
      "Full-stack AI engineer and de facto technical lead across four production products — 270 commits over 15 repositories — spanning AI media-localization, an enterprise help-desk, an AI sales CRM, and a SharePoint modernization suite, each owned end-to-end from data model to release pipeline.",
    points: [
      "Primary engineer on Tivian CXI AI, an AI voiceover & localization-QA platform (127 commits) — a RedwoodJS/GraphQL + serverless backend, a Box ingestion pipeline, a Konva annotation engine, script versioning and compare modes, GPT-4o vision analysis, and multilingual AI voiceovers (AWS Translate + TTS).",
      "Re-architected Tivian's kiosk review flow from signature-trusted JWTs to revocable, expiring DB-backed UUID tokens — with a backward-compat path that transparently upgrades legacy links, so nothing broke in production.",
      "Shipped Kayako's AI transcription & summarization as a single feature landed across 5 repositories in one coordinated change — a PHP provider-abstraction backend over OpenAI Whisper, an Ember agent UI, feature flags, and per-environment Terraform/Ansible config.",
      "Architected Jigsaw CRM's Microsoft Teams meeting-intelligence pipeline via Microsoft Graph — idempotent transcript ingestion feeding LangChain/OpenAI analysis (sentiment, action items, churn risk) through a centralized, tenant-scoped write path.",
      "Owned the Bonzai 2.0 SharePoint modernization suite end-to-end — a 15+ web-part SPFx library with runtime CSS-token theming, a tenant-migration scanner, and a docs/release control plane keeping code, release notes, and binaries in lockstep.",
    ],
    stack: [
      "React",
      "RedwoodJS",
      "TypeScript",
      "GraphQL",
      "AWS Lambda",
      "OpenAI GPT-4o / Whisper",
      "LangChain",
      "Microsoft Graph",
      "SharePoint SPFx",
    ],
  },
  {
    company: "TopCX",
    role: "Software Engineer",
    period: "Mar 2024 — Dec 2024",
    startDate: "2024-03",
    endDate: "2024-12",
    location: "San Francisco, California, US",
    type: "Engineering",
    concurrentNote: "Concurrent contract alongside Gigmo Solutions",
    summary:
      "Full-stack & applied-AI engineer/architect on TopCX Elite, a multi-tenant, multi-CRM (Zendesk & Salesforce) GenAI customer-experience SaaS — a suite of agent copilots plus QA-scoring, analytics, and survey modules on a message-driven microservice fleet, shipped as a Stripe-billed Zendesk Marketplace app.",
    points: [
      "Built a two-stage RAG resolution engine (MongoDB Atlas $vectorSearch + TinyBERT cross-encoder rerank) with group-scoped, no-hallucination grounding, and a streaming OpenAI Assistants v2 knowledge-base chatbot with cited source links.",
      "Shipped agent copilots for semantic/keyword ticket search, grounded email drafting (with an instruction-validity classifier), and cached ticket summaries — plus LLM-rubric agent-quality scoring, a 26-KPI operations & topic-analytics dashboard, and a tokenized CSAT/NPS survey system.",
      "Engineered the platform backbone: a durable RabbitMQ event mesh across ~18 Dockerized services (4 FastAPI microservices + 6 consumers + 8 crons), a 50%-cheaper async OpenAI Batch ingestion pipeline, Presidio PII anonymization before any LLM call, and JWT auth with feature-level RBAC and Stripe billing.",
      "Published shared CRM/DB/LLM logic as versioned internal packages to a private PyPI, and re-architected the analytics engine into zenalysis — a from-scratch, fully-tested async FastAPI service (~9k LOC) with dual pandas/DuckDB engines behind one dependency-injection seam.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "MongoDB Atlas Vector",
      "RabbitMQ",
      "OpenAI Assistants v2",
      "Sentence-Transformers",
      "Presidio",
      "Stripe",
    ],
  },
  {
    company: "Gigmo Solutions",
    role: "Software Engineer",
    period: "Mar 2023 — Dec 2024",
    startDate: "2023-03",
    endDate: "2024-12",
    location: "Gurugram, Haryana, India",
    type: "Engineering",
    summary:
      "Backend & platform engineer on Gigmos, a production payroll-and-payments platform for a globally distributed gig workforce — owning the money-movement spine across a monorepo of ~16 Dockerized microservices on Microsoft Dataverse.",
    points: [
      "Led a team of 4 to design an industry-standard QA dashboard with text analysis, classification and KPIs using in-house BERT models and GPT.",
      "Migrated the product database to MongoDB for a 23% performance boost — recognized by the MongoDB Innovators Program — and moved the vector DB from Weaviate to Mongo Atlas Vector using HNSW.",
      "Engineered 10+ production-grade, non-hallucinating GPT-3.5 Turbo prompts effective across both Llama and GPT models.",
      "Built and owned the end-to-end payout path — an attendance/working-days cron feeding a FastAPI payroll engine (tiered ticket-rate pay, incentives, CVR/CWT/SRR deductions, TDS, and leave-aware proration) that settles domestic INR via NEFT files and cross-border USD through ICICI Bank's remittance API, secured by a from-primitives AES-256 + RSA hybrid-encryption envelope and a staging→history→reconcile state machine; batch processing for 400+ users cut manual work from 3 days to ~2 hours.",
      "Built the platform's Microsoft Dataverse / Dynamics CRM data layer in Python (OAuth2 OData with $batch change-sets), SharePoint/Graph document pipelines, and an AI exception-adjudication service (CrewAI + OCR) — all on a Dockerized FastAPI microservice fleet.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Microsoft Dataverse",
      "ICICI Remittance API",
      "Microsoft Graph",
      "CrewAI",
      "BERT",
      "MongoDB Atlas",
    ],
  },
]

export type ProjectHighlight = {
  title: string
  detail: string
}

export type Project = {
  title: string
  org: string
  period: string
  description: string
  stack: string[]
  metric?: string
  link?: { href: string; label: string }
  /** Name of a lucide-react icon to represent the project (resolved in
   *  components/project-detail.tsx). Falls back to a sensible default. */
  iconHint?: string
  /** Path to a cover image (under /public). Rendered as a subtle, grayscale
   *  backdrop behind the icon so it stays cohesive with the monochrome theme.
   *  Falls back to the icon-only cover when absent or if the file fails to load. */
  image?: string
  /** Accessible description of the cover image. */
  imageAlt?: string
  /** Optional richer detail — surfaced only in the expanded card view. */
  role?: string
  longDescription?: string
  /** The major development work, grouped by subsystem / area. */
  highlights?: ProjectHighlight[]
  /** Problem-solving and resilience notes from delivery. */
  resilience?: string[]
}

// Selected work drawn from real, shipped projects across roles.
// Trilogy flagships lead, followed by the TopCX platform modules and earlier work.
export const projects: Project[] = [
  {
    title: "Tivian CXI — AI Video Review & Interactive Content Platform",
    org: "Trilogy",
    period: "Early–mid 2025",
    role: "Primary Engineer",
    iconHint: "Clapperboard",
    image: "/projects/tivian-cxi.jpg",
    imageAlt: "Film clapperboard and video-editing timeline",
    description:
      "Primary engineer on an enterprise platform for AI-assisted script authoring, video/PDF review, and multilingual voiceover. Owned a large surface end-to-end: a versioned script editor, a canvas annotation engine with compare/archive modes, secure token-based kiosk review, collaborative locking, and AWS Lambda–driven file pipelines.",
    longDescription:
      "Built on a RedwoodJS portal (GraphQL + Prisma) with a React/TypeScript front end and a FastAPI voiceover-QA microservice. The script editor (Lexical) tracks changes and manages chapter/module versioning, with Lambda handlers for create/rename/delete and JWT-derived authorship stamping. The annotation engine (Konva) keeps overlays pixel-aligned across resize and zoom via a ResizeObserver + stage scaling, supports side-by-side compare of current vs. archived versions, and powers a kiosk review mode with grid/filter views and shareable tokens. A submit/approve workflow records audit history, acquires/releases permanent locks, and emails the asset manager via Postmark; multilingual voiceover routes script text through AWS Translate before TTS. Media flows through AWS Lambda webhooks and S3/Box storage.",
    stack: [
      "React",
      "TypeScript",
      "RedwoodJS",
      "GraphQL",
      "Prisma",
      "Konva",
      "Lexical",
      "AWS Lambda",
      "AWS S3",
      "AWS Translate",
      "Box",
      "Postmark",
      "FastAPI",
      "OpenAI Whisper",
    ],
    metric: "~127 commits · primary engineer",
    highlights: [
      {
        title: "Versioned script editor",
        detail:
          "Lexical editor with change tracking, chapter/module versioning, and Lambda+Prisma handlers to create/rename/delete; new versions stamped with the JWT author and marked latest.",
      },
      {
        title: "Konva annotation engine",
        detail:
          "Canvas overlays stay aligned across resize, zoom, and aspect-ratio changes via ResizeObserver and stage scaling, with timestamp-sorted loading and optimistic resolve/delete/comment.",
      },
      {
        title: "Compare & archive review modes",
        detail:
          "Reviewers view current vs. archived versions side-by-side in a synced layout, with read-only banners and toolbar suppression for clean sign-off.",
      },
      {
        title: "Secure kiosk review & sharing",
        detail:
          "Token-based kiosk view with grid/filter browsing, customer-token annotations, and a folder-share flow that pairs media with DOCX scripts and issues multi-asset links.",
      },
      {
        title: "Submit/approve with collaborative locking",
        detail:
          "Audit-tracked submission that acquires/releases permanent script locks, prevents concurrent edits, and notifies the asset manager by email.",
      },
      {
        title: "Multilingual AI voiceover",
        detail:
          "Voice-generation agent optionally translates script text through AWS Translate before TTS, with a per-module language selector and graceful fallback.",
      },
    ],
    resilience: [
      "Stabilized annotation loading through three iterations — promise-based fetch, max-depth recursion fix, and a full kiosk-loading overhaul — to kill flicker and stale state.",
      "Hardened kiosk security by migrating from signed JWTs to DB-backed UUID tokens with per-token allowed-endpoint metadata and single-use enforcement.",
      "Reverted an AWS integration under environment instability and reapplied it cleanly; resolved recurring merge conflicts across parallel branches.",
      "Added defensive fallbacks (video-duration recovery; Postmark-missing warnings that skip sends) so degraded dependencies don't break the reviewer flow.",
    ],
  },
  {
    title: "Kayako — AI Transcription & Summary for Enterprise Help-Desk",
    org: "Trilogy",
    period: "2024–2025",
    role: "Full-Stack Engineer (end-to-end owner)",
    iconHint: "FileAudio",
    image: "/projects/kayako.jpg",
    imageAlt: "Audio waveform and sound-recording studio",
    description:
      "Shipped production GenAI for an enterprise help-desk: agents transcribe ticket audio/video via OpenAI Whisper, then generate inline AI summaries — owned the full vertical slice across the Ember agent UI, the PHP API and provider layer, feature flags, usage metrics, and multi-region deploy config, plus a standalone CrewAI transcription agent service.",
    longDescription:
      "On the front end (Ember.js control panel), added a case-AI adapter and a gated 'Transcribe' action for supported audio/video attachments under 20MB, with loaders, error handling, and adoption metrics, plus a 'Summarize' action on AI suggestion bubbles. On the backend (PHP), introduced an AI-transcription controller and routing that validates feature availability, accepts audio attachment IDs or raw text, and stores Whisper output and summaries as case notes with distinct note types; extended the provider abstraction so the OpenAI provider implements Whisper transcription and template-driven summarization with retry, logging, and usage tracking. Settings, note-type constants, and a feature flag were threaded through the platform, and deploy configs provisioned provider/model across five regions. Also built a standalone CrewAI agent service (Flask UI → Whisper → transcriber/summarizer crew → structured response) and a Python/Postgres analytics pipeline enriching closed tickets with OpenAI.",
    stack: [
      "Ember.js",
      "PHP",
      "OpenAI Whisper",
      "REST APIs",
      "CrewAI",
      "Flask",
      "Python",
      "MySQL",
      "PostgreSQL",
      "Docker",
    ],
    metric: "6 repositories · 5 deploy regions",
    highlights: [
      {
        title: "Whisper transcription in the agent inbox",
        detail:
          "Ember adapter + attachment UI lets agents transcribe eligible audio/video (≤20MB) inline on a case, with loaders, extension whitelisting, error handling, and usage metrics.",
      },
      {
        title: "Inline AI summarization",
        detail:
          "AI suggestion bubbles recognize transcription notes and request a template-driven summary, with a gated 'Summarize' action and loader.",
      },
      {
        title: "PHP transcription API & provider layer",
        detail:
          "A new controller/resource routes /cases/:id/ai-transcription, validates flags, accepts audio IDs or raw text, and stores results as typed AI case notes.",
      },
      {
        title: "Provider abstraction extended for audio",
        detail:
          "The OpenAI provider adds Whisper transcription plus templated summarization, with retry/logging and AI usage accounting.",
      },
      {
        title: "Feature-flagged multi-region rollout",
        detail:
          "Threaded a feature flag, settings, and note-type constants through the platform; provisioned provider/model across five deploy environments.",
      },
      {
        title: "Standalone CrewAI transcription agent",
        detail:
          "A separate Flask service orchestrates a CrewAI transcriber+summarizer crew over Whisper, returning a structured transcript and markdown summary.",
      },
    ],
    resilience: [
      "Designed for safe rollout: every surface is gated behind the feature flag and per-plan checks; loaders/unlocks complete even on failure.",
      "Coordinated a single feature across six repositories and five environments, keeping settings/note-types/configs in lockstep.",
    ],
  },
  {
    title: "Jigsaw CRM — Microsoft Teams Meeting Intelligence",
    org: "Trilogy",
    period: "Early–mid 2025",
    role: "Backend / Integration Engineer",
    iconHint: "MessagesSquare",
    image: "/projects/jigsaw-crm.jpg",
    imageAlt: "Online video meeting on a laptop screen",
    description:
      "Built an end-to-end Microsoft Teams integration for an AI CRM: Graph subscriptions with certificate-based auth ingest meeting transcripts, which are analyzed with LangChain/OpenAI for sentiment, key points, action items, and churn risk, then persisted as structured meeting intelligence — with production hardening for notification parsing and tenant-scoped token flows.",
    longDescription:
      "Implemented on a NestJS backend with a Next.js configuration UI. A new Teams module and controller handle the full Microsoft Graph subscription lifecycle: certificate keypair auth, per-tenant persistence of refresh/access tokens, transcript change notifications, token refresh, meeting-detail fetch, and transcript parsing. Parsed transcripts run through LangChain/OpenAI services to extract sentiment, key points, action items, and churn-risk signals, then upsert meetings and participants into the CRM. The web 'configure' page was rebuilt into a multi-step setup flow with finish/warning modals. Follow-up work hardened the pipeline against real-tenant edge cases — notably meeting-ID extraction and notification parsing fixes.",
    stack: [
      "NestJS",
      "Next.js",
      "Microsoft Graph API",
      "Microsoft Teams",
      "TypeScript",
      "PostgreSQL",
      "Knex",
      "LangChain",
      "OpenAI",
      "AWS",
    ],
    highlights: [
      {
        title: "Graph subscription lifecycle",
        detail:
          "Controller manages the full Microsoft Graph webhook lifecycle — subscribe, renew, handle transcript notifications — with certificate-based app auth.",
      },
      {
        title: "Tenant-scoped token store",
        detail:
          "A migration and repository persist Graph tokens per tenant, tied to CRM tenant records, with refresh flows so long-running subscriptions stay authenticated.",
      },
      {
        title: "Transcript → meeting intelligence",
        detail:
          "Ingested transcripts are analyzed via LangChain/OpenAI for sentiment, key points, action items, and churn risk, then upserted as structured meetings and participants.",
      },
      {
        title: "Guided integration setup UI",
        detail:
          "Rebuilt the Next.js configure page into a multi-step flow with finish/warning modals for onboarding without breaking existing mappings.",
      },
      {
        title: "Production hardening",
        detail:
          "Shipped targeted fixes for meeting-ID extraction and Teams notification parsing discovered against real tenants.",
      },
    ],
    resilience: [
      "Hardened ingestion against real-tenant behavior — iteratively fixing meeting-ID extraction and notification parsing rather than assuming clean payloads.",
      "Isolated multi-tenant auth state (per-tenant Graph tokens with refresh) so renewal and expiry are handled per CRM tenant.",
    ],
  },
  {
    title: "Bonzai — SharePoint SPFx Intranet Suite & Migration Scanner",
    org: "Trilogy",
    period: "2025–2026",
    role: "Major Contributor",
    iconHint: "LayoutGrid",
    image: "/projects/bonzai.jpg",
    imageAlt: "Modern corporate office workspace",
    description:
      "Contributor to a SharePoint Framework (SPFx) intranet product — built and maintained a library of reusable enterprise web parts (directories, document rollups/portals, search, tabbed panels, banners, sliders), authored a tenant-wide PowerShell Web Parts Scanner that inventories and classifies components for migration, and maintained the product documentation site.",
    longDescription:
      "Worked across three repos. The SPFx suite (Node, Gulp, SPFx 1.21, React 17, Fluent UI, TypeScript) is organized around a shared layer (services, models, SCSS theming) and feature web parts, packaged through a versioned release train into a deployable .sppkg. Maintained and fixed numerous web parts — Employee Directory, Advanced Links, Documents Portal/Rollup/Table, tabbed, advanced search, events/news rollups, banners, sliders — including cross-cutting fixes for image/thumbnail selection and metadata display. Separately authored a tenant-wide Web Parts Scanner in PowerShell 7 (PnP.PowerShell, Azure AD app-only auth) that discovers site collections and pages in parallel, classifies each web part as Bonzai/Microsoft/custom/third-party/broken, and emits JSON + executive Markdown reports for migration planning. Also maintained the Next.js + Fumadocs documentation site.",
    stack: [
      "SharePoint SPFx",
      "TypeScript",
      "React",
      "Fluent UI",
      "Gulp",
      "PowerShell",
      "PnP.PowerShell",
      "Azure AD",
      "Next.js",
      "Fumadocs",
    ],
    metric: "15+ web parts · tenant-wide scanner",
    highlights: [
      {
        title: "Reusable enterprise web-part library",
        detail: "Built/maintained 15+ SPFx web parts on a shared services + theming layer.",
      },
      {
        title: "Versioned SPFx release train",
        detail:
          "Standardized packaging via increment → gulp bundle → package-solution → .sppkg with CDN manifests.",
      },
      {
        title: "Tenant-wide Web Parts Scanner",
        detail:
          "PowerShell 7 tool using PnP.PowerShell + Azure AD app-only auth discovers sites/pages in parallel, classifies parts, and outputs JSON + executive Markdown for migration planning.",
      },
      {
        title: "Turnkey scanner onboarding",
        detail:
          "Bundled certificate generation, app-registration guidance, and report generation into a single documented workflow.",
      },
      {
        title: "Cross-cutting web-part fixes",
        detail:
          "Resolved shared issues across rollup/banner/slider parts — image/thumbnail selection, metadata display, date formatting, hiding unpublished pages.",
      },
      {
        title: "Product documentation site",
        detail:
          "Maintained a Next.js + Fumadocs docs site with a web-part catalog, search index, and downloadable package.",
      },
    ],
    resilience: [
      "Designed the scanner for hostile scale — parallel page workers with throttle limits, interim queue persistence, and broken-part classification so large scans degrade gracefully.",
      "Centralized data access and theming in a shared layer so fixes apply consistently across the suite.",
    ],
  },
  {
    title: "TopX — AI Ticket Resolution",
    org: "TopCX",
    period: "2024",
    role: "Backend & AI Engineer",
    iconHint: "TicketCheck",
    image: "/projects/topx.jpg",
    imageAlt: "Customer support help-desk workspace",
    description:
      "Agent copilot that auto-resolves a live support ticket by retrieving and reranking the most relevant past resolutions, grounded only in the org's own resolved-ticket history.",
    longDescription:
      "On ticket open, TopX PII-masks the conversation, uses an LLM to extract the customer's problem, entities, aspects, intent and sentiment as structured JSON, then builds a query for vector search over MongoDB Atlas Vector. Candidates are pre-filtered by the ticket's CRM group and reranked by a cross-encoder with a confidence threshold, so agents only ever see grounded, high-relevance answers. Results are persisted with feedback capture and a capped 'regenerate' budget, plus group-change re-resolution when a ticket is reassigned.",
    stack: [
      "Python",
      "FastAPI",
      "MongoDB Atlas Vector Search",
      "Sentence-Transformers (Cross-Encoder)",
      "BAAI/bge-large-en",
      "LlamaIndex",
      "tiktoken",
      "OpenAI GPT-4o-mini",
      "Presidio",
      "Redis",
    ],
    metric: "reranks top 3 from 50 candidates",
    highlights: [
      {
        title: "RAG + cross-encoder pipeline",
        detail:
          "1024-dim bge-large-en embeddings drive a cosine $vectorSearch over MongoDB Atlas (300 nearest → 50 retrieved), then a ms-marco TinyBERT cross-encoder reranks and keeps only the top 3 above a score threshold.",
      },
      {
        title: "Structured query extraction",
        detail:
          "GPT-4o-mini converts the raw conversation into JSON (problem, customer info, entities, aspects, intent, subject, sentiment); a custom JSON extractor recovers malformed LLM output and retries up to 5 times before failing.",
      },
      {
        title: "Token-aware reranking",
        detail:
          "Documents over the model's token budget are split with a LlamaIndex SentenceSplitter and scored chunk-by-chunk (max-pooled), using tiktoken counts so long resolutions never silently overflow the cross-encoder.",
      },
      {
        title: "Group-scoped grounding",
        detail:
          "Retrieval is metadata pre-filtered to the ticket's CRM group plus a relevance flag, and the API independently checks org-allowed groups, ingestion-cycle completion, and ticket status before serving an answer.",
      },
      {
        title: "Regenerate & feedback loop",
        detail:
          "Each resolution carries a per-ticket UUID with a thumbs feedback field and a decrementing intelligent-search counter, enabling bounded regeneration and a closed feedback loop in MongoDB.",
      },
      {
        title: "Group-change re-resolution",
        detail:
          "When a ticket changes group, stored entities/aspects are reused to re-run the vector+rerank pipeline against the new group's knowledge without re-querying the LLM.",
      },
    ],
    resilience: [
      "Fail-safe over hallucination: empty or sub-threshold retrieval raises an explicit 'nothing relevant found' (internal detail masked) instead of inventing an answer.",
      "PII scrubbed before the LLM ever sees the ticket.",
      "Idempotent upserts keyed by ticket id, with ingestion-status and allowed-group guards that short-circuit cleanly.",
      "Bounded LLM retries with backoff and JSON-recovery so one bad response doesn't fail the request.",
    ],
  },
  {
    title: "BotX — Knowledge-Base Copilot",
    org: "TopCX",
    period: "2024",
    role: "Backend & AI Engineer",
    iconHint: "MessagesSquare",
    image: "/projects/botx.jpg",
    imageAlt: "Chat conversation bubbles on a screen",
    description:
      "Streaming knowledge-base chatbot that answers agents from their org's own uploaded docs, with inline source links and strict no-hallucination grounding.",
    longDescription:
      "BotX builds per-org, per-group OpenAI Assistants backed by file-search vector stores assembled from the groups an agent is entitled to. Documents are pulled from OneDrive, uploaded into the assistant's vector store, and answers stream token-by-token. Each answer's citations are resolved back to filenames and turned into time-boxed OneDrive share links, while daily per-agent quotas, per-day threads, and chat history are tracked in MongoDB.",
    stack: [
      "Python",
      "FastAPI",
      "OpenAI Assistants API",
      "Vector Stores (file_search)",
      "OneDrive / Microsoft Graph",
      "MongoDB",
      "GPT-4o-mini",
    ],
    highlights: [
      {
        title: "Entitlement-aware assistants",
        detail:
          "An agent's assistant is keyed to the intersection of their groups and the groups with ingested KB content; assistants and vector stores are created/reused per org-group and cached.",
      },
      {
        title: "OneDrive → vector store ingestion",
        detail:
          "KB files and articles for eligible groups are fetched from OneDrive and uploaded into the assistant's vector store via upload-and-poll, so file-search runs only over permitted docs.",
      },
      {
        title: "Token-streamed answers",
        detail:
          "A custom event handler streams text deltas in real time and strips inline citation markers so the agent sees clean prose.",
      },
      {
        title: "Citation-to-link resolution",
        detail:
          "On completion, file citations map to source filenames and become 24h OneDrive share links, regenerated automatically near expiry.",
      },
      {
        title: "Quotas, threads & history",
        detail:
          "Per-agent daily budgets auto-renew by timezone, a fresh thread is created per day, and Q&A history is stored with a rolling window and per-message feedback.",
      },
      {
        title: "Hard grounding guardrails",
        detail:
          "The prompt forbids internal knowledge and returns empty when nothing matches; the backend converts that into a clean 'Nothing Relevant Found' rather than fabricating.",
      },
    ],
    resilience: [
      "Missing/expired file objects are caught and downgraded to an empty result instead of a 500.",
      "Non-textual/empty output is detected and stored as explicit 'nothing relevant' without consuming quota.",
      "Share links self-heal: file ids are back-filled and links re-minted before they lapse.",
      "Errors map to masked user messages while full traces are logged.",
    ],
  },
  {
    title: "SearchX — Semantic & Keyword Ticket Search",
    org: "TopCX",
    period: "2024",
    role: "Backend & AI Engineer",
    iconHint: "SearchCode",
    image: "/projects/searchx.jpg",
    imageAlt: "Magnifying glass over data and documents",
    description:
      "Agent-facing search over resolved tickets that blends semantic vector retrieval with an entity/aspect keyword-suggestion engine for guided exploration.",
    longDescription:
      "SearchX reuses the vector + cross-encoder retrieval pipeline to rank semantically similar past tickets for a free-text query, scoped to the ticket's CRM group. It adds a keyword mode powered by a per-tenant auto-suggestion engine: entity, aspect, and relation tables are loaded into in-memory indexes so selecting a keyword surfaces co-occurring entities/aspects, and a ticket-search mode filters tickets whose extracted keywords superset the agent's selection.",
    stack: [
      "Python",
      "FastAPI",
      "MongoDB Atlas Vector Search",
      "Sentence-Transformers (Cross-Encoder)",
      "pandas",
      "NLTK (WordNet lemmatizer)",
      "Redis",
    ],
    metric: "top-5 ranked results",
    highlights: [
      {
        title: "Semantic ticket retrieval",
        detail:
          "Free-text queries run through the same Atlas vector search + cross-encoder rerank as TopX (group-filtered), returning top ranked resolved tickets with scores and source links.",
      },
      {
        title: "Entity/aspect extraction",
        detail:
          "Retrieved tickets are mined for entities and aspects with optional WordNet lemmatization, producing normalized keyword sets for filtering and suggestions.",
      },
      {
        title: "Relation-graph keyword suggestions",
        detail:
          "A per-tenant engine loads entity, aspect, and relation tables into pandas indexes and intersects related-to sets so picking one keyword narrows to genuinely co-occurring ones, ranked by frequency.",
      },
      {
        title: "Dual search modes",
        detail:
          "One endpoint switches between suggestion-driven keyword_search and ticket_search (tickets whose entity+aspect set contains the selected keywords).",
      },
      {
        title: "Cached query enrichment",
        detail:
          "Entity/aspect extraction and the search pipeline are wrapped in Redis caches to keep repeated queries fast.",
      },
      {
        title: "Group-aware results",
        detail:
          "Search constrains retrieval to the ticket's group so agents only see contextually permitted history.",
      },
    ],
    resilience: [
      "Unknown subdomain / missing suggestion index degrades to empty results rather than erroring.",
      "Set-intersection short-circuits to empty when no common keywords exist, avoiding misleading matches.",
      "Errors return masked user messages with full internal traces.",
    ],
  },
  {
    title: "EmailX — Grounded Email Drafting",
    org: "TopCX",
    period: "2024",
    role: "Backend & AI Engineer",
    iconHint: "MailPlus",
    image: "/projects/emailx.jpg",
    imageAlt: "Writing an email at a keyboard",
    description:
      "Smart-reply copilot that drafts customer emails grounded in the ticket conversation and prior resolutions, with a classifier that gates free-form agent instructions.",
    longDescription:
      "EmailX offers fixed intents (suggest a call, request info, empathize) as templated, conversation-grounded prompts, plus a 'resolve customer problem' mode that drafts from an existing TopX resolution or the agent's last BotX answer. Its standout is a two-stage 'describe what you want' flow: a classifier first validates a free-text instruction against an allowed set of tasks and only then drafts — anything off-policy returns 'Out of Context' without charging the agent. Per-agent daily limits and per-type counters run throughout.",
    stack: [
      "Python",
      "FastAPI",
      "OpenAI GPT-4o-mini",
      "JSON-mode classification",
      "MongoDB",
      "Zendesk & Salesforce APIs",
    ],
    metric: "12-category instruction classifier",
    highlights: [
      {
        title: "Conversation-grounded drafting",
        detail:
          "Every draft pulls the live ticket conversation from the CRM and instructs the model to use only that context, producing formal, on-topic emails.",
      },
      {
        title: "Cross-module grounding",
        detail:
          "The resolve-problem mode reuses an existing TopX resolution or the agent's most recent BotX answer as the factual basis, chaining the copilots.",
      },
      {
        title: "Instruction validity classifier",
        detail:
          "Free-text instructions are classified in JSON mode against 12 permitted task types (tone, grammar, rephrase, bulletize, summarize, etc.); only valid ones proceed.",
      },
      {
        title: "Out-of-context guard",
        detail:
          "Failed classification returns 'Out of Context' and the agent's usage count is deliberately not decremented.",
      },
      {
        title: "Usage metering",
        detail:
          "Per-agent daily budgets and per-intent counters auto-renew by timezone and update atomically with analytics.",
      },
      {
        title: "Templated intent prompts",
        detail:
          "Suggest-a-call / request-info / empathize each have dedicated prompts enforcing brevity and no fabricated solutions.",
      },
    ],
    resilience: [
      "Two-stage classify-then-draft prevents acting on out-of-scope instructions.",
      "Daily limits enforced before any LLM call, with policy refusals exempt from quota.",
      "Per-call LLM logging for auditability, masked error messages on failure.",
    ],
  },
  {
    title: "Ticket Summary — Cached LLM Summaries",
    org: "TopCX",
    period: "2024",
    role: "Backend & AI Engineer",
    iconHint: "NotebookText",
    image: "/projects/ticket-summary.jpg",
    imageAlt: "Open notebook with concise notes",
    description:
      "On-demand ticket summarization with content-hash caching so summaries are only regenerated when the conversation actually changes.",
    longDescription:
      "A lightweight agent-screen endpoint that fetches the ticket conversation from the CRM, SHA-256 hashes it, and returns the stored summary if unchanged — otherwise generates a fresh GPT-4o-mini summary and persists both summary and hash. It guards on group-ingestion status and records feature usage.",
    stack: [
      "Python",
      "FastAPI",
      "OpenAI GPT-4o-mini",
      "MongoDB",
      "Zendesk & Salesforce APIs",
    ],
    highlights: [
      {
        title: "Content-hash caching",
        detail:
          "The conversation is normalized and SHA-256 hashed; a matching stored hash short-circuits to the saved summary, avoiding redundant LLM calls.",
      },
      {
        title: "Grounded summarization",
        detail:
          "A dedicated prompt produces a concise, name-stripped Markdown overview strictly from the conversation.",
      },
      {
        title: "Ingestion gating",
        detail:
          "Summaries are only generated for ingested/allowed groups, consistent with the other copilots.",
      },
    ],
    resilience: [
      "Cache-on-hash makes the endpoint idempotent and cheap under repeated views.",
      "Group-ingestion and error paths return masked messages while logging internal detail.",
    ],
  },
  {
    title: "XQA — AI Agent Quality Scoring",
    org: "TopCX",
    period: "2024",
    role: "Backend & AI Engineer",
    iconHint: "ClipboardCheck",
    image: "/projects/xqa.jpg",
    imageAlt: "Quality checklist on a clipboard",
    description:
      "An automated agent-quality scoring engine that grades every solved support conversation across 13 LLM-evaluated dimensions plus statistical responsiveness/effort scores, then rolls them up into agent, team, group, and org-wide QA dashboards with evidence sentences and target benchmarks.",
    longDescription:
      "XQA replaces manual ticket sampling with full-coverage scoring. An LLM evaluates each agent–customer transcript against three rubrics — Language (clarity, grammar, punctuation, variety, spelling), Interaction (sentiment, empathy, apology, follow-up), and Support (personalization, uniqueness, introduction, tone) — returning a per-parameter score, the exact phrases that drove it, and a justification. Two further dimensions (responsiveness and customer effort) are computed deterministically in MongoDB aggregation pipelines from reply times and message counts, bucketed via IQR/quartile thresholds auto-derived per org or overridden. Scores feed ticket, agent, collective, grouping, and overall views with average-vs-target benchmarks, rating classifications, heatmaps, KPI rollups, and trends, gated by feature-level RBAC and the performance license.",
    stack: [
      "Python",
      "FastAPI",
      "OpenAI",
      "MongoDB",
      "Aggregation Pipeline",
      "RabbitMQ",
      "Redis",
    ],
    metric: "13 LLM-scored quality dimensions",
    highlights: [
      {
        title: "LLM scoring with cited evidence",
        detail:
          "GPT rubrics score each conversation per parameter and return the specific phrases that influenced the score plus a reason — grounded justification, not a black box. Prompts forbid outside knowledge.",
      },
      {
        title: "Statistical responsiveness & effort",
        detail:
          "Reply-time and message-count scores are computed in pure MongoDB aggregation; quartiles/IQR bucket each ticket into bands, with benchmarks auto-learned from the org's own distribution or custom ranges.",
      },
      {
        title: "Multi-level QA views",
        detail:
          "Ticket, agent, collective, team/group, and overall views aggregate scores into average-vs-target benchmarks, rating classifications, heatmaps, and trends, assembled concurrently with asyncio.gather.",
      },
      {
        title: "Coaching workflow",
        detail:
          "Reviewers post comments back onto scored tickets with attribution and deep-links, turning scores into an agent-coaching loop.",
      },
      {
        title: "Scoped, licensed access",
        detail:
          "Every endpoint enforces XQA role permissions (view vs edit) tied to the performance license, with per-feature usage tracking.",
      },
      {
        title: "Coverage over sampling",
        detail:
          "Every qualifying solved ticket is scored — full-population quality measurement instead of spot checks.",
      },
    ],
    resilience: [
      "Deterministic scores are isolated from LLM scores, so a malformed model response degrades one category instead of failing the ticket.",
      "Quartile benchmarks fall back to the org's own distribution when unconfigured, and are persisted.",
      "Aggregation guards against missing/None values so partial data still renders.",
    ],
  },
  {
    title: "XAnalytics — Support Operations & Topic Analytics",
    org: "TopCX",
    period: "2024",
    role: "Backend & AI Engineer",
    iconHint: "BarChart3",
    image: "/projects/xanalytics.jpg",
    imageAlt: "Analytics dashboard with charts and graphs",
    description:
      "A multi-tenant CX analytics dashboard computing 26 agent and service-quality KPIs across five categories, layered with LLM-derived ticket topics, intent, and sentiment, and an entity/aspect keyword graph — served from cached MongoDB aggregations.",
    longDescription:
      "XAnalytics turns raw Zendesk/Salesforce ticket and comment data into an operational dashboard. It computes 26 KPIs grouped into Activity, Responses, Handling Speed, Solution Quality, and Service Quality, each as totals, per-agent cards, graph series, and a filtered ticket list with CRM deep-links. Filters span agents, teams, groups, channels, and topics. On top of metrics, tickets carry an analytics layer: LLM-extracted intent and sentiment, and two-level topic labels produced by embedding tickets and clustering with UMAP (cosine) + HDBSCAN before an LLM names each cluster; a companion service maintains lemmatized entity/aspect/relation graphs. Dashboard endpoints are Redis-cached and protected by RBAC and the performance license.",
    stack: [
      "Python",
      "FastAPI",
      "MongoDB",
      "Aggregation Pipeline",
      "Redis",
      "UMAP",
      "HDBSCAN",
      "Sentence-Transformers",
      "OpenAI",
      "Pandas",
    ],
    metric: "26 CX KPIs · 5 categories",
    highlights: [
      {
        title: "26-KPI metric engine",
        detail:
          "Activity, Response, Handling-Speed, Solution-Quality, and Service-Quality KPIs computed via MongoDB aggregations and pandas, exposed as totals, time-series, per-agent leaderboards, and a filtered table with per-hour normalization.",
      },
      {
        title: "Topic modelling pipeline",
        detail:
          "Ticket embeddings are clustered with UMAP (cosine) + HDBSCAN into a level-1 topic map, with a probability threshold deciding when to drill into level-2; an LLM labels each cluster.",
      },
      {
        title: "Intent & sentiment enrichment",
        detail:
          "LLM prompts classify each ticket's intent from a constrained set and sentiment on a five-point scale, stored on the ticket to slice KPIs by topic/intent/sentiment.",
      },
      {
        title: "Entity/aspect keyword graph",
        detail:
          "A RabbitMQ consumer lemmatizes entities/aspects and maintains relation graphs with frequency counts, scoped per CRM group.",
      },
      {
        title: "Cached, multi-filter querying",
        detail:
          "Heavy endpoints are wrapped in an async Redis cache; a flexible filter model supports agents, teams, groups, channels, topics, and dates with team-to-agent expansion.",
      },
      {
        title: "Graceful empty states",
        detail:
          "A typed no-data exception maps to masked errors so empty filter combos return a clean 'no data' instead of stack traces.",
      },
    ],
    resilience: [
      "Top-bar KPIs are each computed in independent try/except blocks so one failing metric defaults to 0 rather than blanking the dashboard.",
      "Topic modelling tolerates unlabeled tickets — nulls map to 'No Topic' and thresholds avoid over-clustering sparse groups.",
      "NaN/Inf sanitization and divide-by-zero guards keep JSON well-formed.",
    ],
  },
  {
    title: "XSurvey — CSAT & NPS Feedback Surveys",
    org: "TopCX",
    period: "2024",
    role: "Backend & AI Engineer",
    iconHint: "MessageSquareHeart",
    image: "/projects/xsurvey.jpg",
    imageAlt: "Customer satisfaction rating feedback",
    description:
      "A post-resolution survey system that emails tokenized CSAT (5- and 10-point) and NPS surveys after a ticket is solved, then aggregates responses into sentiment-bucketed CSAT scores, return-rate metrics, and trend dashboards — scoped per CRM group and gated by subscription.",
    longDescription:
      "XSurvey closes the feedback loop after resolution. A daily cron pulls newly solved tickets per tenant for enrolled groups (only when the org's email-feedback subscription is active) and sends a templated survey email carrying a signed token encoding ticket and subdomain. On submission, the rating becomes a satisfied/neutral/dissatisfied sentiment using org-configurable benchmark thresholds, then is written back onto the ticket; a resend cron retries pending surveys up to a limit with an expiry guard. Reporting aggregates feedback by template (csat_5, csat_10, nps_10) and group into received-vs-sent return rates, CSAT scores, distributions, and daily/weekly/monthly trends, behind RBAC and the survey license.",
    stack: [
      "Python",
      "FastAPI",
      "MongoDB",
      "RabbitMQ",
      "JWT",
      "SendGrid",
      "Jinja2",
      "Zendesk API",
      "Salesforce API",
    ],
    metric: "CSAT (5/10-pt) + NPS surveys",
    highlights: [
      {
        title: "Tokenized survey delivery",
        detail:
          "Each email embeds a signed JWT encoding ticket_id and subdomain, so customers respond without logging in while the response is bound to the right tenant and ticket.",
      },
      {
        title: "Benchmark-driven sentiment",
        detail:
          "The numeric rating maps to satisfied/neutral/dissatisfied using per-template configurable cutoffs, normalizing 5-pt CSAT, 10-pt CSAT, and 10-pt NPS onto one scale.",
      },
      {
        title: "Resilient resend loop",
        detail:
          "A scheduled job re-sends pending requests with a retry ceiling and a 2-day expiry window, cleaning up exhausted records.",
      },
      {
        title: "Aggregated reporting",
        detail:
          "Overall view computes total-vs-received feedback, return-rate %, CSAT score, and satisfaction distributions per template and group; a trend endpoint returns sentiment series.",
      },
      {
        title: "Group-scoped enrollment",
        detail:
          "Surveys are configured per CRM group with template-to-group assignment and active/inactive resolution.",
      },
      {
        title: "Subscription gating",
        detail:
          "Delivery and reporting check the org's survey license, returning explicit 'purchase required' responses when disabled.",
      },
    ],
    resilience: [
      "The CRM pull is idempotent per tenant and skips blocked/canceled orgs before doing work.",
      "Submission upserts feedback and only deletes the temp record after a confirmed write.",
      "Empty-feedback periods return zeroed payloads instead of erroring.",
    ],
  },
  {
    title: "TopCX Platform & Multi-Tenant Ingestion",
    org: "TopCX",
    period: "2024",
    role: "Backend & AI Platform Engineer",
    iconHint: "Workflow",
    image: "/projects/topcx-platform.jpg",
    imageAlt: "Server room and data infrastructure",
    description:
      "The control plane and ingestion backbone beneath TopCX: a multi-tenant admin API, a durable RabbitMQ event mesh wiring ~18 Dockerized Python services, a cost-efficient OpenAI Batch ingestion pipeline feeding MongoDB vector embeddings, JWT auth with feature-level RBAC, Stripe billing/seat-licensing, and PII anonymization.",
    longDescription:
      "This is the shared platform that XQA, XAnalytics, XSurvey, and the agent copilots run on. Each tenant is isolated in its own MongoDB database keyed by subdomain, with a central org registry. Services communicate over a hardened RabbitMQ mesh — dedicated queues for embeddings, OpenAI work, topic modelling, keyword association, and a priority event-handler queue carrying ticket-lifecycle, Stripe, and usage events. Bulk ingestion runs on the OpenAI Batch API: a cron polls each batch's status per tenant/flow/module, routing completed batches to a vector queue, re-submitting expired ones, and recording failures idempotently via persisted state so restarts resume cleanly. Embeddings use HuggingFace/Sentence-Transformers with LangChain chunking. The admin plane handles CRM OAuth onboarding, Stripe subscriptions/trials/invoices, license grace periods, and dynamic role/feature provisioning. PII is scrubbed via Presidio before text reaches any model.",
    stack: [
      "Python",
      "FastAPI",
      "RabbitMQ",
      "MongoDB",
      "Redis",
      "OpenAI Batch API",
      "LangChain",
      "Sentence-Transformers",
      "Presidio",
      "Stripe",
      "Docker",
      "JWT",
    ],
    metric: "~18 microservices · multi-tenant",
    highlights: [
      {
        title: "Durable event mesh",
        detail:
          "A RabbitMQ layer connects consumers and crons with dedicated queues per workload and a priority event-handler queue (bounded retries) routing new-ticket, group-change, Stripe-payment, and usage events.",
      },
      {
        title: "OpenAI Batch ingestion",
        detail:
          "A poller walks each tenant's batch state, fanning completed batches to the vector queue, re-queuing expired ones, and persisting per-batch flags for idempotent, crash-safe bulk embedding.",
      },
      {
        title: "Multi-tenant isolation",
        detail:
          "Every tenant lives in its own subdomain-scoped MongoDB database; platform jobs iterate the org registry and skip blocked/canceled tenants.",
      },
      {
        title: "RBAC tied to billing",
        detail:
          "Stripe webhooks drive license accounting (agent/performance/survey seats): the handler atomically grants or strips role features and flips agent licenses, with grace-period tracking.",
      },
      {
        title: "Embedding generation",
        detail:
          "A consumer chunks documents with LangChain, generates Sentence-Transformers embeddings, writes them to MongoDB, and triggers downstream topic modelling.",
      },
      {
        title: "PII anonymization",
        detail:
          "Microsoft Presidio scrubs sensitive entities from ticket text before it is embedded or sent to any LLM.",
      },
    ],
    resilience: [
      "Batch ingestion is fully idempotent: completed/expired/failed states are persisted per batch so a restart never double-processes or drops a job.",
      "The event handler runs at prefetch=1 on a priority queue with bounded retries, isolating slow/failing events.",
      "Tenant loops are guarded by dedupe and org-status checks; billing/role mutations use atomic per-document updates.",
    ],
  },
  {
    title: "Gig Payroll Calculation Engine",
    org: "Gigmo Solutions",
    period: "2023–2024",
    role: "Owner & Lead Engineer",
    iconHint: "Calculator",
    image: "/projects/gig-payroll.jpg",
    imageAlt: "Calculator with financial spreadsheets",
    description:
      "Built and owned the FastAPI engine that turns raw performance data into the exact rupee a gig worker is paid each month — a multi-factor calculation pipeline with an SSAT-tier × productivity-band rate matrix, performance-linked incentives and deductions, TDS, and leave-aware working-days proration, all sourced from Microsoft Dataverse. One wrong formula here mispays an entire workforce, so correctness and auditability were the whole job.",
    longDescription:
      "A FastAPI service (29 modules, 6 endpoints) that computes monthly gig-worker payroll from KPIs stored across 14 Microsoft Dataverse entities. The orchestrator runs a 10+ step pipeline per worker: read KPIs → pre-exception adjustments (arrears, missed cases) → write-back → post-exception recalculation of CVR/SSAT/SRR and working days → net-payable → a separate fixed-rate plan path → versioned payment write. The core earnings engine looks up a ticket rate from a Dataverse-configured SSAT-tier × productivity-band matrix (bands from low through titanium), layers a star bonus when attendance/productivity/SSAT clear thresholds, then applies CVR-shortfall, CWT-overrun and SRR floor-to-base-rate deductions, missed-case penalties, arrears, percentage adjustments and TDS. A leave-aware working-days sub-engine prorates pay over handover/last-working-day windows using holiday calendars by worker type. Output is one versioned record per worker (monotonic run numbers with bank-state carry-forward) plus an NEFT bank file, audit CSVs, and base64 Excel exports for the React dashboard — the direct input to the disbursement engine.",
    stack: [
      "Python",
      "FastAPI",
      "Microsoft Dataverse",
      "Microsoft Graph",
      "pandas",
      "openpyxl",
      "MSAL",
      "Docker",
    ],
    metric: "29 modules · 6 endpoints · 14 Dataverse entities",
    highlights: [
      {
        title: "Multi-factor ticket-rate engine",
        detail:
          "Looks up pay rate from a Dataverse-configured SSAT-tier × productivity-band matrix (low → bronze → silver → gold → platinum → titanium), with clamped inputs and a separate fixed-rate plan path.",
      },
      {
        title: "Incentives, deductions & TDS",
        detail:
          "Star-bonus incentives plus CVR-shortfall, CWT-overrun and SRR floor-to-base-rate deductions, missed-case penalties, arrears, percentage adjustments and plan-configured TDS — all in one auditable net-payable computation.",
      },
      {
        title: "Pre/post-exception KPI normalization",
        detail:
          "Two calculation passes — before and after approved performance exceptions — recompute CVR, SSAT, SRR and working days so adjudicated exceptions flow correctly into pay.",
      },
      {
        title: "Leave-aware working-days proration",
        detail:
          "Prorates pay over handover/last-working-day windows using holiday-type-aware, weekday-only counting with partial-month tenure clipping.",
      },
      {
        title: "Versioned, safety-gated runs",
        detail:
          "Monotonic per-month run numbers with bank-state carry-forward, plus a Process / Hold / Hold-Negative / Hold-Internal decision engine that blocks terminated, resigned, negative and micro-amount payouts before they reach a bank file.",
      },
      {
        title: "Dataverse ETL + dashboard outputs",
        detail:
          "OAuth2 OData v9.2 reads/writes across 14 entities with thread-pooled fan-out, emitting NEFT bank files, audit CSVs and base64 Excel for the React payroll dashboard.",
      },
    ],
    resilience: [
      "Correctness-first: clamped KPI inputs, sanity caps (attendance, closures, CWT), and exception bounds checks stop bad data from producing bad pay.",
      "Safety gating: the Process/Hold engine refuses to pay terminated/resigned/negative/micro-amount cases instead of silently disbursing them.",
      "Auditable runs: every run is versioned with a monotonic run number and an immutable audit CSV, so any month's payroll can be reconstructed.",
      "Bank-state carry-forward: re-running a month preserves prior serial numbers and lock status so disbursement is never double-triggered.",
    ],
  },
  {
    title: "ICICI Bank Disbursement Engine",
    org: "Gigmo Solutions",
    period: "2023–2024",
    role: "Owner & Lead Engineer",
    iconHint: "Landmark",
    image: "/projects/icici-disbursement.jpg",
    imageAlt: "Bank building facade with columns",
    description:
      "Built and owned the FastAPI service that actually moves the money — paying gig workers through ICICI Bank's encrypted corporate outward-remittance (ORM) API. A two-phase lock → pay → reconcile flow, per-request AES-256/RSA hybrid encryption against the bank's certificate, FEMA-compliant payloads, compliance-document gating, and hard double-payment protection. This service touches real funds, so every safeguard is deliberate.",
    longDescription:
      "A FastAPI service that disburses the payroll produced upstream. The flow is intentionally three-staged: /bank_process_lock aggregates and freezes payment rows into a Dataverse staging table behind an Azure AD security-group authorization gate; /proceed_to_payment validates each row, attaches base64 compliance documents (Agreement, Invoice, Form 15C) pulled from SharePoint via Microsoft Graph, and submits one beneficiary at a time to ICICI's ORM REST API; /inquire_api later polls the bank by running serial number and reconciles outcomes back to Dataverse. Every request is encrypted with a hybrid scheme implemented from the bank's spec: a fresh 32-byte AES-256-CBC key + IV encrypts each field (IV prepended, base64), the session key is RSA-wrapped (PKCS1v15) under ICICI's X.509 certificate and sent as a header, and responses are recursively decrypted. Payloads are FEMA-compliant — purpose codes (e.g. S1023), EEFC account routing, BIC normalization, and nested Form-A2/FEMA declarations. Safety is layered: payments are de-duplicated against a history table on (month, year, gig worker), rows missing any compliance document are flagged and skipped, failed disbursements are retained with bank error detail, and successes record serial numbers for reconciliation.",
    stack: [
      "Python",
      "FastAPI",
      "Microsoft Dataverse",
      "Microsoft Graph / SharePoint",
      "cryptography (AES/RSA)",
      "MSAL",
      "pandas",
      "ICICI Corporate API",
      "Docker",
    ],
    metric: "ICICI ORM integration · 8 Dataverse entities",
    highlights: [
      {
        title: "Hybrid AES-256 + RSA encryption",
        detail:
          "Per-request AES-256-CBC field encryption with a fresh key/IV, the session key RSA-wrapped (PKCS1v15) under the bank's X.509 cert and sent as a header, plus recursive response decryption — implemented to ICICI's contract.",
      },
      {
        title: "FEMA-compliant ORM payloads",
        detail:
          "Outward-remittance payloads with purpose codes (e.g. S1023), EEFC account routing, BIC normalization, and nested Form-A2 / FEMA / self declarations, validated against the bank's sample request/response docs.",
      },
      {
        title: "Two-phase lock → pay → reconcile",
        detail:
          "A staging lock freezes rows behind an Azure-AD-gated human step before any money moves; payments go one beneficiary at a time; a status-enquiry endpoint polls by running serial number and writes results back to Dataverse.",
      },
      {
        title: "Compliance-document gating",
        detail:
          "Per row, fetches Agreement, Invoice and Form 15C from SharePoint by gig ID and pay period (with folder caching) and refuses to submit any row missing a required document.",
      },
      {
        title: "Hard double-payment protection",
        detail:
          "De-duplicates against a payment-history table on (month, year, gig worker) so an already-paid worker can never be paid twice in a re-run.",
      },
      {
        title: "Multi-table staging ETL",
        detail:
          "Joins 6 Dataverse source entities into a staging table with ~70+ field mappings and approval-state filtering (only active, approved addresses and bank details).",
      },
    ],
    resilience: [
      "Human-gated money movement: a separate lock phase plus Azure AD security-group authorization stand between a payroll run and a live bank call.",
      "Sequential disbursement: payments run one beneficiary at a time to avoid burst/race conditions against the bank API.",
      "Reconcilable failures: failed disbursements are kept in staging with bank error fields, and the status-enquiry endpoint re-syncs ICICI outcomes by serial number.",
      "Every encrypted payload and per-beneficiary outcome is logged for a complete, auditable money trail.",
    ],
  },
  {
    title: "Working-Days & Attendance Engine",
    org: "Gigmo Solutions",
    period: "2023–2024",
    role: "Owner & Lead Engineer",
    iconHint: "CalendarCheck",
    image: "/projects/working-days-attendance.jpg",
    imageAlt: "Calendar with marked attendance days",
    description:
      "Built and owned the scheduled engine that computes every gig worker's attendance % and payable working days — the single number that drives correct pay proration downstream. Holiday-type-aware, leave-aware, and tenure-aware, it runs four times a day and writes straight to Dataverse.",
    longDescription:
      "A Dataverse-driven cron that, for the current dashboard month, computes per-worker attendance percentage and payable working days both before and after approved exceptions. It counts present days from daily-huddle attendance between a worker's handover date and last working day, applies weekday-only logic, subtracts approved leaves (casual/planned/emergency) and per-type holiday calendars, and clips date ranges for partial-month tenure. Results are written back to the daily-dashboard records that the payroll calculation engine consumes — making this the upstream source of truth for pay proration. Runs on a 4×/day schedule (1:30, 4:30, 7:30 and 10:30 PM IST).",
    stack: ["Python", "Microsoft Dataverse", "pandas", "NumPy", "python-dateutil", "Docker"],
    metric: "4×/day cron · feeds payroll proration",
    highlights: [
      {
        title: "Holiday-type-aware working-day math",
        detail:
          "Different holiday calendars per worker type with weekday-only counting and date-range clipping for partial-month tenure.",
      },
      {
        title: "Leave + attendance integration",
        detail:
          "Combines daily-huddle attendance with approved-leave records (casual/planned/emergency) to produce payable working days before and after exceptions.",
      },
      {
        title: "Direct payroll dependency",
        detail:
          "Writes attendance % and working days straight into the Dataverse daily-dashboard records that the payroll engine reads — shared logic lineage with the calculation service.",
      },
    ],
  },
  {
    title: "AI Exception Adjudication (CrewAI + OCR)",
    org: "Gigmo Solutions",
    period: "2024",
    role: "AI & Backend Engineer",
    iconHint: "ScanSearch",
    image: "/projects/exception-adjudication.jpg",
    imageAlt: "Scanning and reviewing a document",
    description:
      "An async FastAPI service that adjudicates gig-worker performance-exception requests using CrewAI agents (OpenAI via LiteLLM) backed by a custom OCR tool — it validates screenshot evidence, routes by exception type, and writes verdicts back to Microsoft Dataverse.",
    longDescription:
      "Exception requests arrive with screenshot attachments that must be read and reasoned over. The service downloads attachments from Dataverse (with MIME/size guards), runs a custom OCR tool — Pillow image preprocessing (contrast, sharpen, 2× upscale, binarization), bounding-box line reconstruction, and filtering of CRM sidebar noise — then hands clean text to CrewAI agents that validate the claim. A multi-stage router applies common validation followed by kind-specific handlers (internal transfer, bug/out-of-scope, unresponsive, survey SI), binds the resulting status GUID, and writes status/comments back to Dataverse, with an appeal fallback on failure and an idempotency check against already-applied requests.",
    stack: [
      "Python",
      "FastAPI",
      "CrewAI",
      "LiteLLM / OpenAI",
      "Pytesseract (OCR)",
      "Pillow",
      "Microsoft Dataverse",
    ],
    highlights: [
      {
        title: "Custom CrewAI OCR tool",
        detail:
          "Image preprocessing (contrast, sharpen, 2× resize, binarization) plus bounding-box line reconstruction and CRM-noise filtering so the LLM reasons over clean evidence text.",
      },
      {
        title: "Multi-stage exception routing",
        detail:
          "Common validation then kind-specific handlers (internal transfer, bug/OOS, unresponsive, survey SI) with Dataverse status-GUID binding and an appeal fallback on failure.",
      },
      {
        title: "Production-oriented async API",
        detail:
          "Background tasks, API-key auth, idempotency against already-applied requests, and streaming attachment download with MIME/size guards.",
      },
    ],
  },
  {
    title: "Real-Time Performance Leaderboard",
    org: "Gigmo Solutions",
    period: "2024",
    role: "Backend Engineer",
    iconHint: "Trophy",
    image: "/projects/leaderboard.jpg",
    imageAlt: "Trophy on a winners podium",
    description:
      "A Redis-backed FastAPI leaderboard that ranks gig workers by closures across lines of business in real time — built as a two-container pattern (web tier + scheduled refresh) so page loads never wait on expensive Dataverse queries.",
    longDescription:
      "A FastAPI web app that renders a live gig-worker closure leaderboard segmented by line of business (Concierge English/EMEA/Spanish/Portuguese, Business Enterprise). A separate cron container pulls current-month records from Microsoft Dataverse and caches them in Redis; the web tier reads from Redis, dedupes by worker (latest date), groups by LOB, assigns tier colors (diamond/platinum/gold/silver/bronze) and serves a Jinja2 page — with an on-demand fallback when the cache is cold. Shipped as a Dockerized web + scheduled-refresh pair via Docker Compose.",
    stack: ["Python", "FastAPI", "Redis", "Microsoft Dataverse", "pandas", "APScheduler", "Jinja2", "Docker"],
    metric: "Redis-cached · LOB-segmented ranking",
    highlights: [
      {
        title: "Redis-decoupled read path",
        detail:
          "A scheduled cron refreshes the cache so page loads read from Redis instead of hitting Dataverse, with an on-demand fallback when the cache is empty.",
      },
      {
        title: "LOB-aware ranking & tiers",
        detail:
          "Dedupes by worker, groups by line of business, and assigns tier colors (diamond → bronze) for an at-a-glance leaderboard.",
      },
      {
        title: "Two-container deployment",
        detail:
          "Web tier + scheduled refresh container shipped together via Docker Compose for clean separation of serving and data-loading.",
      },
    ],
  },
  {
    title: "Document Compliance Audit Pipeline",
    org: "Gigmo Solutions",
    period: "2024",
    role: "Data Engineer",
    iconHint: "FileCheck",
    image: "/projects/document-compliance.jpg",
    imageAlt: "Verified and approved documents",
    description:
      "A scheduled pipeline that audits every active gig worker's document compliance in SharePoint — ID, address and live-ID proofs, agreements, BGV, TRC and verification video — cross-references Dataverse, and produces an LOB-partitioned report plus a bulk Dataverse sync.",
    longDescription:
      "A cron that traverses SharePoint GWDocs folders via paginated Microsoft Graph calls, deduplicates to the latest folder per gig ID, and checks for seven compliance document categories using prefix matching with existence flags and last-modified metadata. It cross-references the active gig-worker master from Dataverse, builds a multi-sheet Excel report partitioned by line of business, and bulk-upserts the compliance status back to Dataverse — turning a manual KYC chase into an automated daily audit.",
    stack: ["Python", "Microsoft Graph / SharePoint", "Microsoft Dataverse", "pandas", "openpyxl", "XlsxWriter", "MSAL"],
    metric: "7 document categories · LOB-partitioned audit",
    highlights: [
      {
        title: "Paginated SharePoint traversal",
        detail:
          "Walks GWDocs folders via paginated Microsoft Graph calls and deduplicates to the most recently modified folder per worker.",
      },
      {
        title: "7-category compliance matching",
        detail:
          "Prefix-matches ID/address/live-ID proofs, agreement, BGV, TRC and verification video, capturing existence flags and last-modified timestamps.",
      },
      {
        title: "Excel report + Dataverse sync",
        detail:
          "Produces an LOB-partitioned multi-sheet Excel report and bulk-upserts compliance status back to Dataverse in one pass.",
      },
    ],
  },
]

// Each experience owns the projects shipped under that company. Projects are
// grouped from the flat `projects` list by matching `project.org` to
// `experience.company`, so the data stays single-sourced (the Projects
// showcase still reads the flat list, the Experience section reads this).
export const experiencesWithProjects: Experience[] = experiences.map((exp) => ({
  ...exp,
  projects: projects.filter((project) => project.org === exp.company),
}))

export type SkillGroup = {
  title: string
  blurb: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: "AI & Machine Learning",
    blurb: "Production GenAI, RAG and applied ML.",
    skills: [
      "Generative AI",
      "RAG",
      "GPT-4 / Vision",
      "Cross-Encoder Reranking",
      "Sentence-Transformers",
      "Langchain",
      "LlamaIndex",
      "CrewAI",
      "Hugging Face",
      "Presidio (PII)",
    ],
  },
  {
    title: "Backend & Languages",
    blurb: "APIs and services that scale.",
    skills: [
      "TypeScript",
      "Python",
      "FastAPI",
      "NestJS",
      "GraphQL",
      "PHP",
      "REST APIs",
      "PySpark",
    ],
  },
  {
    title: "Data & Databases",
    blurb: "Vector search, pipelines and analytics.",
    skills: [
      "SQL",
      "PostgreSQL",
      "MongoDB",
      "MongoDB Atlas Vector Search",
      "Microsoft Dataverse",
      "Redis",
      "Prisma",
      "Weaviate",
      "Power BI",
      "ETL / Pipelines",
    ],
  },
  {
    title: "Cloud & DevOps",
    blurb: "Deploying and optimizing in the cloud.",
    skills: [
      "AWS",
      "AWS Lambda",
      "AWS S3",
      "AWS Translate",
      "Azure",
      "Docker",
      "RabbitMQ",
      "CI/CD Pipelines",
    ],
  },
  {
    title: "Platforms & Tools",
    blurb: "The daily toolchain.",
    skills: [
      "React",
      "Next.js",
      "Zendesk API",
      "Salesforce API",
      "Stripe",
      "Microsoft Graph API",
      "Microsoft Teams",
      "SharePoint SPFx",
      "PowerShell",
    ],
  },
  {
    title: "Ways of Working",
    blurb: "How I operate on a team.",
    skills: [
      "Agile / Scrum",
      "Team Leadership",
      "Test Coordination",
      "Peer Reviews",
      "Documentation",
    ],
  },
]

export const marqueeSkills = [
  "Python",
  "TypeScript",
  "FastAPI",
  "Generative AI",
  "Langchain",
  "LlamaIndex",
  "OpenAI Whisper",
  "React",
  "GraphQL",
  "NestJS",
  "MongoDB",
  "GPT-4",
  "AWS Lambda",
  "Microsoft Graph",
  "SharePoint SPFx",
  "Prisma",
  "Azure",
  "PySpark",
  "SQL",
  "Hugging Face",
]

export type Education = {
  school: string
  degree: string
  field: string
  period: string
  location: string
  score?: string
  details: string[]
  activities?: string
}

export const education: Education[] = [
  {
    school: "Amity University, Gurgaon",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science",
    period: "2017 — 2021",
    location: "Gurgaon, Haryana, India",
    score: "81.9%",
    details: [
      "Co-authored a research paper implementing a Flutter app with Computer Vision via tflite packages.",
      "Administered 'Soch Vichar 2.0', an initiative of CRC, Amity University Haryana.",
      "Awarded Outstanding Delegate representing Japan at ASET MUN 2019.",
    ],
    activities: "Basketball · Volleyball · Model United Nations",
  },
]

export type Certification = {
  name: string
  issuer: string
  date: string
  href: string
}

export const certifications: Certification[] = [
  {
    name: "Data Analysis Using PySpark",
    issuer: "Coursera",
    date: "Sep 2021",
    href: "https://www.coursera.org/verify/EUMHE4MEF65G",
  },
  {
    name: "Intermediate Relational Database & SQL",
    issuer: "Coursera",
    date: "Aug 2021",
    href: "https://www.coursera.org/verify/3VK2EHWA92EP",
  },
  {
    name: "SQL Functions",
    issuer: "Coursera",
    date: "Aug 2021",
    href: "https://www.coursera.org/verify/URE735UCG6MF",
  },
  {
    name: "SQL Joins",
    issuer: "Coursera",
    date: "Aug 2021",
    href: "https://www.coursera.org/verify/GT4XL6B7WQQ9",
  },
  {
    name: "Agile Software Development",
    issuer: "University of Minnesota",
    date: "Jul 2021",
    href: "https://www.coursera.org/verify/GMB62G4XT7X5",
  },
  {
    name: "Successful Presentation",
    issuer: "University of Colorado Boulder",
    date: "Jun 2021",
    href: "https://www.coursera.org/verify/EAHZQHJNWLUM",
  },
  {
    name: "Python for Everybody (Specialization)",
    issuer: "University of Michigan",
    date: "Aug 2020",
    href: "https://www.coursera.org/verify/specialization/4GXM25Z5VPN8",
  },
  {
    name: "Capstone: Retrieving, Processing & Visualizing Data with Python",
    issuer: "University of Michigan",
    date: "Jul 2020",
    href: "https://www.coursera.org/verify/7HY3V5LAHQNP",
  },
]

export type Publication = {
  title: string
  venue: string
  year: string
  abstract: string
  href: string
}

export const publications: Publication[] = [
  {
    title: "Concurrent Data Processing in Microsoft Dynamics CRM Using Python",
    venue: "IJIRCST",
    year: "2023",
    abstract:
      "A practical guide to high-throughput CRUD on Microsoft Dynamics CRM with Python — using the requests library and concurrent.futures for parallel processing, with a performance evaluation of the efficiency gains.",
    href: "https://ijircst.org/DOC/3-concurrent-data-processing-in-microsoft-dynamics-crm-using-python.pdf",
  },
  {
    title:
      "A Comparative Study of State Management Libraries: Redux, MobX, Recoil, and Zustand",
    venue: "IJRASET",
    year: "2023",
    abstract:
      "A side-by-side comparison of popular React state libraries — weighing complexity, maintainability and performance against developer experience to help teams choose the right tool.",
    href: "https://www.ijraset.com/best-journal/comparative-study-of-state-management-libraries-redux-mobx-recoil-and-zustand",
  },
]

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
]
