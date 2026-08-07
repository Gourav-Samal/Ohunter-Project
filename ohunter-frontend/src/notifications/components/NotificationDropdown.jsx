import React from "react";
import { FiBell, FiCheck } from "react-icons/fi";
import NotificationItem from "./NotificationItem";
import "../css/NotificationDropdown.css";

export default function NotificationDropdown({
  notifications,
  loading,
  onRead,
  onReadAll,
  onDelete,
  onViewAll,
}) {
  return (
    <div className="notification-dropdown" role="menu" aria-label="Notifications">
      <div className="notification-header">
        <div>
          <h5>
            <FiBell size={16} /> Notifications
          </h5>
          <p>Latest updates for your account</p>
        </div>

        {notifications.length > 0 && (
          <button className="notification-read-all" type="button" onClick={onReadAll}>
            <FiCheck size={14} /> Mark all read
          </button>
        )}
      </div>

      <div className="notification-list">
        {loading && <div className="notification-empty">Loading your updates...</div>}

        {!loading && notifications.length === 0 && (
          <div className="notification-empty">You’re all caught up.</div>
        )}

        {!loading &&
          notifications.slice(0, 5).map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onRead={() => onRead(notification.id)}
              onDelete={() => onDelete(notification.id)}
            />
          ))}
      </div>

      {notifications.length > 5 && (
        <div className="notification-footer">
          <button className="notification-view-all" type="button" onClick={onViewAll}>
            View all notifications
          </button>
        </div>
      )}
    </div>
  );
}