import { useEffect } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../../components/EmptyState";
import LoadingSpinner from "../../components/LoadingSpinner";
import Toast from "../../components/Toast";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../hooks/useToast";
import useEmployer from "../hooks/useEmployer";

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

function DashboardMetric({ label, value, tone = "blue" }) {
  return (
    <article className={`employer-metric-card tone-${tone}`}>
      <span>{label}</span>
      <strong>{value ?? 0}</strong>
    </article>
  );
}

export default function EmployerDashboard() {
  const { userId } = useAuth();
  const { toast, showToast } = useToast();
  const {
    dashboard,
    jobs,
    recentApplications,
    loading,
    error,
    clearError,
    loadOverview,
  } = useEmployer(userId);

  useEffect(() => {
    loadOverview().catch((loadError) => {
      showToast(
        loadError?.message || loadError?.error || "Unable to load employer dashboard.",
        "error"
      );
    });
  }, [loadOverview, showToast]);

  const topJobs = jobs.slice(0, 4);

  return (
    <>
      <Toast {...toast} />

      <section className="employer-page">
        <div className="section-heading">
          <span className="badge chip chip-soft">Overview</span>
          <h2>Track your hiring pipeline in one place</h2>
          <p>Monitor jobs, applicants, and recent activity across your company workspace.</p>
        </div>

        <div className="employer-metrics-grid">
          <DashboardMetric label="Total Jobs" value={dashboard?.totalJobs} />
          <DashboardMetric label="Active Jobs" value={dashboard?.activeJobs} tone="green" />
          <DashboardMetric label="Closed Jobs" value={dashboard?.closedJobs} tone="slate" />
          <DashboardMetric label="Total Applications" value={dashboard?.totalApplications} tone="gold" />
          <DashboardMetric label="Today's Applications" value={dashboard?.todayApplications} tone="violet" />
        </div>

        {error ? (
          <div className="profile-inline-message error">
            {error}
            <button type="button" className="btn-ghost inline-action" onClick={clearError}>
              Dismiss
            </button>
          </div>
        ) : null}

        <div className="employer-dashboard-grid">
          <section className="card employer-panel">
            <div className="card-header">
              <div>
                <h3>Recent Applications</h3>
                <p className="section-subtitle">The latest candidate activity across your posted jobs.</p>
              </div>
            </div>

            {loading.recentApplications ? (
              <div className="employer-inline-loader">
                <LoadingSpinner label="Loading recent applications" />
                <span>Loading recent applications...</span>
              </div>
            ) : recentApplications.length === 0 ? (
              <EmptyState
                icon="👥"
                title="No applications yet"
                message="Once candidates start applying, the newest activity will appear here."
                actionLabel="Post a Job"
                actionTo="/employer/post-job"
              />
            ) : (
              <div className="employer-activity-list">
                {recentApplications.map((application) => (
                  <article key={application.applicationId} className="employer-activity-item">
                    <div className="activity-avatar">
                      {application.profilePhotoUrl ? (
                        <img src={application.profilePhotoUrl} alt={application.fullName} />
                      ) : (
                        <span>{application.fullName?.charAt(0) || "A"}</span>
                      )}
                    </div>
                    <div className="activity-copy">
                      <strong>{application.fullName}</strong>
                      <span>{application.status}</span>
                    </div>
                    <time>{formatDate(application.appliedAt)}</time>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="card employer-panel">
            <div className="card-header">
              <div>
                <h3>Latest Job Listings</h3>
                <p className="section-subtitle">Quick access to your newest active job posts.</p>
              </div>
              <Link className="btn-outline" to="/employer/my-jobs">
                View All
              </Link>
            </div>

            {loading.jobs ? (
              <div className="employer-inline-loader">
                <LoadingSpinner label="Loading employer jobs" />
                <span>Loading jobs...</span>
              </div>
            ) : topJobs.length === 0 ? (
              <EmptyState
                icon="💼"
                title="No jobs posted yet"
                message="Publish your first role to start reaching candidates."
                actionLabel="Post a Job"
                actionTo="/employer/post-job"
              />
            ) : (
              <div className="employer-job-list">
                {topJobs.map((job) => (
                  <article key={job.jobId} className="employer-job-row">
                    <div>
                      <strong>{job.title}</strong>
                      <p>{job.location || "Remote"} • {job.employmentType || "Not specified"}</p>
                    </div>
                    <div className="job-row-meta">
                      <span>{job.applicationCount ?? 0} applicants</span>
                      <Link className="btn-ghost" to={`/employer/jobs/${job.jobId}/applicants`}>
                        Applicants
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </section>
    </>
  );
}
