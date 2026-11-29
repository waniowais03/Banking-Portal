import { useNavigate } from "react-router-dom";
import "./About.css";

function About() {
  const navigate = useNavigate();

  const skills = [
    "Java", "C++", "JavaScript", "React",
    "Spring Boot", "MySQL", "HTML/CSS", "Git",
  ];

  const projects = [
    {
      name: "Banking Portal",
      stack: "React · Spring Boot · MySQL",
      symbol: "▤",
    },
    {
      name: "DealNCR",
      stack: "MERN Stack",
      symbol: "▱",
    },
  ];

  return (
    <main className="about-page preview-portfolio">
      <div className="about-container">
        <nav className="about-nav">
          <div className="about-wordmark">OWAIS WANI.</div>

          <div className="about-nav-links">
            <a href="#intro">ABOUT</a>
            <a href="#skills">SKILLS</a>
            <a href="#connect">CONTACT</a>
          </div>

          <button
            className="about-back-button"
            onClick={() => navigate("/dashboard")}
          >
            Banking Portal ↗
          </button>
        </nav>

        <section className="about-hero" id="intro">
          <div className="about-copy">
            <span className="preview-year-badge">B.TECH CSE · 2ND YEAR</span>

            <h1 className="preview-name">Owais Bashir Wani</h1>
            <h2 className="preview-role">Aspiring Software Engineer</h2>

            <p className="about-description">
              Computer Science student at Galgotias University. Interested
              in software development, problem-solving and building
              practical applications.
            </p>

            <p className="preview-graduation">
              Expected Graduation: 2029
            </p>
          </div>

          <aside className="preview-info-card">
            <h2 className="preview-card-name">Owais Wani.</h2>

            <div className="preview-info-block">
              <span className="preview-label">EDUCATION</span>
              <div className="preview-info-detail">
                <span className="preview-info-icon">⌂</span>
                <div>
                  <strong>Galgotias University</strong>
                  <p>B.Tech · Computer Science & Engineering</p>
                </div>
              </div>
            </div>

            <div className="preview-card-divider" />

            <div className="preview-info-block">
              <span className="preview-label">CAREER GOAL</span>
              <div className="preview-info-detail">
                <span className="preview-info-icon">◎</span>
                <div>
                  <strong>Software Engineer</strong>
                  <p>Master's in Germany · International Tech Career</p>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <section className="preview-skills" id="skills">
          <h2 className="preview-section-title">TECHNICAL SKILLS</h2>
          <div className="preview-skill-list">
            {skills.map((skill, index) => (
              <span key={skill} style={{ "--skill-index": index }}>
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="preview-bottom">
          <div className="preview-projects">
            <h2 className="preview-section-title">FEATURED PROJECTS</h2>
            {projects.map((project) => (
              <article className="preview-project" key={project.name}>
                <span className="preview-project-icon">{project.symbol}</span>
                <div>
                  <strong>{project.name}</strong>
                  <p>{project.stack}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="preview-connect" id="connect">
            <h2 className="preview-section-title">LET'S CONNECT</h2>
            <div className="preview-social-list">
              <a href="https://www.instagram.com/wani_owais_03/" target="_blank" rel="noopener noreferrer">
                Instagram ↗
              </a>
              <a href="https://www.linkedin.com/in/owais-bashir-wani-b4a525284/" target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
              <a href="https://github.com/waniowais03" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </div>
          </div>
        </section>

        <footer className="about-footer">
          <span>© {new Date().getFullYear()} Owais Bashir Wani</span>
          <span>Galgotias University · B.Tech CSE</span>
        </footer>
      </div>
    </main>
  );
}

export default About;
