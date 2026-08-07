import React, { useState } from "react";
import useNotifications from "../hooks/useNotifications";
import NotificationItem from "../components/NotificationItem";
import "../css/NotificationsPage.css";

export default function NotificationsPage() {
    const {
        notifications,
        loading,
        readNotification,
        readAllNotifications,
        removeNotification,
    } = useNotifications();

    const [filter, setFilter] = useState("ALL");

    const filteredNotifications = notifications.filter((notification) => {
        if (filter === "UNREAD") return !notification.isRead;
        if (filter === "READ") return notification.isRead;
        return true;
    });

    return (
        <div className="notifications-page">

            <div className="notifications-header">
                <div>
                    <h2>Notifications</h2>
                    <p>Stay updated with your latest activities.</p>
                </div>

                <button
                    className="btn btn-primary"
                    onClick={readAllNotifications}
                >
                    Mark All Read
                </button>
            </div>

            <div className="notification-filters">
                <button
                    className={filter === "ALL" ? "active" : ""}
                    onClick={() => setFilter("ALL")}
                >
                    All
                </button>

                <button
                    className={filter === "UNREAD" ? "active" : ""}
                    onClick={() => setFilter("UNREAD")}
                >
                    Unread
                </button>

                <button
                    className={filter === "READ" ? "active" : ""}
                    onClick={() => setFilter("READ")}
                >
                    Read
                </button>
            </div>

            <div className="notifications-container">

                {loading && (
                    <div className="notification-empty">
                        Loading notifications...
                    </div>
                )}

                {!loading && filteredNotifications.length === 0 && (
                    <div className="notification-empty">
                        No notifications found.
                    </div>
                )}

                {!loading &&
                    filteredNotifications.map((notification) => (
                        <NotificationItem
                            key={notification.id}
                            notification={notification}
                            onRead={() => readNotification(notification.id)}
                            onDelete={() => removeNotification(notification.id)}
                        />
                    ))}

            </div>

        </div>
    );
}