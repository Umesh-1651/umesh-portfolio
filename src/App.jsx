import {
  ArrowUpRight,
  ExternalLink,
  Mail,
  Menu,
  X,
  Code2,
  BrainCircuit,
  Database,
  Cloud,
  GraduationCap,
  Award,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

const projects = [
  {
    number: "01",
    name: "DocuMind AI",
    type: "AI / RAG APPLICATION",
    description:
      "An AI-powered document intelligence tool. Upload PDFs and ask questions in natural language to get context-aware answers grounded in your documents.",
    stack: ["React", "Node.js", "Gemini API", "RAG", "Embeddings"],
    link: "https://documind-ai-jet.vercel.app/",
    label: "Live Demo",
  },
  {
    number: "02",
    name: "QueryPilot AI",
    type: "AI / DATA ANALYTICS",
    description:
      "An AI-powered data analyst that lets users upload CSV or Excel datasets, ask questions in plain English and explore insights through charts and tables.",
    stack: ["React", "Node.js", "Gemini API", "SQLite", "Recharts"],
    link: "https://querypilot-ai-sri.vercel.app/",
    label: "Live Demo",
  },
  {
    number: "03",
    name: "Assignment Similarity Detection",
    type: "NLP / DOCUMENT ANALYSIS",
    description:
      "A document similarity detection system using OCR and NLP techniques to compare assignments and calculate similarity scores.",
    stack: ["Python", "Streamlit", "NLTK", "TF-IDF", "MongoDB"],
    link: "https://asdbyshiva.streamlit.app",
    label: "Live Demo",
  },
];

const skillGroups = [
  {
    icon: BrainCircuit,
    title: "AI & Generative AI",
    skills: ["RAG", "LLMs", "Generative AI", "Prompt Engineering", "NLP", "TF-IDF", "Semantic Search"],
  },
  {
    icon: Code2,
    title: "Programming",
    skills: ["Python", "Java", "C++", "JavaScript"],
  },
  {
    icon: Code2,
    title: "Frontend & Backend",
    skills: ["HTML", "CSS", "React.js", "Node.js", "Express.js"],
  },
  {
    icon: Database,
    title: "Databases",
    skills: ["SQL", "SQLite", "MongoDB"],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    skills: ["AWS", "EC2", "S3", "IAM", "Lambda"],
  },
];

const certifications = [
  {
    name: "AWS Certified Developer – Associate",
    link: "https://lnkd.in/p/dS9d8MF5",
  },
  {
    name: "Red Hat Certified System Administrator",
    link: "https://lnkd.in/p/dDKNyrEy",
  },
  {
    name: "IT Specialist – Java",
    link: "https://lnkd.in/p/dS9d8MF5",
  },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["About", "Skills", "Projects", "Education", "Contact"];

  return (
    <header className="navbar">
      <a className="logo" href="#home" aria-label="Umesh home">U<span>.</span></a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
            {link}
          </a>
        ))}
      </nav>

      <a className="nav-cta" href="mailto:umashiva1651@gmail.com">
        Let's talk <ArrowUpRight size={15} />
      </a>
    </header>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  return (
    <div id="home" className="site-shell">
      <Navbar />

      <main>
        <section className="hero section-wrap">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot" />
              OPEN TO OPPORTUNITIES
            </div>

            <p className="hero-intro">HELLO, I'M UMESH</p>

            <h1>
              Building intelligent
              <br />
              <span>digital experiences.</span>
            </h1>

            <p className="hero-description">
              Aspiring AI Application Developer focused on building practical
              AI-powered applications with Generative AI, LLMs and full-stack
              technologies.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="button button-primary">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a href="#contact" className="button button-secondary">
                Get in touch
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/Umesh-1651" target="_blank" rel="noreferrer">
                <Code2 size={17} /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/umesh1651" target="_blank" rel="noreferrer">
                <ExternalLink size={17} /> LinkedIn
              </a>
              <a href="https://leetcode.com/u/Shivaji_01/" target="_blank" rel="noreferrer">
                <Code2 size={17} /> LeetCode
              </a>
              <a href="mailto:umashiva1651@gmail.com">
                <Mail size={17} /> Email
              </a>
            </div>
          </div>

          <div className="hero-side">
            <div className="hero-portrait-wrap">
              <div className="portrait-glow" />
              <img
                className="hero-portrait"
                src="/umesh.png"
                alt="Portrait of Umesh"
              />
              <div className="portrait-caption">
                <span>UMESH</span>
                <span>AI APPLICATION DEVELOPER</span>
              </div>
            </div>
            <div className="hero-decoration">U.</div>
          </div>

          <a className="scroll-indicator" href="#about">
            SCROLL TO EXPLORE <ChevronDown size={15} />
          </a>
        </section>

        <section id="about" className="section-wrap section-block">
          <SectionHeading
            eyebrow="01 — ABOUT ME"
            title="A little about me."
            description="Curiosity drives the way I learn, build and solve problems."
          />

          <div className="about-grid">
            <div className="about-main">
              <h3>
                I enjoy building technology that makes complex things
                <span> simpler.</span>
              </h3>
              <p>
                I'm an aspiring AI Application Developer with hands-on
                experience building AI-powered applications using LLMs, RAG,
                NLP, prompt engineering and semantic search.
              </p>
              <p>
                With a foundation in full-stack development, APIs, databases
                and AWS cloud technologies, I'm passionate about creating
                practical and scalable AI-driven solutions.
              </p>
            </div>

            <div className="about-facts">
              <div className="fact">
                <span>EDUCATION</span>
                <strong>B.Tech — Computer Science</strong>
                <small>Aditya College of Engineering and Technology</small>
              </div>
              <div className="fact">
                <span>GRADUATION</span>
                <strong>2026</strong>
              </div>
              <div className="fact">
                <span>CGPA</span>
                <strong>8.03 / 10</strong>
              </div>
              <div className="fact">
                <span>FOCUS AREAS</span>
                <strong>AI Applications · Full Stack</strong>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-wrap section-block">
          <SectionHeading
            eyebrow="02 — MY TOOLKIT"
            title="Skills & technologies."
            description="Tools and technologies I use to bring ideas to life."
          />

          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <article className="skill-card" key={group.title}>
                  <div className="skill-card-heading">
                    <Icon size={21} />
                    <h3>{group.title}</h3>
                  </div>
                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="projects" className="section-wrap section-block">
          <SectionHeading
            eyebrow="03 — SELECTED WORK"
            title="Things I've built."
            description="A few projects where I've explored AI, data and application development."
          />

          <div className="projects-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-number">{project.number}</div>
                <div className="project-content">
                  <span className="eyebrow">{project.type}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-stack">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </div>
                <div className="project-link">
                  <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>
                    <span>{project.label}</span><ExternalLink size={18} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section-wrap section-block">
          <SectionHeading
            eyebrow="04 — BACKGROUND"
            title="Education & certifications."
            description="The academic foundation and certifications behind my work."
          />

          <div className="education-grid">
            <div className="education-column">
              <h3 className="subsection-title"><GraduationCap size={20} /> Education</h3>
              <div className="timeline-item">
                <span className="timeline-date">2022 — 2026</span>
                <h4>B.Tech, Computer Science</h4>
                <p>Aditya College of Engineering and Technology</p>
                <span className="timeline-score">GPA · 8.03 / 10</span>
              </div>
              <div className="timeline-item">
                <span className="timeline-date">2020 — 2022</span>
                <h4>Intermediate (XI — XII)</h4>
                <p>Sasi Educational Institutions</p>
                <span className="timeline-score">GPA · 9.5 / 10</span>
              </div>
            </div>

            <div className="certification-column">
              <h3 className="subsection-title"><Award size={20} /> Certifications</h3>
              {certifications.map((cert, index) => (
                <a
                  className="cert-item"
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  key={cert.name}
                  aria-label={`View ${cert.name} LinkedIn post`}
                >
                  <span>0{index + 1}</span>
                  <strong>{cert.name}</strong>
                  <ExternalLink size={17} />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="section-wrap contact-inner">
            <span className="eyebrow">05 — GET IN TOUCH</span>
            <h2>Have an idea?<br /><span>Let's build something.</span></h2>
            <p>
              I'm open to opportunities, collaborations and conversations
              around AI and software development.
            </p>
            <a className="button button-primary" href="mailto:umashiva1651@gmail.com">
              Say hello <ArrowUpRight size={17} />
            </a>
            <div className="contact-details">
              <a href="mailto:umashiva1651@gmail.com">umashiva1651@gmail.com</a>
              <a href="https://www.linkedin.com/in/umesh1651" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="https://github.com/Umesh-1651" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://leetcode.com/" target="_blank" rel="noreferrer">LeetCode ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="logo" href="#home">U<span>.</span></a>
        <p>Designed & built by Umesh.</p>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
