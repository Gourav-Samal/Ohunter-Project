import { useCallback, useState } from "react";
import {
  createEmployerJob,
  deleteEmployerJob,
  getEmployerApplicants,
  getEmployerApplicationCount,
  getEmployerApplicationStatus,
  getEmployerDashboard,
  getEmployerJobDetails,
  getEmployerJobs,
  getEmployerRecentApplications,
  updateEmployerApplicationStatus,
  updateEmployerJob,
} from "../services/employerApi";

function normalizeError(error) {
  return (
    error?.message ||
    error?.error ||
    error?.details ||
    "Something went wrong."
  );
}

export default function useEmployer(employerId) {
  const [dashboard, setDashboard] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [job, setJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [applicationCount, setApplicationCount] = useState(null);
  const [applicationStatus, setApplicationStatus] = useState(null);
  const [recentApplications, setRecentApplications] = useState([]);
  const [loading, setLoading] = useState({
    dashboard: false,
    jobs: false,
    job: false,
    applicants: false,
    recentApplications: false,
    applicationStatus: false,
    submittingJob: false,
    savingJob: false,
    deletingJobId: null,
    updatingApplicationId: null,
  });
  const [error, setError] = useState("");

  const setLoadingState = useCallback((key, value) => {
    setLoading((current) => ({
      ...current,
      [key]: value,
    }));
  }, []);

  const clearError = useCallback(() => {
    setError("");
  }, []);

  const loadDashboard = useCallback(async () => {
    if (!employerId) return null;

    setLoadingState("dashboard", true);
    clearError();

    try {
      const data = await getEmployerDashboard(employerId);
      setDashboard(data);
      return data;
    } catch (loadError) {
      const message = normalizeError(loadError);
      setError(message);
      throw loadError;
    } finally {
      setLoadingState("dashboard", false);
    }
  }, [clearError, employerId, setLoadingState]);

  const loadJobs = useCallback(async () => {
    if (!employerId) return [];

    setLoadingState("jobs", true);
    clearError();

    try {
      const data = await getEmployerJobs(employerId);
      const sortedJobs = [...(Array.isArray(data) ? data : [])].sort(
        (firstJob, secondJob) =>
          new Date(secondJob.postedAt || 0) - new Date(firstJob.postedAt || 0),
      );
      setJobs(sortedJobs);
      return sortedJobs;
    } catch (loadError) {
      const message = normalizeError(loadError);
      setError(message);
      setJobs([]);
      throw loadError;
    } finally {
      setLoadingState("jobs", false);
    }
  }, [clearError, employerId, setLoadingState]);

  const loadJob = useCallback(async (jobId) => {
    if (!employerId || !jobId) return null;

    setLoadingState("job", true);
    clearError();

    try {
      const data = await getEmployerJobDetails(employerId, jobId);
      setJob(data);
      return data;
    } catch (loadError) {
      const message = normalizeError(loadError);
      setError(message);
      setJob(null);
      throw loadError;
    } finally {
      setLoadingState("job", false);
    }
  }, [clearError, employerId, setLoadingState]);

  const loadApplicants = useCallback(async (jobId) => {
    if (!employerId || !jobId) return [];

    setLoadingState("applicants", true);
    clearError();

    try {
      const data = await getEmployerApplicants(employerId, jobId);
      setApplicants(Array.isArray(data) ? data : []);
      return data;
    } catch (loadError) {
      const message = normalizeError(loadError);
      setError(message);
      setApplicants([]);
      throw loadError;
    } finally {
      setLoadingState("applicants", false);
    }
  }, [clearError, employerId, setLoadingState]);

  const loadApplicationCount = useCallback(async (jobId) => {
    if (!employerId || !jobId) return null;

    try {
      const data = await getEmployerApplicationCount(employerId, jobId);
      setApplicationCount(data);
      return data;
    } catch (loadError) {
      const message = normalizeError(loadError);
      setError(message);
      setApplicationCount(null);
      throw loadError;
    }
  }, [employerId]);

  const loadRecentApplications = useCallback(async () => {
    if (!employerId) return [];

    setLoadingState("recentApplications", true);
    clearError();

    try {
      const data = await getEmployerRecentApplications(employerId);
      setRecentApplications(Array.isArray(data) ? data : []);
      return data;
    } catch (loadError) {
      const message = normalizeError(loadError);
      setError(message);
      setRecentApplications([]);
      throw loadError;
    } finally {
      setLoadingState("recentApplications", false);
    }
  }, [clearError, employerId, setLoadingState]);

  const loadApplicationStatus = useCallback(async (jobId) => {
    if (!employerId || !jobId) return null;

    setLoadingState("applicationStatus", true);
    clearError();

    try {
      const data = await getEmployerApplicationStatus(employerId, jobId);
      setApplicationStatus(data);
      return data;
    } catch (loadError) {
      const message = normalizeError(loadError);
      setError(message);
      setApplicationStatus(null);
      throw loadError;
    } finally {
      setLoadingState("applicationStatus", false);
    }
  }, [clearError, employerId, setLoadingState]);

  const loadOverview = useCallback(async () => {
    if (!employerId) return;

    await Promise.all([
      loadDashboard(),
      loadJobs(),
      loadRecentApplications(),
    ]);
  }, [employerId, loadDashboard, loadJobs, loadRecentApplications]);

  const submitJob = useCallback(async (jobPayload) => {
    if (!employerId) return null;

    setLoadingState("submittingJob", true);
    clearError();

    try {
      const created = await createEmployerJob(employerId, jobPayload);
      await loadJobs();
      await loadDashboard().catch(() => null);
      return created;
    } catch (submitError) {
      const message = normalizeError(submitError);
      setError(message);
      throw submitError;
    } finally {
      setLoadingState("submittingJob", false);
    }
  }, [clearError, employerId, loadDashboard, loadJobs, setLoadingState]);

  const saveJob = useCallback(async (jobId, jobPayload) => {
    setLoadingState("savingJob", true);
    clearError();

    try {
      const updated = await updateEmployerJob(jobId, jobPayload);
      setJobs((currentJobs) =>
        currentJobs.map((currentJob) =>
          String(currentJob.jobId) === String(jobId)
            ? { ...currentJob, ...updated }
            : currentJob
        )
      );
      return updated;
    } catch (saveError) {
      const message = normalizeError(saveError);
      setError(message);
      throw saveError;
    } finally {
      setLoadingState("savingJob", false);
    }
  }, [clearError, setLoadingState]);

  const removeJob = useCallback(async (jobId) => {
    setLoadingState("deletingJobId", jobId);
    clearError();

    try {
      await deleteEmployerJob(jobId);
      setJobs((currentJobs) =>
        currentJobs.filter(
          (currentJob) => String(currentJob.jobId) !== String(jobId)
        )
      );
      await loadDashboard().catch(() => null);
    } catch (deleteError) {
      const message = normalizeError(deleteError);
      setError(message);
      throw deleteError;
    } finally {
      setLoadingState("deletingJobId", null);
    }
  }, [clearError, loadDashboard, setLoadingState]);

  const changeApplicationStatus = useCallback(async (applicationId, status) => {
    if (!employerId) return null;

    setLoadingState("updatingApplicationId", applicationId);
    clearError();

    try {
      const updatedApplication = await updateEmployerApplicationStatus(
        employerId,
        applicationId,
        status
      );

      setApplicants((currentApplicants) =>
        currentApplicants.map((currentApplicant) =>
          String(currentApplicant.applicationId) === String(applicationId)
            ? { ...currentApplicant, ...updatedApplication }
            : currentApplicant
        )
      );

      setRecentApplications((currentApplications) =>
        currentApplications.map((currentApplication) =>
          String(currentApplication.applicationId) === String(applicationId)
            ? { ...currentApplication, ...updatedApplication }
            : currentApplication
        )
      );

      return updatedApplication;
    } catch (updateError) {
      const message = normalizeError(updateError);
      setError(message);
      throw updateError;
    } finally {
      setLoadingState("updatingApplicationId", null);
    }
  }, [clearError, employerId, setLoadingState]);

  return {
    dashboard,
    jobs,
    job,
    applicants,
    applicationCount,
    applicationStatus,
    recentApplications,
    loading,
    error,
    clearError,
    loadOverview,
    loadDashboard,
    loadJobs,
    loadJob,
    loadApplicants,
    loadApplicationCount,
    loadRecentApplications,
    loadApplicationStatus,
    submitJob,
    saveJob,
    removeJob,
    changeApplicationStatus,
  };
}
