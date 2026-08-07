import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  if (!job) return null;

  const skills = job.requiredSkills
    ? job.requiredSkills.split(",")
    : [];

  return (
    <article className="job-card">

      {job.featured && (
        <span className="featured-badge">
          ★ Featured
        </span>
      )}

      <div className="job-card-header">

        <div className="job-company-avatar">
          {job.companyName
            ? job.companyName.charAt(0).toUpperCase()
            : "O"}
        </div>

        <div className="job-company-info">

          <h3 className="job-title">
            {job.title}
          </h3>

          <p className="job-company-name">
            {job.companyName || "Unknown Company"}
          </p>

        </div>

      </div>

      <div className="job-tags">

        <span className="job-tag">
          📍 {job.location}
        </span>

        <span className="job-tag">
          {job.jobType?.replaceAll("_", " ")}
        </span>

        {job.remote && (
          <span className="job-tag remote">
            🌍 Remote
          </span>
        )}

      </div>

      <div className="job-salary">

        {job.salaryVisible ? (

          <span className="salary-badge">

            ₹ {job.minSalary?.toLocaleString()}

            {job.maxSalary &&
              ` - ₹ ${job.maxSalary.toLocaleString()}`}

          </span>

        ) : (

          <span className="salary-badge">
            Salary Not Disclosed
          </span>

        )}

      </div>

      <p className="job-description">
        {job.description?.length > 160
          ? job.description.substring(0, 160) + "..."
          : job.description}
      </p>

      <div className="job-skills">

        {skills.slice(0, 4).map((skill, index) => (

          <span
            key={index}
            className="skill-chip"
          >
            {skill.trim()}
          </span>

        ))}

      </div>

      <hr className="job-divider" />

      <div className="job-card-footer">

        <div className="job-meta">

          <span>
            👨‍💻 {job.minExperience}-{job.maxExperience} yrs
          </span>

          <span>
            👁 {job.views}
          </span>

        </div>

        <Link
          to={`/jobs/${job.id}`}
          className="apply-btn"
        >
          View Details →
        </Link>

      </div>

    </article>
  );
}