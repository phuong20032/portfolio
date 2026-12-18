import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "quiz-practice",
    name: "Quiz Practice Platform",
    tagline:
      "A full-stack quiz learning platform with subjects, timed quizzes, results tracking, and an admin dashboard.",
    category: "Web Application",
    year: "2025",
    stack: ["Java", "JSP", "Servlet", "SQL Server", "Apache POI", "Google OAuth"],
    image: "/images/projects/quiz-practice-home.webp",
    gallery: [
      "/images/projects/quiz-practice-dashboard.webp",
      "/images/projects/quiz-practice-subjects.webp",
    ],
    github: "https://github.com/phuong20032/Quiz-Practice",
    featured: true,
    problem:
      "Self-study students lack a structured way to practice exam-style questions and track their progress. Existing quiz tools are either too generic or require accounts on platforms that don't match the local curriculum.",
    overview:
      "A server-rendered web application where students browse subjects, take timed quizzes, review detailed results, and track attempt history. Instructors get an admin dashboard to manage subjects, lessons, questions, and users — including bulk-importing questions from Excel.",
    objectives: [
      "Let students practice quizzes per subject with immediate, detailed feedback",
      "Give admins full CRUD over subjects, lessons, questions, and users",
      "Support bulk question import via Excel to reduce manual data entry",
      "Secure auth via password login, email verification, and Google OAuth",
    ],
    features: [
      {
        title: "Quiz engine",
        description:
          "Timed attempts with per-question navigation, auto-grading, and a results page breaking down correct/incorrect answers.",
      },
      {
        title: "Admin dashboard",
        description:
          "Manage subjects, lessons, quizzes, and questions; view per-user attempt stats and manage accounts.",
      },
      {
        title: "Excel bulk import",
        description:
          "Apache POI-based importer that parses question spreadsheets into the database with validation.",
      },
      {
        title: "Flexible authentication",
        description:
          "Password login with email verification and password reset via emailed codes, plus Google OAuth sign-in.",
      },
      {
        title: "Progress tracking",
        description:
          "Attempt history per user and per quiz, done-quiz lists, and subject enrollment tracking.",
      },
    ],
    architecture: {
      summary:
        "Classic MVC web app: JSP views render server-side, Servlets act as controllers, DAO classes encapsulate all SQL Server access, and a servlet filter guards admin routes.",
      layers: [
        { name: "View", items: ["JSP pages", "JSTL tags", "Bootstrap-style layout"] },
        { name: "Controller", items: ["Servlet controllers (~25)", "Google OAuth flow", "Login filter for admin routes"] },
        { name: "Service / Utils", items: ["Password hashing (SHA-256 + salt)", "Email sending (JavaMail)", "Excel parsing (Apache POI)"] },
        { name: "Data", items: ["SQL Server via JDBC", "DAO layer per aggregate", "Model DTOs"] },
      ],
    },
    challenges: [
      {
        title: "Password reset without sessions",
        detail:
          "Reset codes had to survive across requests without a logged-in session. Stored hashed, expiring codes in the database and validated them server-side on submit.",
      },
      {
        title: "Excel import robustness",
        detail:
          "Question spreadsheets arrive with inconsistent formatting. Added per-row validation with collected error reporting instead of failing the whole import.",
      },
      {
        title: "Role-based access",
        detail:
          "Admin and student routes share the same servlet container. A LoginFilter checks session role before forwarding to admin controllers.",
      },
    ],
    decisions: [
      {
        title: "Server-rendered JSP over SPA",
        detail:
          "For a curriculum-bound internal tool, server-side rendering keeps the stack simple — no separate frontend build, no API layer to secure, and views stay close to the data they render.",
      },
      {
        title: "DAO layer over ORM",
        detail:
          "Explicit SQL via JDBC DAOs made query behavior predictable for a course project scale, and kept the data model visible for learning purposes.",
      },
      {
        title: "Google OAuth alongside local auth",
        detail:
          "Students already have Google accounts; OAuth reduced signup friction while local accounts remained for users who prefer email/password.",
      },
    ],
    database: {
      summary:
        "SQL Server database normalized around users, subjects, quizzes, questions, and attempt tracking.",
      entities: [
        { name: "users", fields: ["id", "email", "password_hash", "role", "oauth_provider"] },
        { name: "subjects / majors", fields: ["id", "name", "description"] },
        { name: "quizzes / questions", fields: ["id", "subject_id", "title", "options", "correct_answer"] },
        { name: "user_attempt_quiz", fields: ["id", "user_id", "quiz_id", "score", "duration", "attempted_at"] },
      ],
    },
    results: [
      "Full quiz lifecycle — create, attempt, grade, review — working end-to-end",
      "Bulk question import reduced admin data entry from hours to minutes per subject",
      "Role-based route protection via servlet filter keeps admin area isolated from students",
    ],
    lessons: [
      "Server-rendered apps are still a legitimate architecture — simplicity is a feature.",
      "Auth is mostly edge cases: reset flows, session expiry, and role checks are where bugs hide.",
      "Import features look simple but are really data-validation problems in disguise.",
    ],
    accent: "#FF5C00",
  },
  {
    slug: "holacafeteria",
    name: "Hola Cafeteria",
    tagline:
      "An e-commerce web app for a campus cafeteria — online ordering, cart, checkout, and an admin back-office.",
    category: "E-commerce / Web Application",
    year: "2024",
    stack: ["Java", "JSP", "Servlet", "SQL Server", "JSTL", "JavaMail"],
    image: "/images/projects/holacafeteria-home.webp",
    gallery: [
      "/images/projects/holacafeteria-shop.webp",
      "/images/projects/holacafeteria-admin.webp",
    ],
    github: "https://github.com/phuong20032/HolaCafeteria",
    featured: false,
    problem:
      "A campus cafeteria relied on in-person ordering only. Students had no way to browse the menu, order ahead, or track purchases — and the owner had no visibility into daily revenue or order patterns.",
    overview:
      "A full-stack ordering system with a customer-facing shop and an admin back-office. Customers register, browse products by category, manage a cart, check out, and receive order confirmations by email. Admins manage products, categories, orders, and view revenue reports filtered by date.",
    objectives: [
      "Let customers browse, cart, and order food/drinks online",
      "Give admins CRUD control over products, categories, and orders",
      "Provide revenue and order reporting by date range",
      "Send order confirmation emails automatically",
    ],
    features: [
      {
        title: "Customer shop",
        description:
          "Product catalog grouped by category with detail pages, cart management, and a checkout flow that persists orders with line items.",
      },
      {
        title: "Order processing",
        description:
          "Orders persist with line items; admins view all orders, inspect order details, and search orders by date.",
      },
      {
        title: "Admin back-office",
        description:
          "CRUD for products and categories plus a revenue dashboard aggregating order totals over selectable date ranges.",
      },
      {
        title: "Email notifications",
        description:
          "JavaMail-based sending for registration verification, password reset, and order confirmations.",
      },
      {
        title: "Account management",
        description:
          "Registration, login, profile editing, password change, and forgot-password flow.",
      },
    ],
    architecture: {
      summary:
        "Servlet-per-action MVC: each user or admin operation maps to a dedicated servlet, JSPs render views, and a shared DBContext manages SQL Server connections. A servlet filter centralizes auth/CRUD guards.",
      layers: [
        { name: "View", items: ["JSP storefront & admin pages", "JSTL iteration/formatting", "Shared layout fragments"] },
        { name: "Controller", items: ["~25 servlets (shop, cart, checkout, admin CRUD, reports)", "FilterForCURD auth guard"] },
        { name: "Service / Utils", items: ["MailUtils (JavaMail)", "InOutUtils request helpers", "Model DTOs"] },
        { name: "Data", items: ["SQL Server via JDBC", "DAO per aggregate (User, Product, Category, Order)", "Cart kept in session"] },
      ],
    },
    challenges: [
      {
        title: "Cart consistency",
        detail:
          "Cart lives in the HTTP session while prices live in the database. On checkout, line items are re-priced server-side so a stale session can't submit outdated totals.",
      },
      {
        title: "Order consistency",
        detail:
          "An order is a header plus N line items. OrderDAO writes them sequentially per checkout; identified transaction wrapping as the next hardening step for concurrent checkouts.",
      },
      {
        title: "Revenue reporting",
        detail:
          "Sales reports needed flexible date filtering. Aggregated order totals in SQL grouped by day rather than pulling raw rows into Java.",
      },
    ],
    decisions: [
      {
        title: "Session cart, DB orders",
        detail:
          "Anonymous browsing stays fast with a session cart; only confirmed checkouts hit the database — matching how real cafeterias treat a cart as ephemeral.",
      },
      {
        title: "One servlet per action",
        detail:
          "Verbose but explicit: each URL maps to one responsibility, making flows easy to trace and test in a teaching codebase.",
      },
      {
        title: "Server-side re-pricing",
        detail:
          "Never trust client-submitted prices. Checkout recomputes totals from the product table — a small habit that prevents real fraud vectors.",
      },
    ],
    database: {
      summary:
        "SQL Server schema covering users, catalog, orders, and order line items.",
      entities: [
        { name: "users", fields: ["id", "email", "password", "full_name", "address"] },
        { name: "categories / products", fields: ["id", "name", "price", "image", "category_id", "stock"] },
        { name: "orders", fields: ["id", "user_id", "order_date", "total", "status"] },
        { name: "order_details", fields: ["order_id", "product_id", "quantity", "unit_price"] },
      ],
    },
    results: [
      "Complete order lifecycle — browse → cart → checkout → admin fulfillment — working end-to-end",
      "Revenue reports give the owner daily sales visibility previously unavailable",
      "Server-side price re-validation at checkout prevents stale-session price manipulation",
    ],
    lessons: [
      "E-commerce correctness lives in the checkout transaction, not the pretty catalog pages.",
      "Session state is convenient but must be re-validated against the database at commit time.",
      "Reporting queries are where SQL skills pay off — aggregate in the database, not in Java loops.",
    ],
    accent: "#0E7C66",
  },
  {
    slug: "opsmind",
    name: "OPSMind — Incident Intelligence Platform",
    tagline:
      "A SaaS platform that connects to customer AWS accounts and uses RAG + LLMs to investigate incidents and find root causes.",
    category: "SaaS / AI / Cloud",
    year: "2025",
    stack: ["Go", "Gin", "pgx", "PostgreSQL", "Redis", "Next.js", "TypeScript", "FastAPI", "Python", "Qdrant", "AWS", "Docker"],
    github: "https://github.com/phuong20032/OPSMind",
    featured: true,
    image: "/images/projects/opsmind-login.webp",
    gallery: [
      "/images/projects/opsmind-dashboard.webp",
      "/images/projects/opsmind-incidents.webp",
      "/images/projects/opsmind-analytics.webp",
      "/images/projects/opsmind-knowledge.webp",
      "/images/projects/opsmind-projects.webp",
    ],
    problem:
      "SREs investigating incidents context-switch across CloudWatch, deployment history, runbooks, and chat threads. The evidence exists but is scattered — root-cause analysis is slow, repetitive, and depends on whoever happens to know the system best.",
    overview:
      "OPSMind is a multi-tenant SaaS that ingests monitoring data (CloudWatch metrics/logs), deployment events (GitHub), and organizational knowledge (runbooks, docs), then uses a RAG pipeline to produce evidence-cited root-cause hypotheses. The platform is designed so customer AWS access never touches ambient credentials — every call goes through a cross-account IAM role with a per-integration External ID.",
    objectives: [
      "Let customers connect their AWS account securely via cross-account IAM role + STS AssumeRole",
      "Model the full incident lifecycle: detection → timeline → evidence → AI investigation → report",
      "Build a knowledge layer (documents → chunks → vectors in Qdrant) for retrieval-augmented investigation",
      "Keep the core API a modular monolith that can split into services later without rewrites",
    ],
    features: [
      {
        title: "Cross-account AWS integration",
        description:
          "Customers deploy a CloudFormation stack granting a least-privilege IAM role; OPSMind assumes it via STS with a unique External ID per integration — immune to the confused-deputy problem.",
      },
      {
        title: "Incident model & timeline",
        description:
          "Incidents carry severity, status, environment, AI summary, a timestamped event timeline, and typed evidence records with confidence scores.",
      },
      {
        title: "Knowledge ingestion pipeline",
        description:
          "Documents land in S3, get chunked, embedded, and stored in Qdrant; ingestion status is tracked per document in Postgres.",
      },
      {
        title: "RAG investigation service",
        description:
          "FastAPI service exposing ingest/search/investigate endpoints; investigation assembles incident context + retrieved runbooks into an evidence-cited LLM prompt returning ranked hypotheses.",
      },
      {
        title: "Org & project hierarchy",
        description:
          "Multi-tenant model: organizations → projects → environments, with role-based membership (owner/admin/member/viewer).",
      },
      {
        title: "Transactional outbox",
        description:
          "Domain events (incident created, integration synced) write to an outbox table in the same transaction as the aggregate, relayed asynchronously — no dual-write inconsistency.",
      },
    ],
    architecture: {
      summary:
        "Three deployables sharing one Postgres: a Go modular monolith (Gin) owning all domain logic and AWS/GitHub integrations, a Python FastAPI service owning the RAG/LLM pipeline, and a Next.js frontend. Local dev runs the full stack on docker-compose (Postgres, Redis, Qdrant, LocalStack S3, MailHog).",
      layers: [
        { name: "Web", items: ["Next.js 15 + TypeScript", "TanStack Query", "Tailwind", "Auth-protected app shell"] },
        { name: "API (Go)", items: ["Gin modular monolith", "pgx/v5 + sqlc-style queries", "Internal packages: auth, org, project, incident, awsintegration, knowledge, analytics, events"] },
        { name: "AI (Python)", items: ["FastAPI", "LangChain", "Qdrant vector store", "Chunking + embeddings pipeline", "Investigation orchestrator"] },
        { name: "Data", items: ["PostgreSQL (system of record)", "Redis (cache/queues)", "Qdrant (vectors)", "S3/MinIO (documents)", "Outbox + audit tables"] },
        { name: "AWS edge", items: ["CloudFormation customer stack", "STS AssumeRole + External ID", "CloudWatch metrics/logs collectors"] },
      ],
    },
    challenges: [
      {
        title: "AWS credential isolation",
        detail:
          "The naive approach — storing customer keys or using ambient credentials — is both insecure and un-auditable. Designed the integration around IAM role assumption: temp credentials are fetched per-call via STS, scoped to one integration, and never persisted. Ambient credential fallback is explicitly forbidden in AGENTS.md and code review.",
      },
      {
        title: "Schema design for incidents before features",
        detail:
          "Incident investigation needs joins across alerts, deploys, metrics, logs, and knowledge — so the data model was designed first: incident_timeline, incident_evidence (typed, with confidence), deployments, collected_metrics/logs (partition-ready), all hanging off project/environment.",
      },
      {
        title: "Monolith vs. microservices timing",
        detail:
          "The domain will eventually need separate scaling for ingestion, AI, and API — but premature splitting slows iteration. Chose a modular monolith (Go internal packages with clear boundaries) plus a genuinely separate AI service, since the Python/RAG stack has different scaling and dependency characteristics anyway.",
      },
      {
        title: "Outbox instead of dual writes",
        detail:
          "Incident creation must eventually notify the AI service, but a direct HTTP call inside the DB transaction couples availability. The outbox pattern writes the event atomically with the aggregate; a relay publishes asynchronously.",
      },
    ],
    decisions: [
      {
        title: "Cross-account IAM role + External ID over stored keys",
        detail:
          "Customers never hand over long-lived credentials. AssumeRole with a unique External ID per integration prevents confused-deputy attacks and gives per-customer audit trails in CloudTrail.",
      },
      {
        title: "Go for the core API, Python for AI",
        detail:
          "The API is CRUD + integration glue — Go's concurrency model and single-binary deploy fit perfectly. The RAG/LLM ecosystem lives in Python, so it gets its own FastAPI service rather than forcing LangChain into Go.",
      },
      {
        title: "Evidence as first-class data",
        detail:
          "incident_evidence is a table, not a prompt afterthought — every AI claim must reference typed evidence with a confidence score. This makes hallucination measurable and postmortems auditable.",
      },
      {
        title: "Partition-ready metrics/logs tables",
        detail:
          "collected_metrics and collected_logs are designed for monthly partitioning on recorded_at/occurred_at — noted in migrations now, applied when volume demands it.",
      },
    ],
    database: {
      summary:
        "PostgreSQL is the system of record: tenancy (orgs/members), projects/environments, AWS & GitHub integrations, incidents with timeline/evidence, knowledge documents/chunks, collected telemetry, deployments, outbox events, and an append-only audit log.",
      entities: [
        { name: "organizations / members", fields: ["id", "slug", "role (owner/admin/member/viewer)"] },
        { name: "projects / environments", fields: ["id", "org_id", "name", "aws_region"] },
        { name: "aws_integrations", fields: ["account_id", "iam_role_arn", "external_id", "status", "last_sync_at"] },
        { name: "incidents", fields: ["severity", "status", "detected_at", "ai_summary", "environment_id"] },
        { name: "incident_timeline / evidence", fields: ["occurred_at", "event_type", "payload", "confidence"] },
        { name: "knowledge_documents / chunks", fields: ["source_type", "s3_key", "status", "chunk_index"] },
        { name: "collected_metrics / logs", fields: ["metric_name", "dimensions", "value", "log_group", "parsed_fields"] },
        { name: "outbox_events / audit_logs", fields: ["aggregate", "event_type", "payload", "action"] },
      ],
    },
    results: [
      "Complete data model + migrations covering tenancy, integrations, incidents, knowledge, and telemetry",
      "Go API with auth (JWT), org/project/environment CRUD, and AWS credential provider implementing AssumeRole + External ID",
      "Python AI service with FastAPI endpoints for ingest, search, and investigate; RAG modules for chunking, embeddings, Qdrant storage, and retrieval",
      "Next.js frontend scaffolded with auth-protected app shell and shared UI components",
      "Local dev stack reproducible via docker-compose (Postgres, Redis, Qdrant, LocalStack, MailHog)",
    ],
    lessons: [
      "Security architecture is a design-time decision — retrofitting cross-account AWS access is painful; designing it in from day one shaped the whole schema (external_id as a first-class column).",
      "The outbox pattern is cheap to add early and expensive to retrofit — domain events were modeled before any consumer existed.",
      "Splitting by language ecosystem (Go API / Python AI) is a legitimate service boundary even inside one product.",
      "AI features need evidence modeled in the database first; you can't audit citations that were never stored.",
    ],
    accent: "#354CCC",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function featuredProjects() {
  return projects.filter((p) => p.featured);
}
