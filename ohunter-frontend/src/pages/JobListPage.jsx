import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import JobCard from "../components/JobCard";
import JobCategoryTabs from "../components/JobCategoryTabs";
import JobFiltersPanel from "../components/JobFiltersPanel";
import Toast from "../components/Toast";
import { filterByLocation, getAllJobs, getFresherJobs, searchJobs } from "../api";
import { useToast } from "../hooks/useToast";
import { getCompanyName, isFresherFriendly } from "../utils/jobUtils";

function JobCardSkeleton() {
  return (
    <article className="job-card card skeleton-card" aria-hidden="true">
      <div className="skeleton skeleton-line large" />
      <div className="skeleton skeleton-line medium" />
      <div className="job-card-meta">
        <div className="skeleton skeleton-chip" />
        <div className="skeleton skeleton-chip" />
      </div>
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-line short" />
    </article>
  );
}

function matchesKeyword(job, keyword) {
  const haystack = [job?.title, getCompanyName(job), job?.requiredSkills, job?.description]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return haystack.includes(keyword.toLowerCase());
}

function detectCategory(job) {
  const source = `${job?.title || ""} ${job?.description || ""} ${job?.requiredSkills || ""}`.toLowerCase();
  if (/(react|frontend|ui|tailwind|css|javascript|next)/.test(source)) return "frontend";
  if (/(spring|java|backend|api|mysql|node|django|python)/.test(source)) return "backend";
  if (/(data|ml|ai|analytics|analyst|science)/.test(source)) return "data-science";
  if (/(devops|cloud|docker|kubernetes|aws|ci\/cd)/.test(source)) return "devops";
  if (/(ux|ui\/ux|designer|figma|design)/.test(source)) return "ui-ux";
  return "all";
}

export default function JobListPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const urlKeyword = searchParams.get("keyword") || "";
  const { toast, showToast } = useToast();
  const [allJobs, setAllJobs] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState(urlKeyword);
  const [location, setLocation] = useState("");
  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");
  const [fresherOnly, setFresherOnly] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [showBackToTop, setShowBackToTop] = useState(false);

  const isEmpty = useMemo(() => !loading && jobs.length === 0, [jobs.length, loading]);

  async function loadJobs(overrides = {}) {
    const nextKeyword = overrides.keyword ?? keyword;
    const nextLocation = overrides.location ?? location;
    const nextSalaryMin = overrides.salaryMin ?? salaryMin;
    const nextSalaryMax = overrides.salaryMax ?? salaryMax;
    const nextFresher = overrides.fresherOnly ?? fresherOnly;

    setLoading(true);

    try {
      let data;
      const hasKeyword = nextKeyword.trim().length > 0;
      const hasLocation = nextLocation.trim().length > 0;

      if (nextFresher && !hasKeyword && !hasLocation && nextSalaryMin === "" && nextSalaryMax === "") {
        data = await getFresherJobs();
      } else if (hasKeyword && !hasLocation && !nextFresher && nextSalaryMin === "" && nextSalaryMax === "") {
        data = await searchJobs(nextKeyword.trim());
      } else if (hasLocation && !hasKeyword && !nextFresher && nextSalaryMin === "" && nextSalaryMax === "") {
        data = await filterByLocation(nextLocation.trim());
      } else {
        data = await getAllJobs();
        data = (Array.isArray(data) ? data : []).filter((job) => {
          const keywordMatch = hasKeyword ? matchesKeyword(job, nextKeyword.trim()) : true;
          const locationMatch = hasLocation
            ? (job.location || "").toLowerCase().includes(nextLocation.trim().toLowerCase())
            : true;
          const fresherMatch = nextFresher ? isFresherFriendly(job) : true;
          const jobMinSalary = Number(job?.salaryMin ?? job?.minSalary ?? 0);
          const jobMaxSalary = Number(job?.salaryMax ?? job?.maxSalary ?? 0);
          const minFilter = nextSalaryMin === "" ? null : Number(nextSalaryMin);
          const maxFilter = nextSalaryMax === "" ? null : Number(nextSalaryMax);
          const salaryMatch =
            (minFilter === null || jobMaxSalary >= minFilter) &&
            (maxFilter === null || jobMinSalary <= maxFilter);
          return keywordMatch && locationMatch && fresherMatch && salaryMatch;
        });
      }

      const normalized = Array.isArray(data) ? data : [];
      setAllJobs(normalized);
    } catch (error) {
      setAllJobs([]);
      showToast(error?.message || error?.error || "Unable to load jobs right now.", "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-run the search when the URL contains a keyword (e.g. from the landing page search).
  useEffect(() => {
    if (urlKeyword && urlKeyword !== keyword) {
      setKeyword(urlKeyword);
      loadJobs({ keyword: urlKeyword });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlKeyword]);

  useEffect(() => {
    function handleScroll() {
      setShowBackToTop(window.scrollY > 300);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const nextJobs =
      activeCategory === "all"
        ? allJobs
        : allJobs.filter((job) => detectCategory(job) === activeCategory);
    setJobs(nextJobs);
  }, [activeCategory, allJobs]);

  function handleClearFilters() {
    setKeyword("");
    setLocation("");
    setSalaryMin("");
    setSalaryMax("");
    setFresherOnly(false);
    setActiveCategory("all");
    loadJobs({
      keyword: "",
      location: "",
      salaryMin: "",
      salaryMax: "",
      fresherOnly: false,
    });
  }

  return (
    <main className="page-container jobs-page jobs-portal-page">
      <Toast {...toast} />

      <JobCategoryTabs activeCategory={activeCategory} onChange={setActiveCategory} />

      <JobFiltersPanel
        keyword={keyword}
        location={location}
        salaryMin={salaryMin}
        salaryMax={salaryMax}
        fresherOnly={fresherOnly}
        loading={loading}
        onKeywordChange={setKeyword}
        onLocationChange={setLocation}
        onSalaryMinChange={setSalaryMin}
        onSalaryMaxChange={setSalaryMax}
        onFresherChange={setFresherOnly}
        onSubmit={(event) => {
          event.preventDefault();
          loadJobs();
        }}
        onClear={handleClearFilters}
        onResetAll={handleClearFilters}
      />

      <section className="jobs-grid-wrap jobs-portal-grid">
        {loading ? (
          Array.from({ length: 8 }).map((_, index) => <JobCardSkeleton key={index} />)
        ) : isEmpty ? (
          <EmptyState
            icon="Search"
            title="No jobs found"
            message="Try adjusting your filters to uncover more opportunities."
            actionLabel="Clear Filters"
            onAction={handleClearFilters}
          />
        ) : (
          jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onClick={() => navigate(`/jobs/${job.id}`)}
            />
          ))
        )}
      </section>

      {showBackToTop ? (
        <button
          className="back-to-top"
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑ Top
        </button>
      ) : null}
    </main>
  );
}
