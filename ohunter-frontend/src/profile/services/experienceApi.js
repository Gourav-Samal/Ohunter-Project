const API_BASE = "http://localhost:8080";

async function parseResponse(response) {
    const contentType = response.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
        return response.json();
    }

    const text = await response.text();
    return text ? { message: text, status: response.status } : { status: response.status };
}

async function request(path, options = {}) {

    const auth = JSON.parse(
        localStorage.getItem("ohunter.auth") || "{}"
    );

    const token = auth.token;

    const headers = new Headers(options.headers || {});

    headers.set("Authorization", `Bearer ${token}`);

    if (!headers.has("Content-Type") && options.body) {
        headers.set("Content-Type", "application/json");
    }

    const response = await fetch(
        `${API_BASE}/api/experience${path}`,
        {
            method: options.method || "GET",
            headers,
            body: options.body
                ? JSON.stringify(options.body)
                : undefined
        }
    );

    const payload = await parseResponse(response);

    if (!response.ok) {
        throw payload;
    }

    return payload;
}

/*
    APIs
*/

export function getExperiences(userId) {

    return request(`/${userId}`);

}

export function createExperience(userId, data) {

    return request(`/${userId}`, {

        method: "POST",

        body: data

    });

}

export function updateExperience(id, data) {

    return request(`/${id}`, {

        method: "PUT",

        body: data

    });

}

export function deleteExperience(id) {

    return request(`/${id}`, {

        method: "DELETE"

    });

}
