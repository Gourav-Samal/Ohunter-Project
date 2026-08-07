import { formatDateRange, isEmpty } from "../utils/publicProfileUtils";

export default function PublicProjectsCard({ projects = [] }) {
  return (
    <section className="public-card">
      <div className="public-card-header">
        <h2>Projects</h2>
      </div>

      {isEmpty(projects) ? (
        <div className="public-empty">No projects have been added yet.</div>
      ) : (
        <div className="public-card-body">
          {projects.map((project) => (
            <article
              key={project.id}
              className="public-project-item"
            >
              <h3>{project.title}</h3>
              <p className="public-meta-line">
                {formatDateRange(
                  project.startDate,
                  project.endDate,
                  project.currentlyWorking,
                )}
              </p>
              {project.description ? <p>{project.description}</p> : null}
              {project.technologies ? (
                <p><strong>Technologies:</strong> {project.technologies}</p>
              ) : null}

              <div className="public-project-links">
                {project.githubUrl ? (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                ) : null}
                {project.projectUrl ? (
                  <a href={project.projectUrl} target="_blank" rel="noreferrer">
                    Live Demo
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
