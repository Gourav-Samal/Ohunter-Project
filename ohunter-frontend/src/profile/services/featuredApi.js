const API_BASE = "http://localhost:8080";

function getToken() {

    const auth = JSON.parse(
        localStorage.getItem("ohunter.auth") || "{}"
    );

    return auth.token;

}

async function parseResponse(response) {

    const contentType =
        response.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
        return response.json();
    }

    return {};

}

export async function getFeatured(userId) {

    const response = await fetch(
        `${API_BASE}/api/profile/${userId}/featured`,
        {
            headers: {
                Authorization: `Bearer ${getToken()}`
            }
        }
    );

    const payload = await parseResponse(response);

    if (!response.ok) {
        throw payload;
    }

    return payload;

}

export async function createFeatured(userId, featured) {

    const response = await fetch(
        `${API_BASE}/api/profile/${userId}/featured`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getToken()}`
            },
            body: JSON.stringify(featured)
        }
    );

    const payload = await parseResponse(response);

    if (!response.ok) {
        throw payload;
    }

    return payload;

}

export async function updateFeatured(
    userId,
    featuredId,
    featured
) {

    const response = await fetch(
        `${API_BASE}/api/profile/${userId}/featured/${featuredId}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getToken()}`
            },
            body: JSON.stringify(featured)
        }
    );

    const payload = await parseResponse(response);

    if (!response.ok) {
        throw payload;
    }

    return payload;

}

export async function deleteFeatured(
    userId,
    featuredId
) {

    const response = await fetch(
        `${API_BASE}/api/profile/${userId}/featured/${featuredId}`,
        {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${getToken()}`
            }
        }
    );

    if (!response.ok) {
        throw await parseResponse(response);
    }

}