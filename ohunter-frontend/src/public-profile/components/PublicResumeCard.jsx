import { getResumeLabel, hasResume } from "../utils/publicProfileUtils";

export default function PublicResumeCard({
  resume,
  canDownload,
}) {
  const resumeAvailable = hasResume(resume);

  return (
    <section className="public-card">
      <div className="public-card-header">
        <h2>Resume</h2>
      </div>

      {resumeAvailable ? (
        <div className="public-card-body public-resume-card">
          <h3>{getResumeLabel(resume)}</h3>
          <p>This resume is available for the profile owner, employers, and admins.</p>

          {canDownload ? (
            <a
              href={resume.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="public-btn public-download-btn"
            >
              Download Resume
            </a>
          ) : (
            <span className="public-status">
              Sign in as the profile owner, employer, or admin to download.
            </span>
          )}
        </div>
      ) : (
        <div className="public-empty">
          No resume has been shared on this profile yet.
        </div>
      )}
    </section>
  );
}
