import { request } from "../../api";

export function getNotifications() {
    return request("/notifications");
}

export function getUnreadCount() {
    return request("/notifications/unread-count");
}

export function markAsRead(notificationId) {
    return request(`/notifications/${notificationId}/read`, {
        method: "PUT",
    });
}

export function markAllAsRead() {
    return request("/notifications/read-all", {
        method: "PUT",
    });
}

export function deleteNotification(notificationId) {
    return request(`/notifications/${notificationId}`, {
        method: "DELETE",
    });
}