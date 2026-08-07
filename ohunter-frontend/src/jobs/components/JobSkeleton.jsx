export default function JobSkeleton() {
  return (
    <article className="job-card job-skeleton">

      <div className="job-card-header">

        <div className="skeleton skeleton-logo"></div>

        <div className="job-company-info">
          <div className="skeleton skeleton-title"></div>
          <div className="skeleton skeleton-text"></div>
        </div>

      </div>

      <div className="job-tags">
        <div className="skeleton skeleton-tag"></div>
        <div className="skeleton skeleton-tag"></div>
        <div className="skeleton skeleton-tag"></div>
      </div>

      <div className="skeleton skeleton-line"></div>
      <div className="skeleton skeleton-line"></div>
      <div className="skeleton skeleton-line short"></div>

      <div className="job-card-footer">

        <div className="skeleton skeleton-text small"></div>

        <div className="skeleton skeleton-button"></div>

      </div>

    </article>
  );
}