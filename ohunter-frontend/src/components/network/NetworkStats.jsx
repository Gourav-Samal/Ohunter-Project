import React from "react";
import {
  FiUsers,
  FiClock,
  FiSend,
  FiSlash,
} from "react-icons/fi";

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
  {
    key: "blocked",
    title: "Blocked",
    icon: <FiSlash />,
  },
];

export default function NetworkStats({
  connections = 0,
  pending = 0,
  sent = 0,
  blocked = 0,
}) {
  const values = {
    connections,
    pending,
    sent,
    blocked,
  };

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

          <h2>{values[item.key]}</h2>

          <p>{item.title}</p>
        </div>
      ))}
    </div>
  );
}