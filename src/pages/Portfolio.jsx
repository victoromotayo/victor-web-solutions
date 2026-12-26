
import PageHeader from "../components/PageHeader";
import projects from "../data/projects";
import { Link } from "react-router-dom";

const Portfolio = () => {
  return (
    <>
      <PageHeader
        label="MY PORTFOLIO"
        title="Selected Work & Development Projects."
        description="A collection of digital experiences demonstrating my approach to web development, functionality and design."
      />

      <section className="section">
        <div className="container portfolio-list">
          {projects.map((project) => (
            <article
              className="portfolio-detail"
              id={project.slug}
              key={project.slug}
            >
              <div className={`portfolio-preview ${project.theme}`}>
                <div className="preview-browser">
                  <div className="window-controls">
                    <i></i><i></i><i></i>
                  </div>
                  <div className="preview-content">
                    <span>{project.category}</span>
                    <h2>{project.name}</h2>
                    <div className="preview-decoration"></div>
                  </div>
                </div>
              </div>

              <div className="portfolio-description">
                <span className="eyebrow">
                  PROJECT {project.number} · {project.status}
                </span>

                <h2>{project.name}</h2>
                <p>{project.description}</p>

                <h4>Key features</h4>
                <ul>
                  {project.features.map((feature) => (
                    <li key={feature}>✓ {feature}</li>
                  ))}
                </ul>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <p className="project-note">
                  This project is presented as a portfolio case study.
                  Contact me to discuss a similar solution for your business.
                </p>

                <Link to="/contact" className="text-link">
                  Discuss a Similar Project ↗
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

export default Portfolio;
