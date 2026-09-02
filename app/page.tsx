"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Bot,
  Briefcase,
  ExternalLink,
  Github,
  Home,
  LayoutGrid,
  LineChart,
  Linkedin,
  Mail,
  Network,
  ShieldCheck,
} from "lucide-react";

/* ------------------------------------------------------------------
   data — kept in sync with Lovanshu_Garg_R.pdf
   ------------------------------------------------------------------ */

const EMAIL = "lovanshugarg22703@gmail.com";

const LINKS = {
  github: "https://github.com/bharatsachya",
  linkedin: "https://linkedin.com/in/lovgarg",
  email: `mailto:${EMAIL}`,
  x: "https://x.com/Bharatsachya",
};

type Tab = "about" | "projects" | "experience";

const TABS: { id: Tab; label: string; Icon: typeof Home }[] = [
  { id: "about", label: "About", Icon: Home },
  { id: "projects", label: "Projects", Icon: LayoutGrid },
  { id: "experience", label: "Experience", Icon: Briefcase },
];

const PROJECTS = [
  {
    Icon: ShieldCheck,
    title: "Quiz-Gated Push",
    stack: "quiz-axi · Node.js, Git Hooks, Husky",
    body:
      "Your agent wrote the diff — but do you actually understand it? A pre-push hook quizzes you on your own changes, grades it live, and refuses the push until you pass. Never auto-passed.",
    code: "https://github.com/bharatsachya/quiz-axi",
  },
  {
    Icon: Network,
    title: "Persona GraphRAG",
    stack: "CalebX · TypeScript, GraphRAG, HelixDB, Ollama",
    body:
      "A local LLM listens to ordinary conversation and turns intent into graph-native PersonaChunks. GraphRAG then walks your 2nd-degree network to find people worth meeting. Consent-gated, and no forms to fill in.",
    code: "https://github.com/bharatsachya/CalebX",
  },
  {
    Icon: LineChart,
    title: "WiseTrader",
    stack: "PyTorch, CNN, LSTM",
    body:
      "CNN and LSTM models hunting for patterns in financial data. I owned the whole lifecycle — collection, feature engineering, and the evaluation that tells you when you are fooling yourself.",
    code: "https://github.com/bharatsachya/WiseTrader",
  },
  {
    Icon: Bot,
    title: "IamYourBot",
    stack: "Python, RAG, Hugging Face, Vector Search",
    body:
      "End-to-end RAG extraction — vector search plus Hugging Face embeddings, so you can interrogate a pile of messy documents and get answers that point at something real.",
    live: "https://iamyourbot.streamlit.app/",
    code: "https://github.com/bharatsachya/doc-image-analyzer",
  },
];

const EXPERIENCE = [
  {
    role: "AI/ML Engineer",
    detail: "Agentic AI & Backend",
    company: "ByteBell",
    dates: "Aug 2025 — Present",
    location: "Remote",
    points: [
      "Architected custom Model Context Protocol (MCP) tool schemas and runtime execution interfaces for ByteBell's enterprise coding agent, standardizing multi-agent workflows across conversational and in-editor surfaces.",
      "Engineered a high-throughput async Python/TypeScript Fastify ingestion engine — worker pools chunk codebases, LLMs extract AST structure, and Neo4j grounds every answer in real source.",
      "Helped migrate retrieval from Pinecone to a graph database after vector search failed to preserve large-codebase structure, measurably improving grounding on real repos.",
      "Implemented retry policies, state checkpointing and recovery, and RBAC across backend microservices, preventing partial-failure states during long-running repository agent tasks.",
      "Contributed to a VS Code extension that runs agents in-editor — PR review, code generation, spec lookup — with model routing via OpenRouter and Docker deploys.",
    ],
  },
  {
    role: "Software Trainee",
    company: "Cadence Design Systems",
    dates: "Feb 2025 — Jun 2025",
    location: "Noida, India",
    points: [
      "Built an NLP failure-prediction model (Python, scikit-learn, TF-IDF) classifying failure logs to automate ticket assignment in a live support workflow.",
      "Optimized cloud-monitoring dashboards in JavaScript across service metrics and data visualization.",
      "Developed a C++ utility for robust large-file management across system components, shipped with an agile team on Git and Perforce.",
    ],
  },
];

const ACHIEVEMENTS = [
  "DeepLearning.AI — Agentic AI (Andrew Ng): agentic design patterns, reflection, tool use, planning and multi-agent collaboration.",
  "Solved 500+ problems on LeetCode.",
  "Hacktoberfest contributor (merged PRs).",
];

/* ------------------------------------------------------------------
   pieces
   ------------------------------------------------------------------ */

function Marks() {
  return (
    <>
      <span className="reg tl" aria-hidden />
      <span className="reg tr" aria-hidden />
      <span className="reg bl" aria-hidden />
      <span className="reg br" aria-hidden />
    </>
  );
}

/* X (formerly Twitter) has no lucide glyph — drawn thin-stroke to match */
function XIcon({ size = 21 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 3h3.6l5.1 6.9L18.6 3H21l-7.1 8L21 21h-3.6l-5.4-7.3L6 21H3.6l7.4-8.4L4 3Z" />
    </svg>
  );
}

/* fixed agent-orchestration node graph */
function BackgroundGraph() {
  const nodes: [number, number][] = [
    [120, 140], [330, 90], [520, 220], [250, 330], [100, 470],
    [400, 520], [620, 430], [760, 180], [900, 320], [1080, 140],
    [1180, 400], [980, 560], [720, 660], [460, 720], [200, 660],
    [1300, 660], [860, 790], [1120, 790],
  ];
  const edges: [number, number][] = [
    [0, 1], [1, 2], [0, 3], [3, 2], [3, 4], [4, 5], [5, 6], [2, 6],
    [1, 7], [7, 8], [8, 9], [8, 10], [6, 8], [10, 11], [11, 12],
    [12, 13], [13, 14], [5, 13], [14, 4], [11, 15], [12, 16], [16, 17],
    [17, 15], [9, 10], [6, 12],
  ];

  return (
    <div className="bg-graph" aria-hidden>
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        {edges.map(([a, b], i) => (
          <line
            key={i}
            className="bg-edge"
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
          />
        ))}
        {nodes.map(([x, y], i) => (
          <rect key={i} className="bg-node" x={x - 5} y={y - 5} width={10} height={10} />
        ))}
        {/* one dashed accent path, animated via stroke-dashoffset */}
        <polyline
          className="bg-path"
          points="120,140 330,90 520,220 620,430 900,320 1180,400 980,560"
        />
        {/* one pulsing node */}
        <circle className="bg-pulse" cx={620} cy={430} r={9} />
        <rect className="bg-pulse-core" x={615} y={425} width={10} height={10} />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------
   views
   ------------------------------------------------------------------ */

function AboutView() {
  return (
    <section className="view" aria-labelledby="about-title">
      <div className="about-head">
        <div className="about-copy">
          <h1 id="about-title">
            Hello, I am <span className="name">Lovanshu Garg</span>
          </h1>
          <p className="lead">
            Agentic AI engineer, backend developer, RAG plumber, Leetcode grinder
            who loves shipping systems that reason.
          </p>
          <p className="lead building">
            Building agents at <b>ByteBell</b> on weekdays (and weekends).
          </p>

          <div className="socials">
            <a className="social" href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={21} strokeWidth={1.5} />
            </a>
            <a className="social" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={21} strokeWidth={1.5} />
            </a>
            <a className="social" href={LINKS.email} aria-label="Email">
              <Mail size={21} strokeWidth={1.5} />
            </a>
            <a className="social" href={LINKS.x} target="_blank" rel="noopener noreferrer" aria-label="X">
              <XIcon size={20} />
            </a>
          </div>
        </div>

        <div className="portrait-wrap">
          <div className="portrait frame">
            <Marks />
            <div className="portrait-inner">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/portfiolio.jpeg" alt="Lovanshu Garg" width={300} height={376} />
            </div>
          </div>
        </div>
      </div>

      <h2>About me</h2>
      <div className="prose">
        <p>
          I build <strong>agents that have to survive real users</strong>. At ByteBell
          that means being a core contributor on the enterprise coding agent — custom{" "}
          <span className="tk">MCP</span> tools over a graph architecture, LLM-driven
          ingestion that eats whole codebases, and a VS Code extension so the agents
          live where you already work.
        </p>
        <p>
          My favourite bug so far: vector search quietly shredding the structure of
          large repos. We moved retrieval onto a graph and the answers started pointing
          at real code instead of vibes. Underneath it all is{" "}
          <span className="tk">TypeScript/Fastify</span> and{" "}
          <span className="tk">Python</span>, with{" "}
          <span className="tk">Docker</span>, <span className="tk">Trigger.dev</span>{" "}
          and CI/CD so the long-running jobs can fall over and come back.
        </p>
        <p>
          Also in the toolbox, mostly because I got curious: LangChain, LlamaIndex and
          CrewAI, RAG and GraphRAG, Celery and RabbitMQ, PyTorch and scikit-learn, AWS.
        </p>
        <p>
          Off the clock I am 500+ problems deep on LeetCode (yes, still), a Hacktoberfest
          contributor, and freshly certified in agentic design patterns from Andrew
          Ng&apos;s Agentic AI course.
        </p>
      </div>

      <h2 className="connect-title">Let&apos;s connect</h2>
      <div className="prose">
        <p>
          Send me a hi at{" "}
          <a className="link" href={LINKS.email}>
            {EMAIL}
          </a>{" "}
          or on{" "}
          <a className="link" href={LINKS.x} target="_blank" rel="noopener noreferrer">
            X
          </a>{" "}
          — happy to talk agents, retrieval, why your RAG keeps lying to you, or
          whatever you are building.
        </p>
      </div>
    </section>
  );
}

function ProjectsView() {
  return (
    <section className="view" aria-labelledby="projects-title">
      <h2 id="projects-title">Cool things I&apos;ve built</h2>
      <p className="section-sub">
        A mix of production systems and things I made because I wanted them to exist.
      </p>

      <div className="cards">
        {PROJECTS.map(({ Icon, title, stack, body, live, code }) => (
          <article className="card frame" key={title}>
            <Marks />
            <div className="card-tile">
              <Icon size={22} strokeWidth={1.5} />
            </div>
            <div className="card-head">
              <h3>{title}</h3>
              <p className="card-stack">{stack}</p>
            </div>
            <p>{body}</p>
            <div className="card-foot">
              {live && (
                <a
                  className="icon-btn"
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} — open live site`}
                >
                  <ExternalLink size={16} strokeWidth={1.5} />
                </a>
              )}
              {code && (
                <a
                  className="icon-btn"
                  href={code}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} — view source on GitHub`}
                >
                  <Github size={16} strokeWidth={1.5} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ExperienceView() {
  return (
    <section className="view" aria-labelledby="experience-title">
      <h2 id="experience-title">Some of the places I&apos;ve worked.</h2>

      <div className="xp-list">
        {EXPERIENCE.map((job) => (
          <article className="xp" key={job.company}>
            <div className="xp-top">
              <h3 className="xp-role">
                {job.role}
                {job.detail ? `, ${job.detail}` : ""} <span className="co">· {job.company}</span>
              </h3>
              <p className="xp-meta">
                <span>{job.dates}</span>
                <span className="loc">{job.location}</span>
              </p>
            </div>
            <ul className="xp-points">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <hr className="rule" />

      <div className="xp-extra">
        <div>
          <h3>Education</h3>
          <p className="xp-edu">
            B.E. Computer Engineering — J.C. Bose University of Science &amp; Technology,
            YMCA
          </p>
          <p className="xp-edu-meta">CGPA 8.2 · Faridabad, India · Sep 2021 — Jun 2025</p>
        </div>
        <div>
          <h3>Achievements</h3>
          <ul className="xp-points">
            {ACHIEVEMENTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   page
   ------------------------------------------------------------------ */

const STORE_KEY = "lg.portfolio.tab";

export default function PortfolioPage() {
  const [tab, setTab] = useState<Tab>("about");

  /* restore the last view after mount so SSR and first paint stay in sync */
  useEffect(() => {
    const saved = window.localStorage.getItem(STORE_KEY);
    if (saved === "about" || saved === "projects" || saved === "experience") {
      setTab(saved);
    }
  }, []);

  const go = useCallback(
    (next: Tab) => {
      if (next === tab) return;
      window.localStorage.setItem(STORE_KEY, next);
      window.scrollTo({ top: 0, behavior: "auto" });
      setTab(next);
    },
    [tab],
  );

  return (
    <>
      <BackgroundGraph />

      <nav className="rail" aria-label="Sections">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            className="rail-btn"
            aria-current={tab === id ? "page" : undefined}
            aria-label={label}
            onClick={() => go(id)}
          >
            <Icon size={23} strokeWidth={1.5} />
            <span className="rail-label">{label}</span>
          </button>
        ))}
      </nav>

      <div className="shell">
        <main className="main">
          {tab === "about" && <AboutView key="about" />}
          {tab === "projects" && <ProjectsView key="projects" />}
          {tab === "experience" && <ExperienceView key="experience" />}
        </main>

        <footer className="foot">
          <span>© 2026 Lovanshu Garg</span>
          <span>Gurugram, India</span>
        </footer>
      </div>

      <nav className="tabbar" aria-label="Sections">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            className="tab-btn"
            aria-current={tab === id ? "page" : undefined}
            onClick={() => go(id)}
          >
            <Icon size={21} strokeWidth={1.5} />
            <span className="tab-label">{label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
