import React, { useEffect, useRef, useState } from "react";
import { FiBell } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import useNotifications from "../hooks/useNotifications";
import NotificationDropdown from "./NotificationDropdown";
import "../css/NotificationBell.css";

export default function NotificationBell() {
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const [open, setOpen] = useState(false);

  const {
    notifications,
    unreadCount,
    loading,
    readNotification,
    readAllNotifications,
    removeNotification,
  } = useNotifications();

  useEffect(() => {
    if (!open) return undefined;

    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div className="notification-bell-wrapper" ref={wrapperRef}>
      <button
        className="notification-bell"
        type="button"
        aria-expanded={open}
        aria-label="Open notifications"
        onClick={() => setOpen((current) => !current)}
      >
        <FiBell size={20} />

        {unreadCount > 0 && (
          <span className="notification-badge">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <NotificationDropdown
          notifications={notifications}
          loading={loading}
          onRead={readNotification}
          onReadAll={async () => {
            await readAllNotifications();
            setOpen(false);
          }}
          onDelete={removeNotification}
          onViewAll={() => {
            setOpen(false);
            navigate("/notifications");
          }}
        />
      )}
    </div>
  );
}