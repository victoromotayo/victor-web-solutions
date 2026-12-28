
import PageHeader from "../components/PageHeader";
import projects from "../data/projects";
import { Link } from "react-router-dom";

const Portfolio = () => {
  return (
    <>
      <PageHeader
        label="MY PORTFOLIO"
        title="Ideas Turned Into Digital Experiences."
        description="Explore selected development projects showcasing my approach to design, functionality and building practical web solutions."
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

                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.name} project screenshot`}
                    className="portfolio-project-image"
                    loading="lazy"
                  />
                ) : (
                  <div className="preview-browser">
                    <div className="window-controls">
                      <i></i>
                      <i></i>
                      <i></i>
                    </div>

                    <div className="preview-content">
                      <span>{project.category}</span>

                      <h2>{project.name}</h2>

                      <p className="mockup-caption">
                        Conceptual project preview
                      </p>

                      <div className="preview-decoration"></div>

                      <div className="mockup-lines">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>

                      <div className="mockup-action">
                        Explore Project
                      </div>
                    </div>
                  </div>
                )}

                <span className="preview-number">
                  {project.number}
                </span>

                <span className="project-visual-badge">
                  {project.visualType}
                </span>

              </div>

              <div className="portfolio-description">

                <span className="eyebrow">
                  PROJECT {project.number} · {project.status}
                </span>

                <h2>{project.name}</h2>

                <p>
                  {project.overview || project.description}
                </p>

                <div className="project-role">
                  <strong>My role</strong>
                  <p>{project.role}</p>
                </div>

                <h4>Key features</h4>

                <ul>
                  {project.features.map((feature) => (
                    <li key={feature}>✓ {feature}</li>
                  ))}
                </ul>

                <h4>Technologies used</h4>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <Link
                  to="/contact"
                  className="text-link"
                >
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
