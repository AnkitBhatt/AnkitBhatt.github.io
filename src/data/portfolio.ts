export const profile = {
  name: "Ankit Bhatt",
  initials: "AB",
  primaryTitle: "Solutions Architect & Engineering Lead",
  secondaryTitle: "Distributed Systems • High-Scale Commerce • Technical Leadership",
  location: "Gujarat / Pune (Remote), India",
  experienceYears: "8+ Years",
  email: "ankitbhatt5597@gmail.com",
  phone: "+91 942 970 5450",
  github: "https://github.com/AnkitBhatt",
  linkedin: "https://linkedin.com/in/geniusankit",
  resumePdfPath: "/Ankit_Bhatt_Resume_2026.pdf",
  summary:
    "Full-stack architect and engineering leader with 8+ years of experience designing high-throughput distributed platforms, resilient API middleware, and cloud-native web applications. Experienced in leading a 7-member engineering pod alongside Enterprise, Solution, and Technical Architects to deliver multi-country commerce systems sustaining 1M+ requests/hour under 350ms latency.",
};

export const heroMetrics = [
  {
    value: "1M+ Req/Hr",
    label: "Peak BFCM Traffic",
    detail: "Multi-country e-commerce loyalty platform",
  },
  {
    value: "< 350 ms",
    label: "End-to-End Latency",
    detail: "Dual-tier Apollo GraphQL + Redis caching",
  },
  {
    value: "7 Engineers",
    label: "Squad Leadership",
    detail: "Pod lead collaborating with EA, SA & TA",
  },
  {
    value: "v1 → v3",
    label: "Zero-to-One Evolution",
    detail: "Greenfield loyalty, CDP & banking integrations",
  },
];

export const architectureNodes = [
  {
    id: "clients",
    title: "Multi-Country Storefronts",
    tag: "Edge / Web & Mobile",
    latency: "~15ms",
    summary: "Consumer web & mobile clients across multiple international regions querying loyalty balances, tier perks, and personalized offers.",
    decisions: [
      "Persisted GraphQL queries to minimize payload overhead during Black Friday / Cyber Monday surges.",
      "Graceful UI fallback states ensuring checkout never blocks if downstream marketing APIs degrade.",
    ],
  },
  {
    id: "graphql",
    title: "Apollo GraphQL Gateway",
    tag: "Middleware & Federation",
    latency: "~25ms (Cache Hit)",
    summary: "Core orchestration layer decoupling consumer storefronts from third-party Customer Data Platforms (CDP) and banking APIs.",
    decisions: [
      "Layer-1 Apollo Server response caching with fine-grained cache-control hints per customer segment.",
      "Normalized schema design allowing v1, v2, and v3 loyalty rules to coexist without breaking clients.",
    ],
  },
  {
    id: "redis",
    title: "Distributed Redis Cache",
    tag: "Layer-2 In-Memory Store",
    latency: "< 5ms",
    summary: "High-throughput distributed cache absorbing read spikes and shielding downstream partners from redundant adjudication calls.",
    decisions: [
      "Dual-tier caching strategy cut external 100ms third-party API round-trips during 1M req/hr peaks.",
      "Event-driven cache invalidation triggered immediately on point accrual, redemption, or subscription upgrades.",
    ],
  },
  {
    id: "integrations",
    title: "CDP, Subscriptions & Banking",
    tag: "External Adjudication (~100ms)",
    latency: "~100ms External SLA",
    summary: "Compliance rule engine, marketing campaign adjudication, pet subscription perks, and co-branded bank point exchange.",
    decisions: [
      "Strict timeout budgets, circuit breakers, and retry policies around 100ms external partner endpoints.",
      "Idempotent transaction ledger synchronization for bi-directional bank loyalty point transfers.",
    ],
  },
];

export const coreDomains = [
  {
    number: "01",
    title: "Distributed Systems & API Architecture",
    description:
      "Designing versioned GraphQL gateways, REST microservices, and event-driven middleware built for high concurrency and strict latency SLAs.",
    tags: ["GraphQL (Apollo)", "Node.js", "Go (Gin)", "REST", "Kafka"],
  },
  {
    number: "02",
    title: "High-Throughput Caching & Performance",
    description:
      "Multi-tier caching topologies combining application-level GraphQL caching with distributed Redis clusters to eliminate upstream bottlenecks.",
    tags: ["Redis", "Apollo Caching", "Query Optimization", "SLA Tuning"],
  },
  {
    number: "03",
    title: "Cloud Infrastructure & DevOps",
    description:
      "Architecting resilient AWS workloads, hardened non-root Docker containers, reverse proxies, and automated off-site disaster recovery.",
    tags: ["AWS (EC2, S3, Lambda, RDS)", "Docker", "Caddy", "CI/CD", "Restic"],
  },
  {
    number: "04",
    title: "Engineering Leadership & Delivery",
    description:
      "Leading a 7-member engineering pod, partnering with Enterprise/Solution/Technical Architects, driving code reviews, and owning sprint execution.",
    tags: ["Team Lead (7 Devs)", "Architecture Alignment", "Agile/Scrum", "Mentoring"],
  },
  {
    number: "05",
    title: "Full-Stack Product Engineering",
    description:
      "End-to-end delivery from relational/NoSQL data modeling to responsive SPAs with RBAC, real-time scanning, and operational analytics.",
    tags: ["React.js", "TypeScript", "SvelteKit 5", "Python (Django/Flask)"],
  },
  {
    number: "06",
    title: "Data Persistence & Migrations",
    description:
      "Schema design, zero-downtime migrations, and audit-ready storage across SQL, NoSQL, and embedded single-binary databases.",
    tags: ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB", "SQLite (Goose)"],
  },
];

export const caseStudies = [
  {
    id: "loyalty-platform",
    badge: "Enterprise Production • Systems Plus",
    title: "Multi-Country E-Commerce Loyalty & Rewards Engine (v1 → v3)",
    subtitle:
      "Greenfield backend middleware sustaining 1M+ requests/hour at <350ms during Black Friday & Cyber Monday.",
    role: "Team Lead & Senior Software Engineer (7-Member Pod)",
    metrics: ["1M+ Req/Hr BFCM Peak", "< 350ms Response SLA", "v1 → v3 Multi-Release", "7-Dev Pod Led"],
    stack: ["Node.js", "Apollo GraphQL", "Redis", "Python", "AWS", "REST/GraphQL"],
    problem:
      "A major US-headquartered pet e-commerce enterprise needed a centralized loyalty platform capable of evolving from basic points accrual (v1) to third-party Customer Data Platform (CDP) campaign adjudication (v2), subscription tier benefits, and co-branded bank point exchanges (v3)—all while surviving extreme seasonal traffic spikes.",
    architecture: [
      "Pioneered the service architecture from initial discovery alongside Enterprise, Solution, and Technical Architects.",
      "Engineered a two-tier caching pipeline (Apollo GraphQL Server Cache + Redis) to absorb read bursts and offset ~100ms external third-party API latency.",
      "Built resilient middleware orchestrating compliance rules, dynamic marketing campaigns, subscription perks (free expedited shipping, multiplier rewards), and banking partner data syncs.",
      "Delivered Python-based client integration modules and led sprint planning, PR reviews, and release cutovers for a 7-engineer team.",
    ],
    outcome:
      "Sustained 1,000,000+ requests/hour across multiple countries during peak BFCM traffic with sub-350ms end-to-end latency and zero critical downtime.",
  },
  {
    id: "vimpack-inventory",
    badge: "End-to-End Architecture • Personal Venture",
    title: "VimPack Inventory — Single-Binary Paper-Reel Operations System",
    subtitle:
      "Production inventory, supplier challan, and shop-floor barcode/QR tracking platform built for zero-ops reliability.",
    role: "Sole Architect & Full-Stack Developer",
    metrics: ["Single-Binary Deploy", "RBAC + Audit Trails", "Encrypted B2 Backups", "Cross-Platform"],
    stack: ["Go (Gin)", "SvelteKit 5", "TypeScript", "SQLite (Goose)", "Docker", "Caddy", "Restic"],
    problem:
      "Industrial paper-reel operations require exact traceability from supplier challans to partial/full shop-floor consumption, dead-stock visibility, and strict role separation—without expensive cloud server overhead.",
    architecture: [
      "Built a Go (Gin) REST API and SvelteKit 5 (TypeScript) SPA, embedding the compiled frontend directly into the Go binary for single-artifact deployment.",
      "Designed a normalized SQLite schema with Goose migrations (pure-Go modernc.org/sqlite) supporting full inventory lifecycle traceability and immutable audit logs.",
      "Implemented JWT authentication and granular Role-Based Access Control (admin, manager, operator) alongside live camera barcode/QR scanning (@zxing/browser) and label generation.",
      "Hardened deployment with non-root Docker containers behind Caddy, automated encrypted Restic backups to Backblaze B2 with restore drills, and a portable Windows service bundle.",
    ],
    outcome:
      "Eliminated manual stock reconciliation errors on the shop floor while providing automated off-site disaster recovery and sub-millisecond local query execution.",
  },
];

export const experienceTimeline = [
  {
    period: "Jan 2025 – Present",
    role: "Senior Software Engineer & Team Lead",
    company: "Systems Plus",
    location: "Pune, Maharashtra (Remote)",
    highlights: [
      "Lead a 7-member engineering pod, partnering directly with Enterprise, Solution, and Technical Architects to take a global pet e-commerce loyalty platform from blank-slate discovery through v1, v2, and v3 releases.",
      "Architected dual-layer Apollo GraphQL + Redis caching, sustaining 1M+ requests/hour under 350ms latency during Black Friday & Cyber Monday despite ~100ms external API dependencies.",
      "Built secure middleware integrating third-party CDP campaign adjudication, pet subscription reward tiers, banking partner loyalty exchanges, and Python client modules.",
    ],
  },
  {
    period: "Jun 2022 – Dec 2024",
    role: "Senior Software Engineer",
    company: "Globant",
    location: "Pune, Maharashtra",
    highlights: [
      "Led frontend (React.js) and backend (Node.js) architecture for high-traffic enterprise web applications, cutting page load times by 30%.",
      "Delivered 5+ major cross-functional product features ahead of schedule, earning the Globant Team Player Award (March 2023).",
      "Optimized SQL/NoSQL data access and serverless AWS Lambda pipelines, reducing server infrastructure costs by 15% and improving query latency by 25%.",
    ],
  },
  {
    period: "Mar 2019 – May 2022",
    role: "Software Engineer",
    company: "Tata Consultancy Services (TCS)",
    location: "Ahmedabad, Gujarat",
    highlights: [
      "Modernized legacy enterprise platforms onto React.js and Node.js, reducing page load latency by 25% and lifting user satisfaction by 20%.",
      "Instituted rigorous Git code-review standards across engineering squads, earning Employee of the Month (March 2021).",
    ],
  },
  {
    period: "Jun 2018 – Feb 2019",
    role: "Junior Software Engineer",
    company: "Maven Vista Technologies",
    location: "Ahmedabad, Gujarat",
    highlights: [
      "Developed an end-to-end procurement web application using React.js and Redux Saga, boosting user engagement by 40%.",
    ],
  },
];

export const credentials = {
  education: {
    degree: "Bachelor of Engineering in Information Technology",
    institution: "Government Engineering College, Gandhinagar (GTU)",
    period: "Aug 2014 – May 2018",
  },
  certifications: [
    "Google Cloud Digital Leader (October 2024)",
  ],
  awards: [
    "Team Player Award — Globant (March 2023)",
    "Employee of the Month — Tata Consultancy Services (March 2021)",
  ],
};
