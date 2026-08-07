import { getFullLocation, normalizeUrl } from "../utils/publicProfileUtils";

function ContactRow({ label, value, href }) {
  if (!value) return null;

  return (
    <div className="public-contact-item">
      <strong>{label}</strong>
      {href ? (
        <a href={href} target="_blank" rel="noreferrer">
          {value}
        </a>
      ) : (
        <span>{value}</span>
      )}
    </div>
  );
}

export default function PublicContactCard({ user, profile }) {
  const location = getFullLocation(profile);

  const hasContact =
    user?.email ||
    user?.phone ||
    profile?.phone ||
    location ||
    profile?.website ||
    profile?.linkedinUrl ||
    profile?.githubUrl;

  return (
    <section className="public-card">
      <div className="public-card-header">
        <h2>Contact</h2>
      </div>

      {hasContact ? (
        <div className="public-card-body">
          <ContactRow label="Email" value={user?.email || profile?.email} />
          <ContactRow label="Phone" value={user?.phone || profile?.phone} />
          <ContactRow label="Location" value={location} />
          <ContactRow
            label="Website"
            value={profile?.website}
            href={normalizeUrl(profile?.website)}
          />
          <ContactRow
            label="LinkedIn"
            value={profile?.linkedinUrl}
            href={normalizeUrl(profile?.linkedinUrl)}
          />
          <ContactRow
            label="GitHub"
            value={profile?.githubUrl}
            href={normalizeUrl(profile?.githubUrl)}
          />
        </div>
      ) : (
        <div className="public-empty">
          Contact information is not available on this public profile.
        </div>
      )}
    </section>
  );
}
