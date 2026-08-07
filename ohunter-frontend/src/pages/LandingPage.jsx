import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import JobCard from "../components/JobCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { getAllJobs } from "../api";
import { useAuth } from "../context/AuthContext";
import PublicProfileActions from "../components/PublicProfileActions";
import Hero from "../landing/components/Hero";
import AnimatedBackground from "../landing/components/AnimatedBackground";
import FloatingJobCard from "../landing/components/FloatingJobCard";
import DashboardPreview from "../landing/components/DashboardPreview";
import StatsCard from "../landing/components/StatsCard";
import Footer from "../landing/components/Footer";
function LandingSkeleton() {
  return (
    <section className="page-container jobs-preview-section">
      <div className="section-heading">
        <span className="badge">Live openings</span>
        <h2>Loading real jobs from OHunter.</h2>
      </div>

      <div className="jobs-grid-wrap">
        {[0, 1, 2, 3].map((item) => (
          <article className="job-card card skeleton-card" key={item}>
            <div className="skeleton skeleton-line large" />
            <div className="skeleton skeleton-line medium" />
            <div className="job-card-meta">
              <div className="skeleton skeleton-chip" />
              <div className="skeleton skeleton-chip" />
              <div className="skeleton skeleton-chip" />
            </div>
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line short" />
          </article>
        ))}
      </div>
    </section>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();
  const { isAuthenticated, isEmployer, isJobseeker, fullName } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 16);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let active = true;

    async function loadJobs() {
      setLoading(true);
      setError("");

      try {
        const data = await getAllJobs();
        if (!active) return;
        setJobs(Array.isArray(data) ? data : []);
      } catch (requestError) {
        if (!active) return;
        setJobs([]);
        setError(requestError?.message || requestError?.error || "Unable to load jobs right now.");
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadJobs();
    return () => {
      active = false;
    };
  }, []);

  const recentJobs = useMemo(
    () =>
      [...jobs]
        .sort((first, second) => new Date(second?.createdAt || 0) - new Date(first?.createdAt || 0))
        .slice(0, 4),
    [jobs],
  );

  const companyCount = useMemo(
    () =>
      new Set(
        jobs
          .map((job) => job?.company?.name || job?.companyName)
          .filter(Boolean),
      ).size,
    [jobs],
  );

  const fresherCount = useMemo(
    () => jobs.filter((job) => Boolean(job?.fresherFriendly || job?.minExperience === 0)).length,
    [jobs],
  );

  const remoteCount = useMemo(
    () =>
      jobs.filter((job) => {
        const location = `${job?.location || ""}`.toLowerCase();
        const type = `${job?.jobType || ""}`.toLowerCase();
        return location.includes("remote") || type.includes("remote");
      }).length,
    [jobs],
  );

  const stats = useMemo(
    () => [
      { label: "Live Jobs", value: jobs.length },
      { label: "Hiring Companies", value: companyCount },
      { label: "Fresher Friendly", value: fresherCount },
      { label: "Remote Roles", value: remoteCount },
    ],
    [companyCount, fresherCount, jobs.length, remoteCount],
  );

  const heroTitle = isAuthenticated
    ? `Welcome back${fullName ? `, ${fullName}` : ""}`
    : "Find Your Dream Job";

  const heroCopy = isEmployer
    ? "Post, manage, and track your openings with real-time data from your OHunter workspace."
    : "Build your professional profile, explore exciting job opportunities, and connect with recruiters on OHunter.";

  const primaryCta = isEmployer
    ? { label: "Go to Dashboard", to: "/employer/dashboard" }
    : isAuthenticated && isJobseeker
      ? { label: "Browse Live Jobs", to: "/jobs" }
      : { label: "Browse Live Jobs", to: "/jobs" };

  const secondaryCta = isAuthenticated
    ? { label: "My Profile", to: "/profile" }
    : { label: "Create Account", to: "/register" };

  return (
    <main className="landing-page">
     <>
    <AnimatedBackground />

    <Hero
        heroTitle={heroTitle}
        heroCopy={heroCopy}
        primaryCta={primaryCta}
        secondaryCta={secondaryCta}
        jobs={jobs}
        loading={loading}
        error={error}
        isAuthenticated={isAuthenticated}
        isJobseeker={isJobseeker}
         />
          </>

      <section className={`page-container stats-bar landing-stats-grid ${mounted ? "is-animated" : ""}`}>
        {stats.map((stat, index) => (
          <article
            className="stat-card card"
            key={stat.label}
            style={{ ["--enter-delay"]: `${index * 70}ms` }}
          >
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </article>
        ))}
      </section>

      {loading ? <LandingSkeleton /> : null}

      {!loading ? (
        <section className="page-container jobs-preview-section">
          <div className="section-heading landing-section-heading">
            <div>
              <span className="badge">Live openings</span>
              <h2>Recent jobs from your backend</h2>
            </div>
            <Link className="btn-outline" to="/jobs">
              View all jobs
            </Link>
          </div>

          {recentJobs.length > 0 ? (
            <div className="jobs-grid-wrap">
              {recentJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onClick={() => navigate(`/jobs/${job.id}`)}
                />
              ))}
            </div>
          ) : (
            <article className="card page-card empty-state landing-empty-state">
              <div className="empty-illustration" aria-hidden="true">+</div>
              <h2>No jobs posted yet</h2>
              <p>
                When jobs are created from the backend, they will appear here automatically.
              </p>
              <Link className="btn-primary" to={isEmployer ? "/employer/post-job" : "/jobs"}>
                {isEmployer ? "Post the first job" : "Browse Jobs"}
              </Link>
            </article>
          )}
        </section>
      ) : null}

      <section className="page-container features-section">
        <div className="section-heading">
          <span className="badge">Platform highlights</span>
          <h2>Built for hiring flow, not static demo content.</h2>
        </div>

        <div className="features-grid">
          <article className="feature-card card">
            <h3>Live job feed</h3>
            <p>Home page cards now render directly from your backend job APIs.</p>
          </article>
          <article className="feature-card card">
            <h3>Role-aware actions</h3>
            <p>Employers, jobseekers, and guests now see actions that match their account flow.</p>
          </article>
          <article className="feature-card card">
            <h3>Profile-ready navigation</h3>
            <p>Your profile, applications, employer tools, and public profile routes stay inside the same app shell.</p>
          </article>
        </div>
      </section>

      <section className="page-container footer-banner card">
        <div>
          <span className="badge">Next step</span>
          <h2>{isAuthenticated ? "Keep building your OHunter profile." : "Start with a real account."}</h2>
        </div>
        <Link className="btn-primary" to={isAuthenticated ? "/profile" : "/register"}>
          {isAuthenticated ? "Open Profile" : "Register"}
        </Link>
      </section>
    </main>
  );
}
