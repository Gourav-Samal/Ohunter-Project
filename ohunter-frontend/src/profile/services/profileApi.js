const API_BASE = "http://localhost:8080";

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
export function getProfile(userId) {
  return request(`/${userId}`);
}

async function uploadImage(userId, fieldName, file, path, method) {
  const storedAuth = JSON.parse(
    localStorage.getItem("ohunter.auth") || "{}"
  );

  const formData = new FormData();

  formData.append(fieldName, file);

  const response = await fetch(
    `${API_BASE}/api/profile/${userId}/${path}`,
    {
      method,
      headers: {
        Authorization: `Bearer ${storedAuth.token}`,
      },
      body: formData,
    }
  );

  const payload = await parseResponse(response);

  if (!response.ok) {
    throw payload;
  }

  return payload;
}

export async function uploadResume(userId, file) {

  const storedAuth = JSON.parse(
    localStorage.getItem("ohunter.auth") || "{}"
  );

  const formData = new FormData();

  formData.append("resume", file);

  const response = await fetch(
    `${API_BASE}/api/profile/${userId}/resume`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${storedAuth.token}`,
      },
      body: formData,
    }
  );

  const payload = await parseResponse(response);

  if (!response.ok) {
    throw payload;
  }

  return payload;
}
export async function updateResume(userId, file) {

  const storedAuth = JSON.parse(
    localStorage.getItem("ohunter.auth") || "{}"
  );

  const formData = new FormData();

  formData.append("resume", file);

  const response = await fetch(
    `${API_BASE}/api/profile/${userId}/resume`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${storedAuth.token}`,
      },
      body: formData,
    }
  );

  const payload = await parseResponse(response);

  if (!response.ok) {
    throw payload;
  }

  return payload;
}
export function getResume(userId) {

  return request(`/${userId}/resume`);

}
export function deleteResume(userId) {

  return request(`/${userId}/resume`, {
    method: "DELETE",
  });

}

export async function downloadResume(userId) {

  const storedAuth = JSON.parse(
    localStorage.getItem("ohunter.auth") || "{}"
  );

  const response = await fetch(
    `${API_BASE}/api/profile/${userId}/resume/download`,
    {
      headers: {
        Authorization: `Bearer ${storedAuth.token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to download resume.");
  }

  const blob = await response.blob();

  const url = window.URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = "Resume.pdf";

  document.body.appendChild(link);

  link.click();

  link.remove();

  window.URL.revokeObjectURL(url);
}

export function updateProfile(userId, profile) {
  return request(`/${userId}`, {
    method: "PUT",
    body: profile,
  });
}

export function createProfile(userId) {
  return request(`/${userId}`, {
    method: "POST",
  });
}

export function getProfilePhoto(userId) {
  return request(`/${userId}/photo`);
}

export function uploadProfilePhoto(userId, file) {
  return uploadImage(userId, "photo", file, "photo", "POST");
}

export function updateProfilePhoto(userId, file) {
  return uploadImage(userId, "photo", file, "photo", "PUT");
}

export function deleteProfilePhoto(userId) {
  return request(`/${userId}/photo`, {
    method: "DELETE",
  });
}

export function getBanner(userId) {
  return request(`/${userId}/banner`);
}

export function uploadBanner(userId, file) {
  return uploadImage(userId, "banner", file, "banner", "POST");
}

export function updateBanner(userId, file) {
  return uploadImage(userId, "banner", file, "banner", "PUT");
}

export function deleteBanner(userId) {
  return request(`/${userId}/banner`, {
    method: "DELETE",
  });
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

  const storedAuth = JSON.parse(
    localStorage.getItem("ohunter.auth") || "{}"
  );

  const token = options.token || storedAuth.token || "";

  const headers = new Headers(options.headers || {});

  if (!headers.has("Content-Type") && options.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(
    `${API_BASE}/api/profile${path}${buildQuery(options.query)}`,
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
