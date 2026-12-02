const PROJECTS = [
  {
    title: "quiz-axi",
    featured: true,
    stack: "Node.js, Git Hooks, Husky",
    body:
      "Can you explain the code your agent wrote? quiz-axi turns the diff into a short review quiz. Change the diff after passing and the next push requires a fresh review.",
    code: "https://github.com/bharatsachya/quiz-axi",
  },
  {
    title: "CalebX",
    featured: true,
    stack: "TypeScript, GraphRAG, HelixDB, Ollama",
    body:
      "CalebX suggests introductions through shared connections. People choose whether they can be suggested to others, and the bot reports if a deletion request only succeeds in some of its data stores.",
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

export function ProjectsSection() {
  return (
    <section className="section-block" id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Projects</h2>
      <div className="cards-grid">
        {PROJECTS.map((project) => (
          <article
            className={project.featured ? "card-item card-featured" : "card-item"}
            key={project.title}
          >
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
    </section>
  );
}
