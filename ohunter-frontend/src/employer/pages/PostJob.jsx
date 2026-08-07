import { useState } from "react";
import { useNavigate } from "react-router-dom";
import JobFormFields from "../../components/JobFormFields";
import LoadingSpinner from "../../components/LoadingSpinner";
import Toast from "../../components/Toast";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../hooks/useToast";
import { normalizeJobForm, toJobPayload, validateJobForm } from "../../utils/jobUtils";
import useEmployer from "../hooks/useEmployer";

export default function PostJobPage() {
  const navigate = useNavigate();
  const { userId } = useAuth();
  const { toast, showToast } = useToast();
  const { submitJob, loading } = useEmployer(userId);
  const [form, setForm] = useState(normalizeJobForm());

  function handleChange(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationMessage = validateJobForm(form);
    if (validationMessage) {
      showToast(validationMessage, "error");
      return;
    }

    try {
      await submitJob(toJobPayload(form));
      setForm(normalizeJobForm());
      showToast("Job posted successfully!", "success");
      navigate("/employer/my-jobs");
    } catch (error) {
      showToast(error?.message || error?.error || "Unable to post the job.", "error");
    }
  }

  return (
    <>
      <Toast {...toast} />

      <section className="employer-page">
        <section className="card employer-panel employer-form-panel">
          <div className="section-heading">
            <span className="badge chip chip-soft">Employer</span>
            <h2>Create a New Job Listing</h2>
            <p>Publish a clear, searchable role that candidates can understand at a glance.</p>
          </div>

          <form className="job-post-form" onSubmit={handleSubmit}>
            <JobFormFields
              form={form}
              onChange={handleChange}
              disabled={loading.submittingJob}
            />

            <div className="form-actions-row">
              <button className="btn-outline" type="button" onClick={() => navigate("/employer/my-jobs")}>
                Cancel
              </button>

              <button className="btn-primary" type="submit" disabled={loading.submittingJob}>
                {loading.submittingJob ? <LoadingSpinner label="Posting job" /> : null}
                {loading.submittingJob ? "Submitting..." : "Publish Job"}
              </button>
            </div>
          </form>
        </section>
      </section>
    </>
  );
}
