const API_BASE = "";

function getToken() {
    const storedAuth = JSON.parse(localStorage.getItem("ohunter.auth") || "{}");
    return storedAuth.token || "";
}

async function request(path, options = {}) {

    const headers = new Headers(options.headers || {});

    if (!headers.has("Content-Type") && options.body !== undefined) {
        headers.set("Content-Type", "application/json");
    }

    const token = getToken();

    if (token) {
        headers.set("Authorization", `Bearer ${token}`);
    }

    const response = await fetch(`${API_BASE}/api${path}`, {
        method: options.method || "GET",
        headers,
        body: options.body ? JSON.stringify(options.body) : undefined,
    });

    let data = {};

    try {
        data = await response.json();
    } catch (e) {}

    if (!response.ok) {
        throw data;
    }

    return data;
}

/* ===========================
   Connection Request
=========================== */

export function sendConnectionRequest(receiverId) {
    return request(`/connections/request/${receiverId}`, {
        method: "POST",
    });
}

export function acceptConnection(connectionId) {
    return request(`/connections/${connectionId}/accept`, {
        method: "PUT",
    });
}

export function rejectConnection(connectionId) {
    return request(`/connections/${connectionId}/reject`, {
        method: "PUT",
    });
}

export function cancelConnection(connectionId) {
    return request(`/connections/${connectionId}/cancel`, {
        method: "PUT",
    });
}

/* ===========================
   Connection Management
=========================== */

export function removeConnection(connectionId) {
    return request(`/connections/${connectionId}/remove`, {
        method: "DELETE",
    });
}

export function blockConnection(connectionId) {
    return request(`/connections/${connectionId}/block`, {
        method: "PUT",
    });
}

export function unblockConnection(connectionId) {
    return request(`/connections/${connectionId}/unblock`, {
        method: "PUT",
    });
}

/* ===========================
   Lists
=========================== */

export function getMyConnections() {
    return request("/connections");
}

export function getPendingRequests() {
    return request("/connections/pending");
}

export function getSentRequests() {
    return request("/connections/sent");
}

export function getBlockedUsers() {
    return request("/connections/blocked");
}

/* ===========================
   Status
=========================== */

export function getConnectionStatus(userId) {
    return request(`/connections/status/${userId}`);
}

export function getConnectionCount() {
    return request("/connections/count");
}

export function getPendingCount() {
    return request("/connections/pending/count");
}

export function getSentCount() {
    return request("/connections/sent/count");
}

/* ===========================
   Search
=========================== */

export function searchConnections(keyword) {
    return request(`/connections/search?keyword=${encodeURIComponent(keyword)}`);
}

/* ===========================
   Mutual Connections
=========================== */

export function getMutualConnections(userId) {
    return request(`/connections/mutual/${userId}`);
}