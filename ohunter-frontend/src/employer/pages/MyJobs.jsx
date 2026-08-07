import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import JobFormFields from "../../components/JobFormFields";
import LoadingSpinner from "../../components/LoadingSpinner";
import Toast from "../../components/Toast";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../hooks/useToast";
import { normalizeJobForm, toJobPayload, validateJobForm } from "../../utils/jobUtils";
import useEmployer from "../hooks/useEmployer";

function formatPostedAt(dateValue) {
  if (!dateValue) return "Recently";

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "Recently";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default function MyJobsPage() {
  const { userId } = useAuth();
  const { toast, showToast } = useToast();
  const {
    jobs,
    loading,
    loadJobs,
    saveJob,
    removeJob,
  } = useEmployer(userId);

  const [editingJob, setEditingJob] = useState(null);
  const [editForm, setEditForm] = useState(normalizeJobForm());

  useEffect(() => {
    loadJobs().catch((error) => {
      showToast(error?.message || error?.error || "Unable to load your jobs.", "error");
    });
  }, [loadJobs, showToast]);

  function openEditModal(job) {
    setEditingJob(job);
    setEditForm(
      normalizeJobForm({
        ...job,
        companyName: job.companyName,
        jobType: job.employmentType || job.jobType,
        salaryMin: job.salary,
        salaryMax: job.salary,
      })
    );
  }

  function closeEditModal() {
    setEditingJob(null);
    setEditForm(normalizeJobForm());
  }

  function handleEditChange(field, value) {
    setEditForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSaveEdit(event) {
    event.preventDefault();

    const validationMessage = validateJobForm(editForm);
    if (validationMessage) {
      showToast(validationMessage, "error");
      return;
    }

    if (!editingJob) return;

    try {
      await saveJob(
        editingJob.jobId,
        toJobPayload(editForm, {
          company: { name: editingJob.companyName },
          jobType: editingJob.employmentType,
          minSalary: editingJob.salary,
          maxSalary: editingJob.salary,
          isActive: editingJob.active,
          minExperience: editingJob.experienceLevel?.toLowerCase().includes("fresh") ? 0 : null,
        })
      );

      showToast("Job updated successfully!", "success");
      closeEditModal();
      await loadJobs();
    } catch (error) {
      showToast(error?.message || error?.error || "Unable to update the job.", "error");
    }
  }

  async function handleDelete(jobId) {
    const confirmed = window.confirm("Delete this job listing? Candidates will no longer see it.");
    if (!confirmed) return;

    try {
      await removeJob(jobId);
      showToast("Job deleted successfully!", "success");
    } catch (error) {
      showToast(error?.message || error?.error || "Unable to delete the job.", "error");
    }
  }

  return (
    <>
      <Toast {...toast} />

      <section className="employer-page">
        <div className="section-heading inline">
          <div>
            <span className="badge chip chip-soft">Listings</span>
            <h2>Manage Your Jobs</h2>
            <p>Edit listings, remove inactive roles, and jump into applicants for each job.</p>
          </div>
          <Link className="btn-primary" to="/employer/post-job">
            Post a Job
          </Link>
        </div>

        <section className="card employer-panel">
          {loading.jobs ? (
            <div className="employer-inline-loader">
              <LoadingSpinner label="Loading jobs" />
              <span>Loading your job listings...</span>
            </div>
          ) : jobs.length === 0 ? (
            <div className="empty-state">
              <div className="empty-illustration">Jobs</div>
              <h2>No jobs posted yet</h2>
              <p>Publish your first role to start receiving applications.</p>
              <Link className="btn-primary" to="/employer/post-job">
                Create Job
              </Link>
            </div>
          ) : (
            <div className="employer-job-table">
              {jobs.map((job) => (
                <article key={job.jobId} className="employer-job-card">
                  <div className="job-card-main">
                    <div>
                      <h3>{job.title}</h3>
                      <p>{job.companyName || "Company not set"}</p>
                    </div>
                    <span className={`status-chip ${job.active ? "active" : "muted"}`}>
                      {job.active ? "Active" : "Closed"}
                    </span>
                  </div>

                  <div className="job-card-meta">
                    <span>{job.location || "Remote"}</span>
                    <span>{job.employmentType || "Not specified"}</span>
                    <span>{job.applicationCount ?? 0} applicants</span>
                    <span>Posted {formatPostedAt(job.postedAt)}</span>
                  </div>

                  <div className="job-card-actions">
                    <Link className="btn-outline" to={`/employer/jobs/${job.jobId}/applicants`}>
                      View Applicants
                    </Link>
                    <button className="btn-ghost" type="button" onClick={() => openEditModal(job)}>
                      Edit
                    </button>
                    <button
                      className="btn-danger"
                      type="button"
                      disabled={loading.deletingJobId === job.jobId}
                      onClick={() => handleDelete(job.jobId)}
                    >
                      {loading.deletingJobId === job.jobId ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </section>

      {editingJob ? (
        <div className="modal-overlay" role="presentation" onClick={closeEditModal}>
          <div
            className="modal-card card"
            role="dialog"
            aria-modal="true"
            aria-label={`Edit ${editingJob.title}`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <span className="badge chip chip-soft">Edit Job</span>
                <h2>{editingJob.title}</h2>
              </div>
              <button className="icon-button" type="button" onClick={closeEditModal} aria-label="Close edit modal">
                x
              </button>
            </div>

            <form className="job-post-form" onSubmit={handleSaveEdit}>
              <JobFormFields form={editForm} onChange={handleEditChange} disabled={loading.savingJob} />

              <div className="modal-actions">
                <button className="btn-outline" type="button" onClick={closeEditModal} disabled={loading.savingJob}>
                  Cancel
                </button>
                <button className="btn-primary" type="submit" disabled={loading.savingJob}>
                  {loading.savingJob ? <LoadingSpinner label="Saving changes" /> : null}
                  {loading.savingJob ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
