import { useCallback, useEffect, useState } from "react";

import {
  getAllJobs,
  searchJobs,
  getJobsByLocation,
  getFresherJobs,
} from "../services/jobApi";

export default function useJobs(initialFilters = {}) {

  const [jobs, setJobs] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
  keyword: "",
  location: "",
  jobType: "All",
  salary: 50000,
  fresher: false,
  ...initialFilters,
});

  const loadJobs = useCallback(async () => {

    try {

      setLoading(true);

      setError("");

      let data = [];

      if (filters.fresher) {

  data = await getFresherJobs();

} else if (filters.location) {

  data = await getJobsByLocation(filters.location);

} else if (filters.keyword) {

  data = await searchJobs(filters.keyword);

} else {

  data = await getAllJobs();

}

// Frontend-only filtering
if (filters.jobType && filters.jobType !== "All") {
  data = data.filter(
    (job) =>
      job.jobType
        ?.replaceAll("_", " ")
        .toLowerCase() === filters.jobType.toLowerCase()
  );
}

      setJobs(data);

    } catch (err) {

      console.error(err);

      setError("Failed to load jobs.");

    } finally {

      setLoading(false);

    }

  }, [filters]);

  useEffect(() => {

    loadJobs();

  }, [loadJobs]);

  const updateFilters = (newFilters) => {

    setFilters((prev) => ({
      ...prev,
      ...newFilters,
    }));

  };

  const clearFilters = () => {

    setFilters({
      keyword: "",
      location: "",
      jobType: "All",
      salary: 50000,
      fresher: false,
    });

  };

  return {
    jobs,
    loading,
    error,
    filters,
    updateFilters,
    clearFilters,
    reload: loadJobs,
  };

}