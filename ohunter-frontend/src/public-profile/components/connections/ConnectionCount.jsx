import React, { useEffect, useState } from "react";
import {
  FiUsers,
  FiClock,
  FiSend,
} from "react-icons/fi";

import {
  getConnectionCount,
  getPendingCount,
  getSentCount,
} from "../../services/connectionApi";

const stats = [
  {
    key: "connections",
    title: "Connections",
    icon: <FiUsers />,
  },
  {
    key: "pending",
    title: "Pending",
    icon: <FiClock />,
  },
  {
    key: "sent",
    title: "Sent",
    icon: <FiSend />,
  },
];

export default function ConnectionCount() {
  const [counts, setCounts] = useState({
    connections: 0,
    pending: 0,
    sent: 0,
  });

  const [loading, setLoading] = useState(true);

  const loadCounts = async () => {
    try {
      const [
        connectionCount,
        pendingCount,
        sentCount,
      ] = await Promise.all([
        getConnectionCount(),
        getPendingCount(),
        getSentCount(),
      ]);

      setCounts({
        connections: connectionCount,
        pending: pendingCount,
        sent: sentCount,
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCounts();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="network-stats">

      {stats.map((item) => (

        <div
          key={item.key}
          className="network-stat-card"
        >

          <div className="network-stat-icon">
            {item.icon}
          </div>

          <h2>
            {counts[item.key]}
          </h2>

          <p>
            {item.title}
          </p>

        </div>

      ))}

    </div>
  );
}