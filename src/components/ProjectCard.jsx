
import { Link } from "react-router-dom";

const ProjectCard = ({ project }) => {
  return (
    <article className="project-card">
      <div className={`project-visual ${project.theme}`}>
        <span className="project-number">{project.number}</span>
        <div className="project-window">
          <div className="window-controls">
            <i></i><i></i><i></i>
          </div>
          <div className="window-content">
            <span className="window-label">{project.category}</span>
            <h3>{project.name}</h3>
            <span className="window-line"></span>
            <span className="window-line short"></span>
            <span className="window-button"></span>
          </div>
        </div>
      </div>

      <div className="project-info">
        <div>
          <span className="project-category">{project.category}</span>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </div>

        <Link
          to={`/portfolio#${project.slug}`}
          className="project-link"
          aria-label={`View ${project.name} project`}
        >
          ↗
        </Link>
      </div>

      <div className="project-tags">
        {project.technologies.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
    </article>
  );
};

export default ProjectCard;
