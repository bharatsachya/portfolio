import { Github, Linkedin, Mail } from "lucide-react";

const EMAIL = "lovanshugarg22703@gmail.com";

const LINKS = {
  github: "https://github.com/bharatsachya",
  linkedin: "https://linkedin.com/in/lovgarg",
  email: `mailto:${EMAIL}`,
  x: "https://x.com/Bharatsachya",
};

/* Lucide-matching X Icon (size 20, strokeWidth 1.5) */
function XIcon({ size = 20, strokeWidth = 1.5 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 3h3.6l5.1 6.9L18.6 3H21l-7.1 8L21 21h-3.6l-5.4-7.3L6 21H3.6l7.4-8.4L4 3Z" />
    </svg>
  );
}

/* Graph Icon for ByteBell */
function GraphIcon() {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      style={{ display: "inline-block", verticalAlign: "middle", margin: "0 4px" }}
    >
      <circle cx="12" cy="6" r="2" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />
      <path d="M12 8v4M9.5 14.5L7.5 16.5M14.5 14.5l2 2" />
    </svg>
  );
}

function Hero() {
  return (
    <div className="hero-wrap">
      <div className="hero-text">
        <h1>Hello, I am Lovanshu Garg</h1>
        <p className="hero-tagline">
          AI/ML Engineer building agentic systems and high-throughput backend infrastructure.
        </p>
        <p className="hero-building">
          Building <GraphIcon /> <strong> Building agents at ByteBell</strong>
        </p>
        <p className="hero-tagline">
          Graph networks for your codebase.
          <br />
          Find me on{" "}
          <a className="link" href="https://x.com/Bharatsachya" target="_blank" rel="noopener noreferrer">
            @Lovanshu
          </a>
        </p>
        <div className="socials-row">
          <a
            className="social-icon"
            href={LINKS.x}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X Profile"
          >
            <XIcon size={20} strokeWidth={1.5} />
          </a>
          <a className="social-icon" href={LINKS.email} aria-label="Send Email">
            <Mail size={20} strokeWidth={1.5} />
          </a>
          <a
            className="social-icon"
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={20} strokeWidth={1.5} />
          </a>
          <a
            className="social-icon"
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
          >
            <Github size={20} strokeWidth={1.5} />
          </a>
        </div>
      </div>
      <div className="hero-photo-container">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/portfiolio.jpeg"
          alt="Lovanshu Garg"
          className="hero-photo"
          width={210}
          height={260}
        />
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <section className="section-block">
      <Hero />

      <h2>About Me</h2>
      <div>
        <p>
          At <strong>ByteBell</strong>, I engineer agentic AI execution runtimes, custom
          Model Context Protocol schemas, and graph retrieval pipelines.
        </p>
        <p>
          I migrated codebase search from vector embeddings to <strong>Neo4j</strong> to
          preserve structural relationships across large repositories.
        </p>
        <p>
          Prior to this, I developed log classification models for support automation
          during my software engineering training at <strong>Cadence Design Systems</strong>.
        </p>
        <p>
          I hold a B.E. in Computer Engineering from J.C. Bose University (<strong>CGPA 8.2</strong>),
          completed Andrew Ng&apos;s Agentic AI certification, and solved over <strong>500</strong> problems
          on LeetCode.
        </p>
      </div>

      <h2>Let&apos;s Connect</h2>
      <p>
        Reach out via email at{" "}
        <a className="link" href={LINKS.email}>
          {EMAIL}
        </a>{" "}
        or connect on{" "}
        <a className="link" href={LINKS.x} target="_blank" rel="noopener noreferrer">
          X
        </a>{" "}
        and{" "}
        <a className="link" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        .
      </p>

      <footer className="site-footer">
        <span>© 2026 Lovanshu Garg</span>
        <span>Gurugram, India</span>
      </footer>
    </section>
  );
}
