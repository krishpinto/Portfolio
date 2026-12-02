import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "letterstack",
    title: "LetterStack",
    period: {
      start: "05.2026",
    },
    link: "https://letterstack.site/",
    logo: "/images/projects/letterstack.png",
    cover: "/images/projects/letterstack-cover.webp",
    logoColor: "#6C5CD6",
    skills: [
      "Next.js",
      "TypeScript",
      "AWS SES",
      "AWS SNS",
      "QStash",
      "PostgreSQL",
      "Drizzle",
    ],
    description: `Multi-tenant email campaign platform on AWS, live with paying clients.
- Block editor that compiles to email-safe HTML, sent through Amazon SES.
- Send pipeline fans batches out to signature-verified workers, idempotent under retry and paced to the SES send-rate limit.
- SES configuration set → SNS → webhook feeds a global suppression list that every later send checks.
- 200,000+ emails sent to date.`,
    badges: [{ label: "Live Clients", type: "achievement" }],
    note: "paying clients",
  },
  {
    id: "artemis-cli",
    title: "Artemis CLI",
    period: {
      start: "04.2025",
    },
    links: [
      { label: "GitHub", url: "https://github.com/krishpinto/artemis-cli" },
      { label: "npm", url: "https://www.npmjs.com/package/artemis-cli" },
    ],
    copyCommand: "npx artemis-cli",
    badges: [
      { label: "2,000+ npm downloads", type: "achievement" },
      { label: "Artemis Cloud — Coming Soon", type: "soon" },
    ],
    note: "2k+ downloads",
    skills: [
      "Kubernetes",
      "TypeScript",
      "Node.js",
      "Ink",
      "Docker",
      "Next.js",
      "npm",
    ],
    description: `One command deploys a full local dev stack to Kubernetes, with no YAML to write.
- Provisions up to 8 services through the Kubernetes API: Postgres, Redis, MongoDB, MySQL, MinIO, Prometheus, Grafana and RabbitMQ.
- Interactive terminal UI to pick services, deployed in parallel. Re-deploys are idempotent.
- Prints working connection strings when it finishes, and ships a web dashboard for what's running.`,
    isActive: true,
  },
  {
    id: "Grasp",
    title: "Grasp",
    period: {
      start: "06.2026",
    },
    links: [{ label: "GitHub", url: "https://github.com/krishpinto/engram" }],
    skills: [
      "Rust",
      "Tauri",
      "React",
      "TypeScript",
      "SQLite",
      "candle",
      "three.js",
      "MCP",
    ],
    description: `Passive, local, zero-API memory for AI coding agents — with a 3D desktop app to visualise it.
- Watches Claude Code transcripts and extracts meaningful moments (decisions, file changes, error fixes) — the agent never participates in the write path.
- On-device semantic embeddings via candle (all-MiniLM-L6-v2, 384-dim) — no cloud, no API keys, ever.
- Hybrid search: BM25 keyword + cosine semantic, fused with Reciprocal Rank Fusion.
- 3D memory graph (react-force-graph-3d + three.js) — orbit, zoom, and fly through a project's decision history.
- Secret redaction before storage; dual persistence to SQLite + human-readable Markdown.
- Ships an MCP server so any MCP-capable agent can recall memory automatically.`,
  },
]
