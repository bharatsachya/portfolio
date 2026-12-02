import { Github, Linkedin, Mail } from "lucide-react";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";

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

function Hero() {
  return (
    <section className="hero-wrap" id="about" aria-labelledby="about-heading">
      <div className="hero-text">
        <h1 id="about-heading">Hello, I am Lovanshu Garg</h1>
        <p className="hero-tagline">
          I build AI agents that work with construction documents, accounting data, and large codebases.
          At <strong>Trao</strong>, I build LangGraph workflows that check bills of quantities
          and link clarification queries back to their sources.
        </p>
        <a className="link hero-action" href="#experience">
          View Experience
        </a>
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
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ExperienceSection />
      <ProjectsSection />

      <section className="section-block" aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <p>
          I hold a B.E. in Computer Engineering from J.C. Bose University (<strong>CGPA 8.2</strong>).
          I completed DeepLearning.AI&apos;s Agentic AI course with Andrew Ng, solved over
          500 problems on LeetCode, and had pull requests merged during Hacktoberfest.
        </p>
      </section>

      <section className="section-block" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Let&apos;s Connect</h2>
        <p>
          Reach me at <a className="link" href={LINKS.email}>{EMAIL}</a> or on{" "}
          <a className="link" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>.
        </p>
      </section>

      <footer className="site-footer">
        <span>© 2026 Lovanshu Garg</span>
        <span>Gurugram, India</span>
      </footer>
    </>
  );
}
