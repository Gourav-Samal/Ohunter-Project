import { useCallback, useEffect, useState } from "react";
import {
  deleteNotification,
  getNotifications,
  getUnreadCount,
  markAllAsRead,
  markAsRead,
} from "../services/notificationApi";

export default function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadNotifications = useCallback(async () => {
    try {
      setLoading(true);

      const [notificationData, countData] = await Promise.all([
        getNotifications(),
        getUnreadCount(),
      ]);

      const normalizedNotifications = Array.isArray(notificationData)
        ? notificationData
        : notificationData?.notifications || [];

      const resolvedUnreadCount = typeof countData?.unreadCount === "number"
        ? countData.unreadCount
        : countData?.count || 0;

      setNotifications(normalizedNotifications);
      setUnreadCount(resolvedUnreadCount > 0 ? resolvedUnreadCount : normalizedNotifications.filter((item) => !item.isRead).length);
      setError(null);
    } catch (err) {
      console.error(err);
      setNotifications([]);
      setUnreadCount(0);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const readNotification = async (id) => {
    try {
      await markAsRead(id);
      await loadNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const readAllNotifications = async () => {
    try {
      await markAllAsRead();
      await loadNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const removeNotification = async (id) => {
    try {
      await deleteNotification(id);
      await loadNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  return {
    notifications,
    unreadCount,
    loading,
    error,
    refresh: loadNotifications,
    readNotification,
    readAllNotifications,
    removeNotification,
  };
}
