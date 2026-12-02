const EXPERIENCE = [
  {
    role: "Software Developer (Agentic AI & Backend)",
    company: "Trao",
    dates: "Sep 2026 — Present",
    highlight: <>Built Xero accounts payable, accounts receivable, and posting integrations. Fixed sync bugs, raising <strong>journal accuracy from 45% to 85%</strong> and cutting manual corrections by 50%.</>,
    points: [
      "Built a TypeScript and LangGraph agent that checks bills of quantities against rule books, drafts clarification queries, filters answered questions, and links to sources.",
      "Added LangSmith tracing and regression evaluation across 13 BOQ tabs, plus revision analysis that carries forward queries and pricing and covers 55 edge cases in tests.",
      "Improved reliability with streaming document parsing, worker recovery, and memory budgets. Added Microsoft Graph webhooks for vendor replies.",
    ],
  },
  {
    role: "AI/ML Engineer (Agentic AI & Backend)",
    company: "ByteBell",
    dates: "Aug 2025 — Sep 2026",
    highlight: <>Led the migration from Pinecone vector search to Neo4j graph retrieval, improving <strong>SWE-bench correctness by 35%</strong> and cutting retrieval tokens by about 80% versus a Claude Code baseline.</>,
    points: [
      "Built MCP tools that help developers answer a practical question before editing code: what else could this change affect? The tools trace dependencies in Neo4j and are used in a chat app and a VS Code extension.",
      "Built async TypeScript and Fastify code ingestion with worker pools and LLM-generated file summaries, processing 10,000 files in about 15 minutes.",
      "Made ingestion resumable with Redis job state, S3 per-file checkpoints, and retries for LLM timeouts. Added role-based access control across services.",
      "Shipped AI-powered PR review and code generation with OpenRouter model routing, containerized services with Docker, and validated staging releases with GitHub Actions.",
    ],
  },
  {
    role: "Software Trainee",
    company: "Cadence Design Systems",
    dates: "Feb 2025 — Jun 2025",
    highlight: <>Built a TF-IDF and scikit-learn failure-log classifier for support-ticket routing that reached <strong>90% accuracy</strong>.</>,
    points: [
      "Improved JavaScript cloud-monitoring dashboards.",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section className="section-block" id="experience" aria-labelledby="experience-heading">
      <h2 id="experience-heading">Experience</h2>
      <div>
        {EXPERIENCE.map((job) => (
          <article className="experience-item" key={job.company}>
            <div className="xp-header">
              <h3>{job.company}</h3>
              <div className="xp-meta">
                <span>{job.role}</span>
                <span>{job.dates}</span>
              </div>
            </div>
            <ul className="xp-bullets">
              <li>{job.highlight}</li>
              {job.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
