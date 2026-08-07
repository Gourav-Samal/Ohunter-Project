import React from "react";
import "../css/NotificationBell.css";

export default function NotificationBadge({ count }) {
    if (!count || count <= 0) return null;

    return (
        <span className="notification-badge">
      {count > 99 ? "99+" : count}
    </span>
    );
}