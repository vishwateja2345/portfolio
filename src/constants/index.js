// Copy here is checked against each project's repository. Figures for the featured six match the resume.
// category: "ai" | "fullstack" | "systems". Projects without a screenshot use `cover` for a text cover.
export const myProjects = [
  {
    id: "au-retrieval-agent",
    featured: true,
    category: "ai",
    title: "AU Retrieval Agent",
    tagline: "Multilingual source-grounded banking assistant",
    badge: "AUreka Hackathon 2026 Finalist",
    description:
      "A RAG assistant that answers banking questions by text or voice in 13 languages, using 7,669 crawled pages of AU Small Finance Bank's site and citing its sources. I was the primary engineer on a team of four.",
    highlights: [
      "Answers rate, charge, and loan questions with cited sources",
      "Hybrid BM25 and vector search with reranking",
      "A claim gate checks every number, and the assistant abstains when evidence is missing or stale",
      "81.9% hit@5 on the LLM-off dev split of a 619-item benchmark",
      "Deployed on AWS with OIDC, automatic rollback, and CloudWatch alarms",
      "15-area admin console with live logs",
    ],
    techStack: ["Python", "FastAPI", "PostgreSQL", "Redis", "TypeScript", "React", "Playwright", "AWS", "OpenTofu"],
    href: { live: "https://auraznt.duckdns.org/" },
    image: "/assets/projects/au-retrieval-agent.webp",
  },
  {
    id: "metronome",
    featured: true,
    category: "systems",
    title: "Metronome",
    tagline: "Prometheus-compatible time-series database",
    badge: "Rust",
    description:
      "A single-node time-series database written in Rust. It ingests 5M+ samples per second over HTTP, answers a subset of PromQL, and lost none of 12M+ acknowledged samples in a crash test.",
    highlights: [
      "PromQL results match Prometheus 3.16.0 on a shared fixture",
      "Gorilla-style compression makes jittered gauges 4.9x smaller than raw",
      "Sorted posting-list index makes exact label lookups over 600x faster than a scan at 100K series",
      "CRC32-framed write-ahead log, fuzzy snapshots, and torn-tail repair for crash recovery",
      "100+ automated tests, including property-based tests",
    ],
    techStack: ["Rust", "Tokio", "Axum", "Serde", "proptest", "PromQL", "Go"],
    href: { github: "https://github.com/vishwateja2345/Metronome" },
    cover: { stat: "5M+", label: "samples per second over HTTP" },
  },
  {
    id: "flagdeck",
    featured: true,
    category: "fullstack",
    title: "FlagDeck",
    tagline: "Feature flag management platform",
    badge: "Java 21 and Spring Boot 3.4",
    description:
      "A LaunchDarkly-inspired platform for boolean and multivariate flags, with separate development, staging, and production configurations, targeted rollouts, and one-click rollback.",
    highlights: [
      "Reusable audience segments and ordered targeting rules",
      "Percentage rollouts with a stable per-user hash, so a user always gets the same variation",
      "Production changes need a second person's approval; requesters cannot approve their own",
      "Experiment metrics with a two-proportion z-test",
      "Full change history with one-click rollback",
      "JWT authentication and BCrypt password hashing",
    ],
    techStack: ["Java 21", "Spring Boot", "Spring Data MongoDB", "React 19", "MongoDB", "JWT", "Gradle", "Vite"],
    href: { github: "https://github.com/vishwateja2345/LaunchDarkly-inspired-Feature-Control-App" },
    cover: { stat: "3", label: "environments, one approval gate" },
  },
  {
    id: "oreon",
    featured: true,
    category: "ai",
    title: "OREON",
    tagline: "Maintenance decision-support platform",
    badge: "Tata Steel AI Hackathon, #1 in Round 1",
    description:
      "A six-agent LangGraph platform with 8 deterministic engines that diagnoses equipment faults and recommends fixes across 25+ simulated steel-plant assets. The engines make the decisions; the LLM explains them.",
    highlights: [
      "RandomForest remaining-useful-life forecasts with 80% confidence bounds",
      "Hybrid RAG (dense plus BM25, fused with Reciprocal Rank Fusion) over manuals, SOPs, and incident history",
      "NetworkX plant graph that traces the downstream impact of a failure",
      "Evidence cards that show what each recommendation is based on",
      "Live telemetry over server-sent events and a Three.js 3D plant view",
    ],
    techStack: ["LangGraph", "FastAPI", "PostgreSQL", "ChromaDB", "NetworkX", "scikit-learn", "React", "Three.js", "Docker"],
    href: {
      live: "https://oreon.vercel.app",
      github: "https://github.com/vishwateja2345/oreon-tata-AI-hackathon",
    },
    image: "/assets/projects/oreon.webp",
  },
  {
    id: "graphlens",
    featured: true,
    category: "ai",
    title: "GraphLens AI",
    tagline: "Graph-based data query system",
    description:
      "A data explorer that uses LLMs (Groq, with Gemini as fallback) to turn plain-English questions into PostgreSQL queries, then shows 5K+ order, delivery, and payment records as connected graphs.",
    highlights: [
      "SQL generation grounded in the live database schema",
      "SELECT-only guardrails that reached 92% query accuracy and cut invalid SQL by 35%",
      "A failed query is sent back to the LLM with its error for one retry",
      "Table and column checks before any query runs",
      "Results shown as a summary, a table, and an interactive React Flow graph",
    ],
    techStack: ["Python", "FastAPI", "PostgreSQL", "Groq", "Gemini", "React", "React Flow"],
    href: {
      live: "https://dodge-wheat-eight.vercel.app/",
      github: "https://github.com/vishwateja2345/GraphQuery",
    },
    image: "/assets/projects/graphlens.webp",
  },
  {
    id: "connectfy",
    featured: true,
    category: "fullstack",
    title: "Connectfy",
    tagline: "Real-time language-exchange app",
    badge: "200+ GitHub Stars",
    description:
      "A full-stack language-exchange platform where users find partners, manage friend requests, chat in real time, and join group video calls with screen sharing and recording.",
    highlights: [
      "Express and MongoDB REST API",
      "BCrypt password hashing and JWT cookies",
      "Stream chat and video SDKs, with tokens issued by the server so the API secret stays off the client",
      "32 themes, with the user's choice saved",
    ],
    techStack: ["React 19", "Node.js", "Express", "MongoDB", "Stream SDK", "TanStack Query", "Zustand", "Tailwind CSS"],
    href: {
      live: "https://connectfy-fty3.onrender.com/",
      github: "https://github.com/vishwateja2345/connectfy",
    },
    image: "/assets/projects/connectfy.webp",
  },
  {
    id: "krikbuzz-live",
    category: "fullstack",
    title: "Krikbuzz Live",
    tagline: "Live cricket scores, predictions and chat",
    description:
      "Follow a simulated T20 ball by ball, predict the next over, chat, and ask questions about the match by text or voice.",
    highlights: [
      "WebSocket feed that replays every missed ball, in order, after a reconnect",
      "Scoreboard derived from the stored balls, with the same logic on server and browser",
      "Match answers computed from stored data; questions the data cannot answer are refused",
      "Redis pub/sub keeps several server instances in sync",
      "Installable app with an offline scorecard and wicket notifications",
    ],
    techStack: ["TypeScript", "Fastify", "WebSocket", "PostgreSQL", "Redis", "React 19", "PWA", "Docker"],
    href: {
      live: "https://krikbuzz-live-2345.onrender.com/",
      github: "https://github.com/vishwateja2345/Krikbuzz-Live",
    },
    image: "/assets/projects/krikbuzz-live.webp",
  },
  {
    id: "mailivox",
    category: "fullstack",
    title: "Mailivox",
    tagline: "Self-hosted outreach platform",
    description:
      "Finds a company's email pattern, checks addresses over SMTP, drafts personalised emails with Gemini, and stops follow-ups once someone replies.",
    highlights: [
      "Company domain discovery from several sources, including MX records",
      "8-layer email validation, from syntax and MX checks to SMTP and bounce history",
      "Follow-ups that stay in the same email thread and cancel on reply",
      "Delivery and bounce tracking through Resend webhooks",
      "Chrome extension (Manifest V3) for capturing leads",
    ],
    techStack: ["React 19", "Express 5", "Prisma", "PostgreSQL", "Gemini", "Resend", "Chrome Extension"],
    href: {
      live: "https://mailivox.vercel.app/",
      github: "https://github.com/vishwateja2345/Mailivox",
    },
    image: "/assets/projects/mailivox.webp",
  },
  {
    id: "ticket-booking",
    category: "fullstack",
    title: "Ticket Booking System",
    tagline: "Seat booking without double-booking",
    description:
      "An event booking app with a visual seat map. A Redis lock per seat stops two people from booking the same one.",
    highlights: [
      "Per-seat Redis distributed lock around every booking",
      "Seat map that shows available, booked, and selected seats",
      "Celery sends confirmation emails in the background",
      "Admin pages for events, users, and reports",
      "JWT authentication",
    ],
    techStack: ["FastAPI", "PostgreSQL", "Redis", "Celery", "React", "Docker"],
    href: {
      live: "https://ticker-booking-app.vercel.app/",
      github: "https://github.com/vishwateja2345/ticker-booking-app",
    },
    cover: { stat: "1 seat", label: "one lock, one booking" },
  },
  {
    id: "airport-pooling",
    category: "systems",
    title: "Airport Ride Pooling",
    tagline: "Shared-cab matching backend",
    description:
      "A FastAPI service that groups airport passengers into shared cabs by distance, seats, luggage, and how much detour each person will accept.",
    highlights: [
      "Haversine distance matching with a detour limit per passenger",
      "Redis lock plus SELECT ... FOR UPDATE SKIP LOCKED for safe concurrent assignment",
      "Price drops as the cab fills up",
      "Alembic migrations and tests for pooling, pricing, and ride creation",
    ],
    techStack: ["Python", "FastAPI", "PostgreSQL", "Redis", "SQLAlchemy", "Docker"],
    href: { github: "https://github.com/vishwateja2345/Smart-Airport-Ride-Pooling-Backend" },
    cover: { stat: "Pool", label: "seats, luggage, and detour limits" },
  },
  {
    id: "resume-matcher",
    category: "fullstack",
    title: "Resume Matcher",
    tagline: "Rule-based resume and job matching",
    description:
      "Compares a resume with a job description and shows which skills match. It uses text matching, not an LLM, so the same input always gives the same score.",
    highlights: [
      "PDF upload or pasted text",
      "Skill extraction with synonyms, stemming, and string similarity",
      "Match score with a skill-by-skill breakdown",
      "Past analyses saved in PostgreSQL",
    ],
    techStack: ["React", "Node.js", "Express", "PostgreSQL", "natural", "Tailwind CSS"],
    href: {
      live: "https://hidani-tech-resume-ats.vercel.app/",
      github: "https://github.com/vishwateja2345/Resume-ATS",
    },
    image: "/assets/projects/resume-matcher.webp",
  },
  {
    id: "rag-document-qa",
    category: "ai",
    title: "RAG Document Q&A",
    tagline: "Ask questions about your PDFs",
    description:
      "Upload PDFs, ask a question, and get an answer drawn from the most relevant passages, with those passages shown as sources.",
    highlights: [
      "Overlapping text chunks embedded with Sentence Transformers",
      "FAISS vector search, saved to disk between runs",
      "Prompt that limits answers to the retrieved text",
      "Works with any OpenAI-compatible API",
    ],
    techStack: ["Python", "FastAPI", "FAISS", "Sentence Transformers", "OpenAI API"],
    href: { github: "https://github.com/vishwateja2345/RAG-Document-Q-A" },
    cover: { stat: "PDF", label: "in, sourced answers out" },
  },
];

export const mySocials = [
  { name: "GitHub", href: "https://github.com/vishwateja2345", icon: "/assets/logos/github.svg" },
  { name: "LinkedIn", href: "https://linkedin.com/in/vishwateja2345", icon: "/assets/socials/linkedIn.svg" },
  { name: "Instagram", href: "https://instagram.com/_vishwateja", icon: "/assets/socials/instagram.svg" },
];

export const reviews = [
  {
    name: "Jack",
    username: "@jack",
    body: "I've never seen anything like this before. It's amazing. I love it.",
    img: "https://robohash.org/jack",
  },
  {
    name: "Jill",
    username: "@jill",
    body: "I don't know what to say. I'm speechless. This is amazing.",
    img: "https://robohash.org/jill",
  },
  {
    name: "John",
    username: "@john",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://robohash.org/john",
  },
  {
    name: "Alice",
    username: "@alice",
    body: "This is hands down the best thing I've experienced. Highly recommend!",
    img: "https://robohash.org/alice",
  },
  {
    name: "Bob",
    username: "@bob",
    body: "Incredible work! The attention to detail is phenomenal.",
    img: "https://robohash.org/bob",
  },
  {
    name: "Charlie",
    username: "@charlie",
    body: "This exceeded all my expectations. Absolutely stunning!",
    img: "https://robohash.org/charlie",
  },
  {
    name: "Dave",
    username: "@dave",
    body: "Simply breathtaking. The best decision I've made in a while.",
    img: "https://robohash.org/dave",
  },
  {
    name: "Eve",
    username: "@eve",
    body: "So glad I found this. It has changed the game for me.",
    img: "https://robohash.org/eve",
  },
];
