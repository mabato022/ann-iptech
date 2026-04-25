import React from "react";
import "./App.css";

const skills = [
  { name: "JavaScript", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { name: "React", link: "https://react.dev/" },
  { name: "Node.js", link: "https://nodejs.org/" },
  { name: "Python", link: "https://www.python.org/" },
  { name: "MongoDB", link: "https://www.mongodb.com/" },
  { name: "SQL", link: "https://www.w3schools.com/sql/" },
  { name: "Git", link: "https://git-scm.com/" },
];

const projects = [
  {
    title: "E-Commerce Analytics Dashboard",
    description:
      "Built a full-stack analytics dashboard to track sales performance, conversion rates, and user behavior using real-time data pipelines.",
    tech: ["React", "Node.js", "MongoDB", "Chart.js"],
    link: "https://example.com/dashboard",
  },
  {
    title: "AI Resume Analyzer",
    description:
      "Uses NLP to evaluate resumes and provide ATS optimization suggestions powered by AI models.",
    tech: ["Python", "Flask", "OpenAI API"],
    link: "https://example.com/resume-ai",
  },
  {
    title: "Social Media Scheduler",
    description:
      "A content scheduling platform that automates posts across multiple social media platforms with analytics tracking.",
    tech: ["React", "Firebase", "REST APIs"],
    link: "https://example.com/scheduler",
  },
];

const experience = [
  {
    role: "Frontend Developer",
    company: "Tech Solutions Inc.",
    period: "2023 - Present",
    details:
      "Built reusable UI components and improved frontend performance by 35% through optimization techniques.",
  },
  {
    role: "Full Stack Intern",
    company: "Startup Hub",
    period: "2022 - 2023",
    details:
      "Developed REST APIs and integrated frontend systems with backend services.",
  },
];

function App() {
  return (
    <div className="container">

      {/* NAV */}
      <nav className="nav">
        <h2 className="logo">Mary Ann Bato</h2>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <h1>Hi, I'm Mary Ann Bato</h1>
        <p>Full Stack Developer | Building scalable web applications</p>

        <div className="hero-buttons">
          <a href="#projects" className="btn">View Projects</a>
          <a href="#contact" className="btn-outline">Contact Me</a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <h2>About Me</h2>
        <p>
          I am a passionate full-stack developer focused on building scalable,
          high-performance web applications. I enjoy turning complex problems
          into simple, elegant solutions using modern technologies.
        </p>
      </section>

      {/* SKILLS */}
      <section className="section" id="skills">
        <h2>Skills</h2>
        <div className="skills">
          {skills.map((skill) => (
            <a
              key={skill.name}
              href={skill.link}
              target="_blank"
              rel="noreferrer"
              className="skill"
            >
              {skill.name}
            </a>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <h2>Projects</h2>
        <div className="projects">
          {projects.map((proj, index) => (
            <div key={index} className="card">
              <h3>{proj.title}</h3>
              <p>{proj.description}</p>

              <div className="tech">
                {proj.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <a href={proj.link} target="_blank" rel="noreferrer">
                View Project →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section" id="experience">
        <h2>Experience</h2>
        <div className="timeline">
          {experience.map((exp, i) => (
            <div key={i} className="timeline-item">
              <h3>{exp.role}</h3>
              <h4>{exp.company}</h4>
              <span>{exp.period}</span>
              <p>{exp.details}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
<section className="section contact" id="contact">
  <h2>Contact</h2>
  <p>📞 Phone: 09611810162</p>
  <p>📧 Email: mabato.student@asiancollege.edu.ph</p>
  <p>LinkedIn: linkedin.com/in/maryannbato</p>
</section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Mary Ann Bato. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;