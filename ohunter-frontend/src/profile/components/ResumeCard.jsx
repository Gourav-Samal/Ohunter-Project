import { useRef, useState } from "react";
import useResume from "../hooks/useResume";

function formatFileSize(fileSize) {
  if (!fileSize) {
    return "";
  }

  const sizes = ["B", "KB", "MB", "GB"];
  let size = fileSize;
  let index = 0;

  while (size >= 1024 && index < sizes.length - 1) {
    size /= 1024;
    index += 1;
  }

  return `${size.toFixed(index === 0 ? 0 : 1)} ${sizes[index]}`;
}

export default function ResumeCard({ userId, resumeState }) {
  const fallbackResumeState = useResume(userId);
  const {
    resume,
    loading,
    uploading,
    upload,
    update,
    remove,
    download,
  } = resumeState || fallbackResumeState;

  const fileInputRef = useRef(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function chooseFile() {
    fileInputRef.current?.click();
  }

  async function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setMessage("");
    setError("");

    try {
      if (resume?.resumeUrl) {
        await update(file);
        setMessage("Resume replaced successfully.");
      } else {
        await upload(file);
        setMessage("Resume uploaded successfully.");
      }
    } catch (uploadError) {
      console.error(uploadError);
      setError(uploadError?.message || "Failed to upload resume.");
    } finally {
      event.target.value = "";
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete your resume?")) {
      return;
    }

    setMessage("");
    setError("");

    try {
      await remove();
      setMessage("Resume deleted successfully.");
    } catch (deleteError) {
      console.error(deleteError);
      setError(deleteError?.message || "Failed to delete resume.");
    }
  }

  async function handleDownload() {
    setMessage("");
    setError("");

    try {
      await download();
    } catch (downloadError) {
      console.error(downloadError);
      setError(downloadError?.message || "Failed to download resume.");
    }
  }

  return (
    <section className="card profile-card" id="resume-section">
      <div className="card-header">
        <div>
          <h2>Resume</h2>
          <p className="section-subtitle">
            Keep a current resume ready for recruiters to download.
          </p>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx"
        hidden
        onChange={handleFileChange}
      />

      {loading ? (
        <div className="empty-state compact">
          <div className="empty-state-icon">...</div>
          <p>Loading resume details...</p>
        </div>
      ) : resume?.resumeUrl ? (
        <div className="resume-shell">
          <div className="resume-summary">
            <div className="resume-icon">CV</div>

            <div>
              <h3>{resume.fileName || "Resume"}</h3>
              <p>
                Ready to share
                {resume.fileSize ? ` | ${formatFileSize(resume.fileSize)}` : ""}
              </p>
            </div>
          </div>

          <div className="resume-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={chooseFile}
              disabled={uploading}
            >
              {uploading ? "Replacing..." : "Replace Resume"}
            </button>

            <button
              type="button"
              className="btn-outline"
              onClick={handleDownload}
              disabled={uploading}
            >
              Download
            </button>

            <button
              type="button"
              className="btn-ghost"
              onClick={handleDelete}
              disabled={uploading}
            >
              Delete
            </button>
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">CV</div>
          <h3>No resume uploaded yet</h3>
          <p>Upload a PDF or document so employers can quickly review your profile.</p>
          <button
            type="button"
            className="btn-primary"
            onClick={chooseFile}
            disabled={uploading}
          >
            {uploading ? "Uploading..." : "Upload Resume"}
          </button>
        </div>
      )}

      {(message || error) ? (
        <div className={`profile-inline-message ${error ? "error" : "success"}`}>
          {error || message}
        </div>
      ) : null}
    </section>
  );
}
