import {
  getAllJobs as fetchAllJobs,
  getJobById as fetchJobById,
  searchJobs as searchJobsApi,
  filterByLocation as filterByLocationApi,
  getFresherJobs as getFresherJobsApi,
  getEmployerJobs as getEmployerJobsApi,
} from "../../api";

export function getAllJobs(filters = {}) {
  return fetchAllJobs(filters);
}

export function getJobById(id) {
  return fetchJobById(id);
}

export function searchJobs(keyword) {
  return searchJobsApi(keyword);
}

export function getJobsByLocation(city) {
  return filterByLocationApi(city);
}

export function getFresherJobs() {
  return getFresherJobsApi();
}

export function getEmployerJobs(employerId, token) {
  return getEmployerJobsApi(employerId, token);
}