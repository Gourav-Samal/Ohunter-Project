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

  const keywordFromUrl = searchParams.get("keyword") || "";

  const {
    jobs,
    loading,
    error,
    filters,
    updateFilters,
    clearFilters,
    reload,
  } = useJobs();

  useEffect(() => {

    if (keywordFromUrl) {
      updateFilters({
        keyword: keywordFromUrl,
      });
    }

    reload();

  }, [keywordFromUrl]);

  return (
      <main className="jobs-page">

        {/* Hero */}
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

        {/* Jobs */}
        <section className="jobs-container">

          {/* Search */}
          <JobSearch
              initialKeyword={keywordFromUrl || filters.keyword}
              onSearch={(keyword) => {
                updateFilters({
                  keyword,
                });
              }}
          />

          {/* Categories */}
          <JobCategoryTabs
              selected={filters.category || "All Jobs"}
              onChange={(category) =>
                  updateFilters({
                    category,
                  })
              }
          />

          {/* Filters */}
          <JobFilters
              filters={filters}
              onFilterChange={updateFilters}
              onSearch={reload}
              onClear={clearFilters}
          />

          {/* Error */}
          {error && (
              <div className="jobs-error">
                {error}
              </div>
          )}

          {/* Job List */}
          <JobGrid
              jobs={jobs}
              loading={loading}
          />

        </section>

      </main>
  );
}