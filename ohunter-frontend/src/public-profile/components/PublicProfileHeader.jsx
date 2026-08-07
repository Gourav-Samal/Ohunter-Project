import ConnectButton from "./connections/ConnectButton";
import {
  getFullLocation,
  joinTruthy,
} from "../utils/publicProfileUtils";

export default function PublicProfileHeader({ user, profile, viewer, }) {
  const profileImage =
    profile?.profilePhotoUrl ||
    user?.profilePhotoUrl ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || "User")}&background=0f172a&color=ffffff`;

  const location = getFullLocation(profile);
  const summaryLine = joinTruthy([
    profile?.currentPosition,
    profile?.industry,
    location,
  ]);

  return (
    <section className="public-card public-profile-header-card">
      <div className="public-header-avatar-shell">
        <img
          src={profileImage}
          alt={user?.fullName}
          className="public-profile-avatar"
          onError={(event) => {
            event.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
              user?.fullName || "User"
            )}&background=0f172a&color=ffffff`;
          }}
        />
      </div>

      <div className="public-profile-details">
        <span className="badge chip chip-soft">Public Profile</span>
        <h1>{user?.fullName || profile?.fullName || "OHunter Member"}</h1>

        <p className="public-headline">
          {profile?.headline || "Building opportunities through OHunter"}
        </p>
        {viewer?.id !== user?.id && user?.id && (
          <div className="mt-3 mb-3">
            <ConnectButton userId={user.id} />
          </div>
        )}
        {summaryLine ? (
          <p className="public-location">{summaryLine}</p>
        ) : null}

        <div className="public-profile-links">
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
      </div>
    </section>
  );
}
