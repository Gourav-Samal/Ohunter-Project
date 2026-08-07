import { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import EmptyState from "../../components/EmptyState";
import LoadingSpinner from "../../components/LoadingSpinner";
import Toast from "../../components/Toast";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../hooks/useToast";
import useEmployer from "../hooks/useEmployer";

const STATUS_OPTIONS = [
  "APPLIED",
  "SHORTLISTED",
  "INTERVIEW_SCHEDULED",
  "OFFERED",
  "REJECTED",
  "WITHDRAWN",
];

function formatDate(value) {
  if (!value) return "Recently";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function StatusMetric({ label, value }) {
  return (
    <article className="status-metric-card">
      <strong>{value ?? 0}</strong>
      <span>{label}</span>
    </article>
  );
}

export default function ApplicantsPage() {
  const { jobId } = useParams();
  const { userId } = useAuth();
  const { toast, showToast } = useToast();
  const {
    job,
    applicants,
    applicationCount,
    applicationStatus,
    loading,
    loadJob,
    loadApplicants,
    loadApplicationCount,
    loadApplicationStatus,
    changeApplicationStatus,
  } = useEmployer(userId);

  useEffect(() => {
    async function loadPage() {
      try {
        await Promise.all([
          loadJob(jobId),
          loadApplicants(jobId),
          loadApplicationCount(jobId),
          loadApplicationStatus(jobId),
        ]);
      } catch (error) {
        showToast(error?.message || error?.error || "Unable to load applicants.", "error");
      }
    }

    loadPage();
  }, [jobId, loadApplicants, loadApplicationCount, loadApplicationStatus, loadJob, showToast]);

  const statusCards = useMemo(
    () => [
      { label: "Applied", value: applicationStatus?.applied },
      { label: "Shortlisted", value: applicationStatus?.shortlisted },
      { label: "Interviews", value: applicationStatus?.interviewScheduled },
      { label: "Offered", value: applicationStatus?.offered },
      { label: "Rejected", value: applicationStatus?.rejected },
      { label: "Withdrawn", value: applicationStatus?.withdrawn },
    ],
    [applicationStatus]
  );

  async function handleStatusChange(applicationId, status) {
    try {
      await changeApplicationStatus(applicationId, status);
      await Promise.all([
        loadApplicants(jobId),
        loadApplicationCount(jobId),
        loadApplicationStatus(jobId),
      ]);
      showToast("Application status updated.", "success");
    } catch (error) {
      showToast(error?.message || error?.error || "Unable to update status.", "error");
    }
  }

  return (
    <>
      <Toast {...toast} />

      <section className="employer-page">
        <div className="section-heading inline">
          <div>
            <span className="badge chip chip-soft">Applicants</span>
            <h2>{job?.title || "Applicants for this job"}</h2>
            <p>
              {applicationCount?.totalApplications ?? applicants.length} total candidates
              {job?.location ? ` | ${job.location}` : ""}
            </p>
          </div>
          <Link className="btn-outline" to="/employer/my-jobs">
            Back to Jobs
          </Link>
        </div>

        <div className="application-status-grid">
          {statusCards.map((statusCard) => (
            <StatusMetric
              key={statusCard.label}
              label={statusCard.label}
              value={statusCard.value}
            />
          ))}
        </div>

        <section className="card employer-panel">
          {loading.applicants || loading.job ? (
            <div className="employer-inline-loader">
              <LoadingSpinner label="Loading applicants" />
              <span>Loading applicants...</span>
            </div>
          ) : applicants.length === 0 ? (
            <EmptyState
              icon="No"
              title="No applicants yet"
              message="Candidates who apply to this job will appear here."
              actionLabel="Back to My Jobs"
              actionTo="/employer/my-jobs"
            />
          ) : (
            <div className="applicant-list">
              {applicants.map((applicant) => (
                <article key={applicant.applicationId} className="applicant-card">
                  <div className="applicant-main">
                    <div className="activity-avatar large">
                      {applicant.profilePhotoUrl ? (
                        <img src={applicant.profilePhotoUrl} alt={applicant.fullName} />
                      ) : (
                        <span>{applicant.fullName?.charAt(0) || "A"}</span>
                      )}
                    </div>

                    <div className="applicant-copy">
                      <h3>{applicant.fullName}</h3>
                      <p>{applicant.headline || "Candidate"}</p>
                      <div className="applicant-meta">
                        <span>{applicant.email}</span>
                        <span>{applicant.phone || "Phone unavailable"}</span>
                        <span>{applicant.city || "Location unavailable"}</span>
                        <span>Applied {formatDate(applicant.appliedAt)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="applicant-actions">
                    <span className="status-chip active">{applicant.status}</span>

                    <select
                      className="input-field compact"
                      value={applicant.status}
                      disabled={loading.updatingApplicationId === applicant.applicationId}
                      onChange={(event) =>
                        handleStatusChange(applicant.applicationId, event.target.value)
                      }
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>

                    {applicant.resumeUrl ? (
                      <a
                        className="btn-outline"
                        href={applicant.resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View Resume
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </section>
    </>
  );
}
