import { Link } from "react-router-dom";
import {
  getFullLocation,
  getProfileCompletion,
  joinTruthy,
} from "../utils/publicProfileUtils";

export default function PublicProfileSidebar({
  user,
  profile,
  featuredCount = 0,
}) {
  const location = getFullLocation(profile);
  const completion = getProfileCompletion(profile);
  const quickFacts = [
    profile?.currentPosition,
    profile?.industry,
    location,
  ].filter(Boolean);

  return (
    <aside className="public-card public-profile-sidebar">
      {quickFacts.length ? (
        <div className="public-sidebar-section">
          {quickFacts.map((fact) => (
            <p key={fact}>{fact}</p>
          ))}
        </div>
      ) : null}

      <div className="public-sidebar-section">
        <div className="public-stat-row">
          <span>Profile completion</span>
          <strong>{completion}%</strong>
        </div>
        <div className="public-progress">
          <span style={{ width: `${Math.min(completion, 100)}%` }} />
        </div>
        <div className="public-stat-row">
          <span>Featured items</span>
          <strong>{featuredCount}</strong>
        </div>
        <div className="public-stat-row">
          <span>Custom profile</span>
          <strong>{profile?.customProfileUrl ? "Active" : "Default"}</strong>
        </div>
      </div>

      <div className="public-sidebar-section public-sidebar-links">
        {profile?.website ? (
          <a href={profile.website} target="_blank" rel="noreferrer">
            Website
          </a>
        ) : null}
        {profile?.linkedinUrl ? (
          <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        ) : null}
        {profile?.githubUrl ? (
          <a href={profile.githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
        ) : null}
        {profile?.portfolioUrl ? (
          <a href={profile.portfolioUrl} target="_blank" rel="noreferrer">
            Portfolio
          </a>
        ) : null}
      </div>

      <div className="public-sidebar-actions">
        <Link to="/register" className="public-btn">
          Join OHunter
        </Link>
      </div>
    </aside>
  );
}
