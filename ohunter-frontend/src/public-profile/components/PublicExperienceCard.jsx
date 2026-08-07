import { formatDateRange, isEmpty, joinTruthy } from "../utils/publicProfileUtils";

export default function PublicExperienceCard({ experiences = [] }) {
  return (
    <section className="public-card">
      <div className="public-card-header">
        <h2>Experience</h2>
      </div>

      {isEmpty(experiences) ? (
        <div className="public-empty">No experience has been added yet.</div>
      ) : (
        <div className="public-card-body">
          {experiences.map((experience) => (
            <article
              key={experience.id}
              className="public-timeline-item"
            >
              <h3>{experience.position}</h3>
              <h4>{experience.companyName}</h4>
              <p className="public-meta-line">
                {joinTruthy([experience.employmentType, experience.location])}
              </p>
              <p className="public-meta-line">
                {formatDateRange(
                  experience.startDate,
                  experience.endDate,
                  experience.currentlyWorking,
                )}
              </p>
              {experience.description ? <p>{experience.description}</p> : null}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
