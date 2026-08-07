const API_BASE = "http://localhost:8080";

async function request(path, options = {}) {

    const auth = JSON.parse(
        localStorage.getItem("ohunter.auth") || "{}"
    );

    const token = auth.token || "";

    const headers = new Headers(options.headers || {});

    if (!headers.has("Content-Type") && options.body) {
        headers.set("Content-Type", "application/json");
    }

    if (token) {
        headers.set("Authorization", `Bearer ${token}`);
    }

    const response = await fetch(
        `${API_BASE}/api/education${path}`,
        {
            method: options.method || "GET",
            headers,
            body: options.body
                ? JSON.stringify(options.body)
                : undefined
        }
    );

    let payload = {};

    const contentType = response.headers.get("content-type");

    if (contentType && contentType.includes("application/json")) {

        payload = await response.json();

    } else {

        payload = await response.text();

    }

    if (!response.ok) {

        throw payload;

    }

    return payload;

}

/*
|--------------------------------------------------------------------------
| Education APIs
|--------------------------------------------------------------------------
*/

export function getEducations(userId) {

    return request(`/${userId}`);

}

export function createEducation(userId, education) {

    return request(`/${userId}`, {

        method: "POST",

        body: education

    });

}

export function updateEducation(educationId, education) {

    return request(`/${educationId}`, {

        method: "PUT",

        body: education

    });

}

export function deleteEducation(educationId) {

    return request(`/${educationId}`, {

        method: "DELETE"

    });

}