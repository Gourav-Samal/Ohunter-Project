import { formatDateRange, isEmpty, joinTruthy } from "../utils/publicProfileUtils";

export default function PublicEducationCard({ educations = [] }) {
  return (
    <section className="public-card">
      <div className="public-card-header">
        <h2>Education</h2>
      </div>

      {isEmpty(educations) ? (
        <div className="public-empty">No education history has been added yet.</div>
      ) : (
        <div className="public-card-body">
          {educations.map((education) => (
            <article
              key={education.id}
              className="public-timeline-item public-timeline-item-education"
            >
              <h3>{education.schoolName}</h3>
              <h4>{joinTruthy([education.degree, education.fieldOfStudy])}</h4>
              <p className="public-meta-line">
                {formatDateRange(
                  education.startDate,
                  education.endDate,
                  education.currentlyStudying,
                )}
              </p>
              {education.grade ? <p><strong>Grade:</strong> {education.grade}</p> : null}
              {education.activities ? <p><strong>Activities:</strong> {education.activities}</p> : null}
              {education.description ? <p>{education.description}</p> : null}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
