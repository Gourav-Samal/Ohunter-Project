import JobCard from "./JobCard";
import JobEmptyState from "./JobEmptyState";
import JobSkeleton from "./JobSkeleton";

export default function JobGrid({
  jobs = [],
  loading = false,
}) {

  if (loading) {
    return (
      <div className="jobs-grid">
        {Array.from({ length: 6 }).map((_, index) => (
          <JobSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (!Array.isArray(jobs) || jobs.length === 0) {
    return <JobEmptyState />;
  }

  return (
    <div className="jobs-grid">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
        />
      ))}
    </div>
  );
}