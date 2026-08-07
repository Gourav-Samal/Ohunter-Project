function StatItem({ label, value }) {
  return (
    <div className="sidebar-stat">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function ActionLink({ href, children }) {
  return (
    <a className="sidebar-link" href={href}>
      {children}
    </a>
  );
}

export default function ProfileSidebar({
  profile,
  resume,
  stats = {},
  onEdit,
}) {
  const completion = profile.profileCompletion ?? profile.completion ?? 0;
  const location = [profile.city, profile.country]
    .filter(Boolean)
    .join(", ");

  return (
    <aside className="profile-sidebar">
      <div className="card sidebar-card">
        <div className="sidebar-card-header">
          <h3>Profile Completion</h3>
          <span className="sidebar-badge">{completion}%</span>
        </div>

        <div className="sidebar-progress">
          <div
            className="sidebar-progress-bar"
            style={{ width: `${Math.max(0, Math.min(completion, 100))}%` }}
          />
        </div>

        <p className="sidebar-note">
          Keep adding real work, projects, and links to make your profile more discoverable.
        </p>

        <button
          type="button"
          className="btn-outline sidebar-full-width"
          onClick={onEdit}
        >
          Improve Profile
        </button>
      </div>

      <div className="card sidebar-card">
        <div className="sidebar-card-header">
          <h3>Contact</h3>
        </div>

        <div className="sidebar-list">
          <div className="sidebar-list-item">
            <span>Email</span>
            <strong>{profile.email || "Not available"}</strong>
          </div>
          <div className="sidebar-list-item">
            <span>Phone</span>
            <strong>{profile.phone || "Not available"}</strong>
          </div>
          <div className="sidebar-list-item">
            <span>Location</span>
            <strong>{location || "Location not set"}</strong>
          </div>
        </div>
      </div>

      <div className="card sidebar-card">
        <div className="sidebar-card-header">
          <h3>Quick Links</h3>
        </div>

        <div className="sidebar-links">
          <ActionLink href="#about-section">About</ActionLink>
          <ActionLink href="#featured-section">Featured</ActionLink>
          <ActionLink href="#resume-section">
            {resume ? "View Resume Section" : "Upload Resume"}
          </ActionLink>
          {profile.linkedinUrl ? (
            <a
              className="sidebar-link"
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          ) : null}
          {profile.githubUrl ? (
            <a
              className="sidebar-link"
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          ) : null}
          {profile.portfolioUrl ? (
            <a
              className="sidebar-link"
              href={profile.portfolioUrl}
              target="_blank"
              rel="noreferrer"
            >
              Portfolio
            </a>
          ) : null}
        </div>
      </div>

      <div className="card sidebar-card">
        <div className="sidebar-card-header">
          <h3>Statistics</h3>
        </div>

        <div className="sidebar-stats-grid">
          <StatItem label="Experience" value={stats.experiences ?? 0} />
          <StatItem label="Education" value={stats.educations ?? 0} />
          <StatItem label="Skills" value={stats.skills ?? 0} />
          <StatItem label="Projects" value={stats.projects ?? 0} />
          <StatItem label="Certificates" value={stats.certifications ?? 0} />
          <StatItem label="Languages" value={stats.languages ?? 0} />
        </div>
      </div>
    </aside>
  );
}
