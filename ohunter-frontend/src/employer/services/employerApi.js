const API_BASE = "";

function buildQuery(query = {}) {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, value);
    }
  });

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
}

function getStoredToken() {
  const auth = JSON.parse(
    localStorage.getItem("ohunter.auth") || "{}"
  );

  return auth.token || "";
}

async function parseResponse(response) {
  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  const text = await response.text();
  return text ? { message: text } : {};
}

async function request(path, options = {}) {
  const headers = new Headers(options.headers || {});
  const token = options.token || getStoredToken();

  if (!headers.has("Content-Type") && options.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(
    `${API_BASE}${path}${buildQuery(options.query)}`,
    {
      method: options.method || "GET",
      headers,
      body:
        options.body !== undefined
          ? JSON.stringify(options.body)
          : undefined,
    }
  );

  const payload = await parseResponse(response);

  if (!response.ok) {
    throw payload;
  }

  return payload;
}

export function getEmployerDashboard(employerId) {
  return request(`/api/employer/${employerId}/dashboard`);
}

export function getEmployerJobs(employerId) {
  return request(`/api/employer/${employerId}/jobs`);
}

export function getEmployerJobDetails(employerId, jobId) {
  return request(`/api/employer/${employerId}/jobs/${jobId}`);
}

export function getEmployerApplicants(employerId, jobId) {
  return request(`/api/employer/${employerId}/jobs/${jobId}/applications`);
}

export function getEmployerApplicationCount(employerId, jobId) {
  return request(`/api/employer/${employerId}/jobs/${jobId}/applications/count`);
}

export function getEmployerRecentApplications(employerId) {
  return request(`/api/employer/${employerId}/applications/recent`);
}

export function getEmployerApplicationStatus(employerId, jobId) {
  return request(`/api/employer/${employerId}/jobs/${jobId}/applications/status`);
}

export function updateEmployerApplicationStatus(employerId, applicationId, status) {
  return request(`/api/employer/applications/${applicationId}/status`, {
    method: "PUT",
    query: { employerId },
    body: { status },
  });
}

export function createEmployerJob(employerId, jobPayload) {
  return request("/api/jobs", {
    method: "POST",
    query: { employerId },
    body: jobPayload,
  });
}

export function updateEmployerJob(jobId, jobPayload) {
  return request(`/api/jobs/${jobId}`, {
    method: "PUT",
    body: jobPayload,
  });
}

export function deleteEmployerJob(jobId) {
  return request(`/api/jobs/${jobId}`, {
    method: "DELETE",
  });
}
