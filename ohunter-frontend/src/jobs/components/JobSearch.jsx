import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import JobCategoryTabs from "../components/JobCategoryTabs";
import JobFilters from "../components/JobFilters";
import JobGrid from "../components/JobGrid";
import JobSearch from "../components/JobSearch";
import useJobs from "../hooks/useJobs";
import "../styles/Jobs.css";

export default function JobListPage() {

  const [searchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") || "";

  const {
    jobs,
    loading,
    error,
    filters,
    updateFilters,
    clearFilters,
  } = useJobs({
    keyword,
  });

  useEffect(() => {
    if (keyword !== filters.keyword) {
      updateFilters({
        keyword,
      });
    }
  }, [keyword]);

  return (
      <main className="jobs-page">

        <section className="jobs-hero">
          <div className="jobs-hero-content">
          <span className="jobs-badge">
            OHunter Jobs
          </span>

            <h1>Find Your Dream Job</h1>

            <p>
              Explore thousands of verified jobs from top companies across India.
            </p>
          </div>
        </section>

        <section className="jobs-container">

          <JobSearch
              initialKeyword={filters.keyword}
              onSearch={(keyword) =>
                  updateFilters({ keyword })
              }
          />

          <JobCategoryTabs
              selected={filters.category || "All Jobs"}
              onChange={(category) =>
                  updateFilters({ category })
              }
          />

          <JobFilters
              filters={filters}
              onFilterChange={updateFilters}
              onClear={clearFilters}
          />

          {error && (
              <div className="jobs-error">
                {error}
              </div>
          )}

          <JobGrid
              jobs={jobs}
              loading={loading}
          />

        </section>
      </main>
  );
}