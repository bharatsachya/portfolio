const EXPERIENCE = [
  {
    role: "AI/ML Engineer",
    company: "ByteBell",
    dates: "Aug 2025 — Present",
    points: [
      "Architected Model Context Protocol (MCP) tool schemas and execution runtimes for enterprise coding agents.",
      "Engineered an async Fastify and Python ingestion engine with worker pools to extract AST structure from repositories.",
      "Migrated codebase retrieval from vector search to Neo4j to preserve structural relationships across large repositories.",
      "Implemented microservice retry policies, state checkpointing, and RBAC across agent backends.",
    ],
  },
  {
    role: "Software Trainee",
    company: "Cadence Design Systems",
    dates: "Feb 2025 — Jun 2025",
    points: [
      "Trained an NLP failure-prediction model (Python, scikit-learn, TF-IDF) classifying support log files to automate ticket routing.",
      "Optimized cloud monitoring dashboards in JavaScript for service metrics visualization.",
      "Developed a C++ utility for high-throughput file management across system components.",
    ],
  },
];

export default function WorkPage() {
  return (
    <section className="section-block">
      <h2 style={{ marginTop: 0 }}>Experience</h2>
      <div>
        {EXPERIENCE.map((job) => (
          <article className="experience-item" key={job.company}>
            <div className="xp-header">
              <h3>
                {job.role} <strong>at {job.company}</strong>
              </h3>
              <span className="xp-dates">{job.dates}</span>
            </div>
            <ul className="xp-bullets">
              {job.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <footer className="site-footer">
        <span>© 2026 Lovanshu Garg</span>
        <span>Gurugram, India</span>
      </footer>
    </section>
  );
}
