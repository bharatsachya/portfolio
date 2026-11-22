const PROJECTS = [
  {
    title: "quiz-axi",
    stack: "Node.js, Git Hooks, Husky",
    body:
      "A Git hook that quizzes developers on AI-authored changes before a push.",
    code: "https://github.com/bharatsachya/quiz-axi",
  },
  {
    title: "CalebX",
    stack: "TypeScript, GraphRAG, HelixDB, Ollama",
    body:
      "A Telegram bot that uses GraphRAG to suggest second-degree connections with consent.",
    code: "https://github.com/bharatsachya/CalebX",
  },
  {
    title: "WiseTrader",
    stack: "PyTorch, CNN, LSTM",
    body:
      "Financial pattern detection system combining PyTorch CNN and LSTM architectures for market time-series analysis.",
    code: "https://github.com/bharatsachya/WiseTrader",
  },
  {
    title: "IamYourBot",
    stack: "Python, Vector Search, Hugging Face",
    body:
      "RAG document extraction system combining vector search and Hugging Face embeddings for querying unstructured files.",
    live: "https://iamyourbot.streamlit.app/",
    code: "https://github.com/bharatsachya/doc-image-analyzer",
  },
];

export default function ProjectsPage() {
  return (
    <section className="section-block">
      <h2 style={{ marginTop: 0 }}>Projects</h2>
      <div className="cards-grid">
        {PROJECTS.map((project) => (
          <article className="card-item" key={project.title}>
            <div className="card-top">
              <h3>{project.title}</h3>
              <div className="card-links">
                {project.live && (
                  <a
                    className="link"
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Demo
                  </a>
                )}
                {project.code && (
                  <a
                    className="link"
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
            <p className="card-tech">{project.stack}</p>
            <p>{project.body}</p>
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
