const API_BASE = "";

async function parseResponse(response) {
  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  const text = await response.text();
  return text ? { message: text } : {};
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}/api/public/profile${path}`, {
    method: options.method || "GET",
    headers: options.headers,
  });

  if (options.responseType === "blob") {
    if (!response.ok) {
      throw new Error("Failed to download resource.");
    }

    return response.blob();
  }

  const payload = await parseResponse(response);

  if (!response.ok) {
    throw payload;
  }

  return payload;
}

export function getPublicProfile(userId) {
  return request(`/${userId}`);
}

export function downloadResume(userId) {
  return request(`/${userId}/resume`, {
    responseType: "blob",
  });
}
