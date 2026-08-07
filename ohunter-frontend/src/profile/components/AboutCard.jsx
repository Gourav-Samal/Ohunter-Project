import { useState } from "react";
import AboutModal from "./AboutModal";

function DetailItem({ label, value }) {
  if (!value) {
    return null;
  }

  return (
    <div className="about-detail">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default function AboutCard({
  profile,
  userId,
  reload,
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section className="card profile-card" id="about-section">
        <div className="card-header">
          <div>
            <h2>About</h2>
            <p className="section-subtitle">
              Introduce yourself with a concise story, your focus areas, and useful links.
            </p>
          </div>

          <button
            type="button"
            className="btn-outline"
            onClick={() => setOpen(true)}
          >
            Edit
          </button>
        </div>

        <div className="about-layout">
          <div className="about-copy">
            {profile.about ? (
              <p>{profile.about}</p>
            ) : (
              <div className="empty-state compact left">
                <div className="empty-state-icon">i</div>
                <p>Add a thoughtful summary so employers understand your strengths faster.</p>
              </div>
            )}
          </div>

          <div className="about-details-grid">
            <DetailItem label="Headline" value={profile.headline} />
            <DetailItem label="Position" value={profile.currentPosition} />
            <DetailItem label="Industry" value={profile.industry} />
            <DetailItem label="Website" value={profile.website} />
            <DetailItem label="GitHub" value={profile.githubUrl} />
            <DetailItem label="LinkedIn" value={profile.linkedinUrl} />
          </div>
        </div>
      </section>

      {open ? (
        <AboutModal
          profile={profile}
          userId={userId}
          onClose={() => setOpen(false)}
          onSuccess={() => {
            reload();
            setOpen(false);
          }}
        />
      ) : null}
    </>
  );
}
