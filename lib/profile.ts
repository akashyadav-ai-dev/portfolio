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
    { label: "Products shipped @ Trilogy", value: "5+" },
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
  /** URL hash anchor for in-page deep links, e.g. `#trilogy`. */
  anchor: string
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
    anchor: "trilogy",
    role: "AI First Full Stack Developer",
    period: "Dec 2024 — Present",
    startDate: "2024-12",
    endDate: "",
    location: "Austin, Texas, US (Remote)",
    type: "Specialist · Engineering",
    current: true,
    summary:
      "Full-stack AI engineer and de facto technical lead across 15 production surfaces — 270+ commits — spanning enterprise video localization, help-desk GenAI, AI sales CRM, SharePoint intranet modernization, and standalone speech-to-insight microservices, each owned end-to-end from data model to release pipeline.",
    points: [
      "Primary engineer on MediaIntelligenceStudio (Tivian CXI AI) — a RedwoodJS/GraphQL enterprise video platform with Lexical script versioning, Konva annotation, kiosk review, Box DAM ingest, GPT-4o vision QA, and multilingual AI voiceovers (AWS Translate + TTS).",
      "Re-architected kiosk review from signature-trusted JWTs to revocable, expiring DB-backed UUID tokens with a backward-compat upgrade path so legacy share links never broke in production.",
      "Shipped VoiceDesk Intelligence (Kayako AI transcription) as a coordinated 5-repository same-day rollout — PHP Whisper provider layer, Ember agent UI, feature flags, usage metering, and multi-region deploy config — plus a standalone AudioIntelligenceService CrewAI microservice.",
      "Architected MeetingPulse Hub (Jigsaw CRM Teams integration) via Microsoft Graph — subscription lifecycle, tenant-scoped OAuth, transcript ingestion, and LangChain/OpenAI meeting intelligence (sentiment, action items, churn risk).",
      "Owned EnterpriseWorkspacePlatform (Bonzai 2.0) — an 81.5k-LOC SPFx intranet with 30+ web parts, runtime theming, a tenant-wide migration scanner, and a versioned release train at v1.0.581.",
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
    anchor: "topcx",
    role: "Software Engineer",
    period: "Mar 2024 — Dec 2024",
    startDate: "2024-03",
    endDate: "2024-12",
    location: "San Francisco, California, US",
    type: "Engineering",
    concurrentNote: "Concurrent contract alongside Gigmo Solutions",
    summary:
      "Full-stack & applied-AI engineer on TopCX Elite — a nine-product, multi-tenant GenAI CX suite (Zendesk & Salesforce) shipped as a Stripe-billed marketplace app: ResolutionCopilot, KnowledgeCopilot, ContextLens Search, ReplyForge, ThreadBrief, AgentQualityScorecard, SupportMetricsHub, FeedbackPulse, and TeamSyncHub on a RabbitMQ microservice fleet.",
    points: [
      "Built ResolutionCopilot's two-stage RAG engine (MongoDB Atlas $vectorSearch + TinyBERT cross-encoder rerank) with group-scoped, no-hallucination grounding, and KnowledgeCopilot — a streaming OpenAI Assistants v2 chatbot with cited OneDrive source links.",
      "Shipped ContextLens semantic search, ReplyForge grounded email drafting (12-category instruction classifier), ThreadBrief hash-cached summaries, AgentQualityScorecard (13 LLM QA dimensions), SupportMetricsHub (26 KPIs + topic modelling), and FeedbackPulse CSAT/NPS surveys.",
      "Delivered TeamSyncHub — the suite's only WebSocket product — with presence, typing indicators, read receipts, and group-scoped agent chat over MongoDB-backed history.",
      "Engineered NexusPlatform: ~18 Dockerized services, OpenAI Batch ingestion (~50% cheaper), Presidio PII scrubbing, JWT + feature RBAC, Stripe seat licensing, and 12 versioned internal PyPI packages.",
      "Re-architected analytics into AnalyticsIntelligence Platform (zenalysis) — a fully-tested async FastAPI service (~9k LOC) with dual pandas/DuckDB engines behind one dependency-injection seam.",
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
    anchor: "gigmo",
    role: "Software Engineer",
    period: "Mar 2023 — Dec 2024",
    startDate: "2023-03",
    endDate: "2024-12",
    location: "Gurugram, Haryana, India",
    type: "Engineering",
    summary:
      "Backend & platform engineer on Gigmos — a production payroll-and-payments platform for distributed gig workers and enterprise HR — owning the money-movement spine across ~16 Dockerized FastAPI microservices on Microsoft Dataverse.",
    points: [
      "Owned DynamicCompensation Engine — a config-driven tiered pay calculator (SSAT × productivity matrix, star bonuses, CVR/CWT/SRR deductions, TDS, hold/release policy-as-code) with versioned audit runs and NEFT bank-file output for 400+ workers.",
      "Built SecureFlow Disbursement System — ICICI outward-remittance integration with per-request AES-256 + RSA hybrid encryption, FEMA-compliant payloads, SharePoint compliance-document gating, and a staging→history→reconcile state machine that prevents double payment.",
      "Shipped AttendanceIntelligence Engine — a 4×/day cron computing holiday-type-aware payable working days, the upstream input that drives correct pay proration.",
      "Delivered IntelligentDisputeResolver — CrewAI + OCR exception adjudication routing six dispute types with idempotent Dataverse write-back.",
      "Built reusable Dataverse OData clients ($batch change-sets, JWT-aware token refresh) and SharePoint/Graph document pipelines powering CaseFlowAggregator ETL and EnterprisePayroll Orchestrator HR flows.",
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
  {
    company: "Personal",
    anchor: "personal",
    role: "Independent Builder",
    period: "2023 — Present",
    startDate: "2023-01",
    endDate: "",
    location: "Remote",
    type: "Side Projects",
    summary:
      "Ten full-stack products spanning AI agent infrastructure, Zendesk analytics, browser automation, creator tools, and enterprise learning — each shipped end-to-end with production patterns (multi-tenancy, OAuth, async workers, 340+ tests).",
    points: [
      "pyDataverseOps — published PyPI SDK for Microsoft Dataverse with $batch bulk operations and pandas-native CRUD.",
      "VideoAssetIntelligence — script-aware video library with OpenAI Assistants vector-store RAG and a floating AI chat widget.",
      "AnalyticsIntelligence Platform (Zenalysis) — multi-tenant Zendesk analytics with 22+ KPIs, anomaly detection, and dual pandas/DuckDB engines with parity-tested contracts.",
      "BrowserAutomationRuntime — MCP + REST browser agent with YAML Page Manifest observe-act interface and 20+ automation tools.",
      "ContentCurationEngine — YouTube-to-Shorts pipeline with Whisper transcription, AI segment selection, and parallel FFmpeg rendering.",
      "LearningEcosystem — enterprise LMS backend with 60+ endpoints, RBAC, counselor hierarchies, and compliance hour tracking.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Playwright",
      "OpenAI",
      "PostgreSQL",
      "DuckDB",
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
  /** Flagship work — surfaced with a star/trophy in lists and sorted first. */
  featured?: boolean
}

/** Stable sort: featured projects first, preserving source order within each group. */
export function displayProjects(list: Project[] = projects): Project[] {
  return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
}

export const PREVIEW_PROJECTS_PER_ORG = 2

/** Top N projects per experience org, in experience order (flagships first within each org). */
export function previewProjects(
  perOrg = PREVIEW_PROJECTS_PER_ORG,
  list: Project[] = projects
): Project[] {
  return experiences.flatMap((exp) =>
    displayProjects(list.filter((project) => project.org === exp.company)).slice(
      0,
      perOrg
    )
  )
}

// Selected work drawn from real, shipped projects across roles.
// Trilogy flagships lead, followed by the TopCX platform modules and earlier work.
export const projects: Project[] = [
  {
    title: "MediaIntelligenceStudio — Enterprise Video Asset Review & Automation",
    org: "Trilogy",
    period: "Early–mid 2025",
    role: "Primary Engineer",
    featured: true,
    iconHint: "Clapperboard",
    image: "/projects/tivian-cxi.jpg",
    imageAlt: "Film clapperboard and video-editing timeline",
    description:
      "Primary engineer on an enterprise platform for AI-assisted script authoring, video/PDF review, and multilingual voiceover — versioned Lexical editor, Konva annotation with compare/archive modes, secure kiosk review, collaborative locking, and AWS Lambda–driven media pipelines on Box DAM.",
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
    title: "VoiceDesk Intelligence — Enterprise Help-Desk AI Transcription",
    org: "Trilogy",
    period: "2024–2025",
    role: "Full-Stack Engineer (end-to-end owner)",
    featured: true,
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
    title: "MeetingPulse Hub — Microsoft Teams Meeting Intelligence",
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
    title: "EnterpriseWorkspacePlatform — SharePoint Digital Workplace Intranet",
    org: "Trilogy",
    period: "2025–2026",
    role: "Major Contributor",
    featured: true,
    iconHint: "LayoutGrid",
    image: "/projects/bonzai.jpg",
    imageAlt: "Modern corporate office workspace",
    description:
      "Contributor to an 81.5k-LOC SharePoint Framework intranet — 30+ reusable web parts, runtime CSS-token theming, a tenant-wide PowerShell migration scanner, and a versioned SPFx release train at v1.0.581.",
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
    metric: "81.5k LOC · 30+ web parts · v1.0.581",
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
    title: "ResolutionCopilot — AI-Powered Ticket Resolution Engine",
    org: "TopCX",
    period: "2024",
    role: "Backend & AI Engineer",
    featured: true,
    iconHint: "TicketCheck",
    image: "/projects/topx.jpg",
    imageAlt: "Customer support help-desk workspace",
    description:
      "Agent copilot that auto-resolves live support tickets by retrieving and reranking past resolutions — two-stage RAG with MongoDB Atlas vector search and TinyBERT cross-encoder reranking, grounded only in the org's own resolved-ticket history.",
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
    title: "KnowledgeCopilot — Multi-Tenant Knowledge-Base Assistant",
    org: "TopCX",
    period: "2024",
    role: "Backend & AI Engineer",
    iconHint: "MessagesSquare",
    image: "/projects/botx.jpg",
    imageAlt: "Chat conversation bubbles on a screen",
    description:
      "Streaming multi-tenant knowledge-base chatbot grounded on each org's own documents — OpenAI Assistants with file_search vector stores, OneDrive ingestion, inline citations, and strict no-hallucination guardrails.",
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
    title: "ContextLens Search — Semantic Case & KB Search",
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
    title: "ReplyForge Assistant — Grounded Email Drafting Copilot",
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
    title: "ThreadBrief — Cached LLM Ticket Summarization",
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
    title: "AgentQualityScorecard — Automated Agent Quality Assessment",
    org: "TopCX",
    period: "2024",
    role: "Backend & AI Engineer",
    featured: true,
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
    title: "SupportMetricsHub — Enterprise Support Performance Analytics",
    org: "TopCX",
    period: "2024",
    role: "Backend & AI Engineer",
    featured: true,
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
    title: "FeedbackPulse — CSAT & NPS Feedback Surveys",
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
    title: "NexusPlatform — Multi-Tenant CX Control Plane",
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
    title: "DynamicCompensation Engine — Tiered Performance-Based Pay",
    org: "Gigmo Solutions",
    period: "2023–2024",
    role: "Owner & Lead Engineer",
    featured: true,
    iconHint: "Calculator",
    image: "/projects/gig-payroll.jpg",
    imageAlt: "Calculator with financial spreadsheets",
    description:
      "Built and owned the FastAPI engine that computes tiered performance-based pay for distributed gig workers — SSAT-tier × productivity-band rate matrix, incentives, deductions, TDS, and leave-aware proration sourced from Microsoft Dataverse.",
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
    title: "SecureFlow Disbursement System — Cross-Border Payment Processor",
    org: "Gigmo Solutions",
    period: "2023–2024",
    role: "Owner & Lead Engineer",
    featured: true,
    iconHint: "Landmark",
    image: "/projects/icici-disbursement.jpg",
    imageAlt: "Bank building facade with columns",
    description:
      "Built and owned the cross-border payment processor that moves gig-worker payouts through ICICI Bank's encrypted outward-remittance API — AES-256 + RSA hybrid encryption, FEMA-compliant payloads, compliance-document gating, and staging→history→reconcile idempotency.",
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
    title: "AttendanceIntelligence Engine — Real-Time Working Days Calculation",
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
    title: "IntelligentDisputeResolver — AI-Powered Exception Adjudication",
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
    title: "PerformanceArena — Real-Time LOB Performance Leaderboard",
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
    title: "ComplianceVault — Document Compliance Audit Pipeline",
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
  {
    title: "AudioIntelligenceService — CrewAI Speech-to-Insight Microservice",
    org: "Trilogy",
    period: "Jan 2025",
    role: "AI Engineer",
    featured: true,
    iconHint: "Mic",
    image: "/covers/transcription.svg",
    imageAlt: "Audio waveform transcription studio",
    description:
      "Greenfield CrewAI + Whisper microservice that transcribes support audio and produces structured summaries — dual entry via Flask web UI and AWS Lambda handler (~5k LOC).",
    longDescription:
      "A standalone transcription service built with CrewAI agent orchestration over OpenAI Whisper. Audio uploads flow through a transcriber+summarizer crew that returns structured transcript and markdown summary payloads. Shipped as both a Flask UI for manual runs and a lambda_handler for serverless invocation — extracted from the broader Kayako AI transcription rollout as a reusable speech-to-insight service.",
    stack: ["Python", "CrewAI", "OpenAI Whisper", "Flask", "AWS Lambda"],
    metric: "~5k LOC · greenfield delivery",
    highlights: [
      {
        title: "CrewAI agent pipeline",
        detail:
          "Transcriber and summarizer agents orchestrated via CrewAI with structured JSON output for downstream CRM ingestion.",
      },
      {
        title: "Dual deployment surfaces",
        detail:
          "Same core logic exposed through a Flask web UI and an AWS Lambda handler for on-demand and serverless invocation.",
      },
      {
        title: "Whisper transcription core",
        detail:
          "OpenAI Whisper provider with retry, logging, and usage tracking patterns reused across the Kayako platform rollout.",
      },
    ],
  },
  {
    title: "TeamSyncHub — Real-Time Agent Collaboration Platform",
    org: "TopCX",
    period: "2024",
    role: "Backend Engineer",
    iconHint: "Users",
    image: "/covers/teams.svg",
    imageAlt: "Team collaboration and messaging",
    description:
      "Real-time agent-to-agent chat within the support workspace — WebSocket presence, typing indicators, read receipts, and group-scoped conversation history.",
    longDescription:
      "The only WebSocket product in the TopCX Elite suite. Agents connect over /ws/chat channels scoped to shared CRM groups, with online/offline presence stored in MongoDB, last-50-message history on connect, real-time typing events, and unread_count read receipts. An in-memory active_chats registry with asyncio.Lock coordinates concurrent connections per tenant.",
    stack: ["Python", "FastAPI", "WebSockets", "MongoDB", "asyncio"],
    highlights: [
      {
        title: "WebSocket chat channels",
        detail:
          "Per-recipient WebSocket endpoints with connection registry, history replay, and typing-event forwarding.",
      },
      {
        title: "Presence & read receipts",
        detail:
          "Online/offline status and unread_count tracking persisted per agent in tenant-scoped MongoDB collections.",
      },
      {
        title: "Group-scoped agent discovery",
        detail:
          "Endpoints list agents sharing CRM groups for a ticket, with optional conversation-history filtering.",
      },
    ],
  },
  {
    title: "CaseFlowAggregator — Real-Time Case Data ETL Pipeline",
    org: "Gigmo Solutions",
    period: "2023–2024",
    role: "Platform Engineer",
    iconHint: "Workflow",
    description:
      "Scheduled ETL that ingests Microsoft support case data from SharePoint Excel drops, validates against Dataverse master data, and publishes daily dashboard KPI aggregates — 3×/day with SendGrid summary emails.",
    longDescription:
      "Ingests Closures and KPIs Excel files from SharePoint, validates and transforms rows against worker/language/team/bank master data, filters by LOB and planning category, batch-upserts case details to Dataverse, and builds daily dashboard rows consumed by DynamicCompensation Engine. Runs on a 3×/day cron with email summaries and automatic file archival to history/.",
    stack: ["Python", "Microsoft Graph", "SharePoint", "Microsoft Dataverse", "pandas", "SendGrid"],
    metric: "3×/day cron · case → dashboard ETL",
    highlights: [
      {
        title: "SharePoint → Dataverse pipeline",
        detail:
          "Reads monthly Closures/KPIs Excel drops, joins master data, validates LOB/language/category rules, and batch-upserts case details.",
      },
      {
        title: "Dashboard aggregate builder",
        detail:
          "Derives daily dashboard rows from case details — the upstream performance metrics feeding payroll calculation.",
      },
      {
        title: "Operational notifications",
        detail:
          "SendGrid email summaries after each run with processed-file archival to history/ for auditability.",
      },
    ],
  },
  {
    title: "EnterprisePayroll Orchestrator — HR Salary Processing Platform",
    org: "Gigmo Solutions",
    period: "2023–2024",
    role: "Backend Engineer",
    featured: true,
    iconHint: "Building2",
    image: "/projects/gig-payroll.jpg",
    imageAlt: "Enterprise payroll processing",
    description:
      "HR salary processing API for Microsoft employees — BI incentive reports, penalty/deduction pushes, variable pay, LOP calculation, and bank payment file generation integrated with GreytHR and Dataverse.",
    longDescription:
      "A FastAPI service (~3k LOC) triggered from PowerApps that orchestrates the employee payroll rail parallel to the gig-worker path. Computes BI incentive KPIs, pushes penalties and variable pay to GreytHR, calculates loss-of-pay with Dataverse write-back, and generates bank payment files uploaded to SharePoint when payroll is locked. Shares KPI math with the intermediate incentive-score preview service.",
    stack: ["Python", "FastAPI", "GreytHR API", "Microsoft Dataverse", "SharePoint", "SendGrid"],
    metric: "5 ops endpoints · GreytHR integration",
    highlights: [
      {
        title: "Incentive & penalty orchestration",
        detail:
          "BI incentive report generation, penalty push, and variable-pay salary updates to GreytHR via OAuth-authenticated API calls.",
      },
      {
        title: "LOP calculation & payment files",
        detail:
          "Loss-of-pay computation with Dataverse persistence and NEFT bank-file generation gated on payroll lock status.",
      },
      {
        title: "PowerApps-triggered API",
        detail:
          "API-key–authenticated endpoints designed as the backend for HR PowerApps workflows across Microsoft/Autodesk employees.",
      },
    ],
  },
  {
    title: "VideoAssetIntelligence — Script-Aware Video Search with Semantic RAG",
    org: "Personal",
    period: "2025–2026",
    role: "Full-Stack Engineer",
    featured: true,
    iconHint: "Video",
    image: "/covers/video.svg",
    imageAlt: "Video asset library with AI search",
    description:
      "Full-stack video asset manager with time-aligned scripts and an OpenAI Assistants vector-store RAG chat widget — semantic search across uploaded transcripts without re-watching content.",
    longDescription:
      "React + FastAPI SPA (~6.5k LOC) for cataloging video assets with associated scripts (PDF, DOCX, TXT). Scripts index into a global OpenAI vector store; a floating AI chat widget answers natural-language questions with citations and follow-up suggestions. Includes multipart upload, tagging, view tracking, and side-by-side video/script viewer layouts.",
    stack: ["React", "TypeScript", "FastAPI", "OpenAI Assistants API", "Vector Stores", "JWT"],
    metric: "~6.5k LOC · vector-store RAG",
    highlights: [
      {
        title: "Assistants API + vector store",
        detail:
          "Uploaded scripts indexed into a shared vector store; chat responses constrained to asset content with citation JSON.",
      },
      {
        title: "Rich asset viewer",
        detail:
          "Side-by-side and single-pane video/script layouts with search, filter, tag, and pagination across the catalog.",
      },
      {
        title: "Admin auth & analytics",
        detail:
          "JWT admin login with dashboard aggregate stats and per-asset view tracking.",
      },
    ],
  },
  {
    title: "AnalyticsIntelligence Platform — Multi-Tenant SaaS Analytics",
    org: "Personal",
    period: "2025–2026",
    role: "Full-Stack Engineer",
    featured: true,
    iconHint: "LineChart",
    image: "/projects/xanalytics.jpg",
    imageAlt: "Analytics dashboard with KPI charts",
    description:
      "Multi-tenant Zendesk analytics platform with 22+ KPIs across five categories — incremental OAuth ingestion, anomaly detection, driver analysis, and dual pandas/DuckDB engines with parity-tested contracts.",
    longDescription:
      "Modular FastAPI monolith (~28k LOC) connecting support orgs to Zendesk via OAuth, ingesting analytics-necessary fields into PostgreSQL, and serving dashboard APIs for filtering, drill-down, anomaly detection, and driver decomposition. Features a custom 28-module Zendesk REST wrapper, 25 Alembic migrations with rollup tables, and a DuckDB-accelerated analytics path guarded by 36 test modules for byte-identical parity with the legacy pandas engine.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "DuckDB", "Pandas", "Zendesk API"],
    metric: "22+ KPIs · 36-module test suite",
    highlights: [
      {
        title: "22-KPI analytics engine",
        detail:
          "Activity, Responses, Handling Speed, Solution Quality, and Service Quality KPIs with card graphs, leaderboards, and ticket drill-down.",
      },
      {
        title: "Dual-engine parity",
        detail:
          "Legacy pandas/SQLAlchemy and DuckDB-accelerated paths behind one DI seam with extensive contract tests.",
      },
      {
        title: "Incremental Zendesk ingestion",
        detail:
          "Cursor-based bulk export with rate-limit handling and tenant-scoped org_id isolation on every query.",
      },
    ],
  },
  {
    title: "ContentCurationEngine — AI-Assisted Short-Form Video Pipeline",
    org: "Personal",
    period: "2025–2026",
    role: "Full-Stack Engineer",
    iconHint: "Scissors",
    image: "/covers/video.svg",
    imageAlt: "Vertical short-form video editing",
    description:
      "YouTube-to-Shorts automation — download, transcribe, AI-select viral segments, and render 9:16 clips with burned-in subtitles via parallel FFmpeg workers.",
    longDescription:
      "FastAPI + Jinja2 monolith that downloads YouTube videos (yt-dlp), extracts and transcribes audio (OpenAI, chunked for large files), uses an LLM to pick engaging clip boundaries, and renders vertical segments through a parallel FFmpeg/MoviePy pipeline with optional subtitle burn-in. CPU/memory-derived worker pools and UUID-scoped storage directories keep runs isolated.",
    stack: ["Python", "FastAPI", "MoviePy", "FFmpeg", "OpenAI", "yt-dlp", "Jinja2"],
    metric: "6-step media pipeline",
    highlights: [
      {
        title: "AI segment selection",
        detail:
          "Chat completion prompt identifies viral-leaning clip boundaries from full transcript JSON with length and engagement heuristics.",
      },
      {
        title: "Parallel FFmpeg rendering",
        detail:
          "ProcessPoolExecutor fan-out for 9:16 crop/pad, subtitle burn-in, and optimized encoding per segment.",
      },
      {
        title: "Creator workflow UI",
        detail:
          "Bootstrap form for URL + options submission and async results gallery with streaming download links.",
      },
    ],
  },
  {
    title: "LearningEcosystem — Enterprise Compliance Training Platform",
    org: "Personal",
    period: "2025–2026",
    role: "Backend Engineer",
    featured: true,
    iconHint: "GraduationCap",
    description:
      "Enterprise LMS backend for mandatory training hour tracking — 11 domain routers, ~60 REST endpoints, counselor hierarchies, course approval workflows, and role-based compliance dashboards.",
    longDescription:
      "FastAPI modular monolith (~4.6k LOC) for professional-services compliance training. Tracks 50h technical / 15h non-technical hour targets per employee across service lines and designations. Covers course lifecycle, enrollment (self/instructor/admin), quizzes, learning paths, external certifications, file streaming, and counselor-scoped team dashboards with Outlook SMTP password reset.",
    stack: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "PostgreSQL", "JWT", "bcrypt"],
    metric: "11 routers · 60+ endpoints",
    highlights: [
      {
        title: "Compliance hour tracking",
        detail:
          "Configurable tech/non-tech hour targets with multi-source aggregation from enrollments and external certifications.",
      },
      {
        title: "Counselor hierarchy RBAC",
        detail:
          "Role-based access with counselor-scoped instructor enrollment and team-level compliance dashboards.",
      },
      {
        title: "Full course lifecycle",
        detail:
          "Create → approve → enroll → quiz → certificate flow with chapters, file uploads, and learning-path assignment.",
      },
    ],
  },
  {
    title: "BrowserAutomationRuntime — AI Agent Browser Control with MCP",
    org: "Personal",
    period: "2025–2026",
    role: "Platform Engineer",
    featured: true,
    iconHint: "Globe",
    description:
      "Token-efficient browser runtime for AI agents — YAML Page Manifest observe-act interface, 20+ MCP tools, parallel REST API, workflow record/replay, and bot-wall failover via CDP attach.",
    longDescription:
      "Node.js runtime (~1,176 graph nodes) giving agents structured access to uncooperative websites without screenshot clicking. Separates reading (Markdown), acting (typed elements), and data (JSON-LD) layers in a YAML envelope. Ships MCP stdio server and Hono REST surface with bearer auth, multi-strategy table extraction, workflow self-healing signatures, and 8 smoke suites + real-world benchmark matrices.",
    stack: ["TypeScript", "Node.js", "Playwright", "MCP SDK", "Hono", "Zod", "Turndown"],
    metric: "20+ MCP tools · 1,176-node graph",
    highlights: [
      {
        title: "YAML Page Manifest protocol",
        detail:
          "Structured observe-act envelope separating readable Markdown, actionable elements, and JSON-LD data for token-efficient agent loops.",
      },
      {
        title: "Dual transport surfaces",
        detail:
          "20+ MCP tools plus parallel REST HTTP API with bearer auth, rate limiting, and shared core runtime.",
      },
      {
        title: "Resilience engineering",
        detail:
          "Workflow record/replay with self-healing signatures, bot-wall failover (headless → CDP attach), and multi-strategy table extraction.",
      },
    ],
  },
  {
    title: "pyDataverseOps — Published Python SDK for Microsoft Dataverse",
    org: "Personal",
    period: "2024–2026",
    role: "Open-Source Author",
    featured: true,
    iconHint: "Database",
    description:
      "Production-grade PyPI SDK for high-throughput Dataverse CRUD — thread-safe OAuth2 token lifecycle, OData v4, multipart $batch (1,000 ops), bulk Create/Update/Upsert/Delete, and a pandas-native interface.",
    stack: ["Python", "pandas", "Microsoft Dataverse", "OData v4", "OAuth2", "PyPI"],
    metric: "Published on PyPI",
    link: {
      href: "https://pypi.org/project/pyDataverseOps/",
      label: "PyPI package",
    },
    highlights: [
      {
        title: "Three-tier write-performance ladder",
        detail:
          "Single-row, threaded fan-out, and true OData $batch multipart change-sets — pick throughput vs. simplicity per workload.",
      },
      {
        title: "JWT-aware token refresh",
        detail:
          "Decodes token exp and refreshes five minutes ahead of expiry instead of blind re-fetch on every call.",
      },
      {
        title: "pandas-native ergonomics",
        detail:
          "Bulk reads return DataFrames; bulk writes accept DataFrames with action columns for Create/Update/Upsert/Delete.",
      },
    ],
  },
  {
    title: "SignalAnalytics Pipeline — Kayako Ticket Intelligence",
    org: "Trilogy",
    period: "2025",
    role: "Backend Engineer",
    iconHint: "BarChart3",
    description:
      "Production analytics pipeline enriching closed Kayako tickets with OpenAI — secret hardening, port/CORS alignment, and architecture documentation for ticket intelligence.",
    stack: ["Python", "FastAPI", "PostgreSQL", "OpenAI", "Kayako API"],
    highlights: [
      {
        title: "Ticket enrichment pipeline",
        detail: "Cron-driven ingestion with OpenAI analytics enrichment on closed support tickets.",
      },
      {
        title: "Production hardening sprint",
        detail: "Removed committed secrets, aligned ports/CORS, and documented architecture in two days.",
      },
    ],
  },
  {
    title: "SupportInsight Dashboard — Customer Support Analytics Prototype",
    org: "Trilogy",
    period: "2025",
    role: "Frontend Engineer",
    iconHint: "BarChart3",
    description:
      "React SPA prototype for browsing support tickets with master–detail layout and an AI summary side panel.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
    highlights: [
      {
        title: "Master–detail ticket browser",
        detail: "Filterable ticket list with inline AI-generated summary panel for quick triage.",
      },
    ],
  },
  {
    title: "AdvocacyBridge — Bulk Challenge Ingestion for AdvocateHub",
    org: "Trilogy",
    period: "2025",
    role: "Full-Stack Engineer",
    iconHint: "Workflow",
    description:
      "B2B delivery tool for bulk-importing challenges into Influitive AdvocateHub — 3-step wizard, dual LLM providers, and idempotent publish with dry-run validation.",
    stack: ["React", "FastAPI", "SQLite", "Turso", "Claude", "OpenAI", "Influitive API"],
    metric: "~10.5k LOC",
    highlights: [
      {
        title: "Idempotent Influitive publish",
        detail: "Deterministic IDs and three-layer dedup so re-runs never double-publish challenges.",
      },
      {
        title: "Dual-database portability",
        detail: "SQLite locally and Turso libSQL for serverless — same codebase, swappable backend.",
      },
    ],
  },
  {
    title: "QualitySignal Processor — Negative Top Box Survey Pipeline",
    org: "Gigmo Solutions",
    period: "2023–2024",
    role: "Data Engineer",
    iconHint: "Workflow",
    description:
      "Cron that processes NTB survey data from SharePoint, assigns quality auditors round-robin from Azure AD, and batch-uploads to Dataverse with Excel email reports.",
    stack: ["Python", "SharePoint", "Microsoft Dataverse", "pandas", "SendGrid"],
    metric: "3×/day cron",
    highlights: [
      {
        title: "NTB case filtering",
        detail: "Voice surveys rated 5 in Concierge/Business Enterprise LOBs routed to auditor queues.",
      },
    ],
  },
  {
    title: "OpsPulse Reporter — Daily Headcount & KPI Broadcast",
    org: "Gigmo Solutions",
    period: "2023–2024",
    role: "Data Engineer",
    iconHint: "BarChart3",
    description:
      "Daily headcount report for Concierge English — matplotlib PNG tables uploaded to SharePoint and posted to Teams via Logic App webhook.",
    stack: ["Python", "matplotlib", "SharePoint", "Microsoft Teams"],
    highlights: [
      {
        title: "Visual KPI tables",
        detail: "Renders pickups, closures, SSAT, and productivity metrics as shareable PNG tables.",
      },
    ],
  },
  {
    title: "WorkforceGateway — Employee Onboarding & CRUD API",
    org: "Gigmo Solutions",
    period: "2023–2024",
    role: "Backend Engineer",
    iconHint: "Network",
    description:
      "PowerApps gateway bridging onboarding flows to GreytHR, Dataverse, Zendesk, and Azure AD — ~20 endpoints with dual-write employee lifecycle.",
    stack: ["Python", "FastAPI", "GreytHR", "Dataverse", "Zendesk", "Azure AD"],
    highlights: [
      {
        title: "Quad-system dual-write",
        detail: "Unified create/update paths write consistently to GreytHR and Dataverse with Zendesk user sync.",
      },
    ],
  },
  {
    title: "IncentivePreview Engine — Intermediate HR Score Reports",
    org: "Gigmo Solutions",
    period: "2023–2024",
    role: "Backend Engineer",
    iconHint: "Calculator",
    description:
      "Preview incentive scores before final HR payroll push — polls Dataverse, runs shared KPI math, emails CSV via Graph, with idempotent date tracking.",
    stack: ["Python", "FastAPI", "Microsoft Dataverse", "Microsoft Graph"],
    highlights: [
      {
        title: "Preview-before-commit",
        detail: "HR reviews intermediate incentive CSV before triggering EnterprisePayroll Orchestrator.",
      },
    ],
  },
  {
    title: "AttendanceSync Pipeline — Teramind & GreytHR Reconciliation",
    org: "Gigmo Solutions",
    period: "2023–2024",
    role: "Data Engineer",
    iconHint: "CalendarCheck",
    description:
      "3×/day cron promoting Teramind productivity data and reconciling GreytHR leave records into Dataverse attendance status.",
    stack: ["Python", "Teramind API", "GreytHR", "Microsoft Dataverse"],
    highlights: [
      {
        title: "Temp-to-main promotion",
        detail: "Promotes harvested Teramind rows then reconciles against approved leave for Present/Leave/Half-day status.",
      },
    ],
  },
  {
    title: "BiometricReconciler — Office Punch vs. Teramind Matcher",
    org: "Gigmo Solutions",
    period: "2023–2024",
    role: "Data Engineer",
    iconHint: "ScanSearch",
    description:
      "Reads office biometric XLS from SharePoint, matches employees by biometric ID, and rectifies against Teramind attendance records.",
    stack: ["Python", "SharePoint", "Microsoft Dataverse", "pandas"],
    highlights: [
      {
        title: "Cross-source attendance truth",
        detail: "Merges physical punch data with remote productivity logs for unified attendance records.",
      },
    ],
  },
  {
    title: "ProductivityHarvest — Teramind Shift Data Collector",
    org: "Gigmo Solutions",
    period: "2023–2024",
    role: "Backend Engineer",
    iconHint: "Workflow",
    description:
      "Tue–Sat cron waiting for Teramind BI sync, harvesting per-agent productivity, saving CSV to SharePoint, and posting to Dataverse temp tables.",
    stack: ["Python", "Teramind API", "SharePoint", "Microsoft Dataverse"],
    highlights: [
      {
        title: "BI-sync-aware polling",
        detail: "Waits for Teramind BI state before querying per-shift agent productivity metrics.",
      },
    ],
  },
  {
    title: "PayrollLedger Sync — GreytHR Salary Statement ETL",
    org: "Gigmo Solutions",
    period: "2023–2024",
    role: "Backend Engineer",
    iconHint: "Calculator",
    description:
      "Fetches GreytHR salary statements for current and prior month, diffs components, and pushes changes to Dataverse with optional attendance trigger.",
    stack: ["Python", "FastAPI", "GreytHR", "Microsoft Dataverse"],
    highlights: [
      {
        title: "Month-over-month diff",
        detail: "Component-level salary diffs written to Dataverse for audit and downstream payroll flows.",
      },
    ],
  },
  {
    title: "FinanceLedger — India Banking Reconciliation App",
    org: "Personal",
    period: "2024–2026",
    role: "Full-Stack Engineer",
    iconHint: "Calculator",
    description:
      "Personal finance app with HDFC/ICICI parsers, four-layer categorization (rules → learned → AI), and dual pandas/DuckDB analytics engines.",
    stack: ["FastAPI", "React", "PostgreSQL", "DuckDB", "Pandas", "OpenAI"],
    highlights: [
      {
        title: "India-specific parsers",
        detail: "Custom HDFC CSV and ICICI XLS parsers with UPI merchant normalization.",
      },
      {
        title: "Dual analytics path",
        detail: "Legacy SQLAlchemy/pandas and DuckDB-accelerated engines with byte-identical contracts.",
      },
    ],
  },
  {
    title: "MailCraft API — AI Email Generation Service",
    org: "Personal",
    period: "2024–2026",
    role: "Backend Engineer",
    iconHint: "MailPlus",
    description:
      "Multi-tenant FastAPI service drafting customer-service emails via Groq/OpenAI with template randomization and parallel usage metering.",
    stack: ["FastAPI", "MongoDB", "Groq", "OpenAI", "Docker"],
    highlights: [
      {
        title: "Dual LLM routing",
        detail: "OpenAI when org supplies BYOK key; Groq as default with asyncio.gather latency optimization.",
      },
    ],
  },
  {
    title: "CommunityForge — AI Practitioner Community Platform",
    org: "Personal",
    period: "2024–2026",
    role: "Full-Stack Engineer",
    iconHint: "Users",
    description:
      "Reddit-inspired full-stack community — subforums, posts, polls, karma, achievements, global search, and media pipeline on FastAPI + React 19.",
    stack: ["FastAPI", "React", "PostgreSQL", "Redis", "SQLAlchemy 2", "TanStack Query"],
    highlights: [
      {
        title: "Gamification layer",
        detail: "Karma, achievements, leaderboards, and moderator/admin role gates on async SQLAlchemy 2.",
      },
    ],
  },
  {
    title: "PRInsight Bot — CI PR Summary Automation",
    org: "Personal",
    period: "2024",
    role: "Automation Engineer",
    iconHint: "NotebookText",
    description:
      "GitHub Actions workflow generating structured PR summaries via Groq/xAI with paginated diff ingestion and in-memory context window.",
    stack: ["Python", "Groq API", "GitHub API", "GitHub Actions"],
    highlights: [
      {
        title: "Multi-provider LLM summaries",
        detail: "Groq patch-level and xAI metadata-only implementations with rate-limit backoff.",
      },
    ],
  },
  {
    title: "LocalModelBridge — Cursor Ollama Proxy Extension",
    org: "Personal",
    period: "2024–2026",
    role: "Platform Engineer",
    iconHint: "Network",
    description:
      "VS Code extension running a hardened OpenAI-compatible Ollama proxy with cloudflared tunnels, tool-call repair, and 330+ Vitest cases.",
    stack: ["TypeScript", "Node.js", "Ollama", "cloudflared", "VS Code Extension API"],
    metric: "330+ tests · zero prod deps",
    highlights: [
      {
        title: "Protocol translation",
        detail: "Ollama /v1 → native /api/chat with streaming SSE buffering detection and tool-call JSON repair.",
      },
    ],
  },
  {
    title: "LinkedInPulse — AI Content Discovery & Auto-Poster",
    org: "Personal",
    period: "2024–2026",
    role: "Full-Stack Engineer",
    iconHint: "Workflow",
    description:
      "Multi-tenant app discovering AI/tech content from six sources, ranking with heuristics + LLM, drafting LinkedIn posts, and publishing on schedule.",
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "OpenAI", "LinkedIn API"],
    metric: "340 pytest cases",
    highlights: [
      {
        title: "Plugin source adapters",
        detail: "Medium RSS, Reddit, Hacker News, and vendor newsrooms via swappable SourceAdapter pattern.",
      },
      {
        title: "Exactly-once job claiming",
        detail: "Concurrent worker tests ensure scheduled posts dispatch without duplicate publishes.",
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
  projects: displayProjects(projects.filter((project) => project.org === exp.company)),
}))

/** Deep-link targets for each experience card on the home page. */
export const experienceNavItems = experiences.map((exp) => ({
  label: exp.company,
  href: `#${exp.anchor}`,
  ariaLabel: `Go to ${exp.company} experience`,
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
      "DuckDB",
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
      "Playwright",
      "WebSockets",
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
