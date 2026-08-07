import React from "react";
import { formatNotificationTime, getNotificationIcon } from "../utils/notificationUtils";
import { FiCheckCircle, FiClock, FiTrash2 } from "react-icons/fi";

export default function NotificationItem({ notification, onRead, onDelete }) {
  const icon = getNotificationIcon(notification.type || "SYSTEM");

  return (
    <div className={`notification-item ${notification.isRead ? "" : "unread"}`}>
      <div className="notification-avatar">
        {notification.senderProfilePhoto ? (
          <img
            src={notification.senderProfilePhoto}
            alt={notification.senderName || "Notification"}
          />
        ) : (
          <div className="notification-avatar-fallback" aria-hidden="true">
            {icon}
          </div>
        )}
      </div>

      <div className="notification-content">
        <div className="notification-title-row">
          <h6>{notification.title}</h6>
          {!notification.isRead && <span className="notification-dot" />}
        </div>

        <p>{notification.message}</p>

        <small>
          <FiClock size={12} />
          {formatNotificationTime(notification.createdAt)}
        </small>
      </div>

      <div className="notification-actions">
        {!notification.isRead && (
          <button className="notification-btn" type="button" onClick={onRead} title="Mark as Read">
            <FiCheckCircle size={16} />
          </button>
        )}

        <button className="notification-btn delete" type="button" onClick={onDelete} title="Delete">
          <FiTrash2 size={16} />
        </button>
      </div>
    </div>
  );
}