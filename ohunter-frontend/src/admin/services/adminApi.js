const API_BASE_URL = "http://localhost:8080/api";

function getToken() {
  const auth = JSON.parse(localStorage.getItem("ohunter.auth") || "{}");
  return auth.token || "";
}

async function request(url, options = {}) {
  const token = getToken();

  const response = await fetch(`${API_BASE_URL}${url}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "API Request Failed");
  }

  return data;
}

/* ===========================
   Dashboard APIs
=========================== */

export const getDashboardStats = () =>
  request("/admin/dashboard");

/* ===========================
   User Management APIs
=========================== */

export const getUsers = () =>
  request("/admin/users");

export const banUser = (userId) =>
  request(`/admin/users/${userId}/ban`, {
    method: "PUT",
  });

export const unbanUser = (userId) =>
  request(`/admin/users/${userId}/unban`, {
    method: "PUT",
  });

export const deleteUser = (userId) =>
  request(`/admin/users/${userId}`, {
    method: "DELETE",
  });

/* ===========================
   Job Management APIs
=========================== */

export const getJobs = () =>
  request("/admin/jobs");

export const deleteJob = (jobId) =>
  request(`/admin/jobs/${jobId}`, {
    method: "DELETE",
  });

/* ===========================
   Applications APIs
=========================== */

export const getApplications = () =>
  request("/admin/applications");

/* ===========================
   Companies APIs
=========================== */

export const getCompanies = () =>
  request("/companies");

export const createCompany = (company) =>
  request("/companies", {
    method: "POST",
    body: JSON.stringify(company),
  });

export const deleteCompany = (id) =>
  request(`/companies/${id}`, {
    method: "DELETE",
  });

/* ===========================
   Reports APIs
=========================== */

export const getReports = () =>
  request("/admin/reports");