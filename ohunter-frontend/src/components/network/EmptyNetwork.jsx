import React from "react";
import {
  FiLink2,
  FiClock,
  FiSend,
  FiSlash,
} from "react-icons/fi";

const messages = {
  connections: {
    title: "No connections yet",
    description:
      "Start connecting with professionals to grow your network.",
    icon: <FiLink2 />,
  },
  pending: {
    title: "No pending requests",
    description:
      "Incoming connection requests will appear here.",
    icon: <FiClock />,
  },
  sent: {
    title: "No sent requests",
    description:
      "Connection requests you've sent will appear here.",
    icon: <FiSend />,
  },
  blocked: {
    title: "No blocked users",
    description:
      "Blocked users will appear here for easy management.",
    icon: <FiSlash />,
  },
};

export default function EmptyNetwork({ type = "connections" }) {
  const content = messages[type] || messages.connections;

  return (
    <div className="network-empty">
      <div className="network-empty-icon">
        {content.icon}
      </div>

      <h3 className="network-empty-title">
        {content.title}
      </h3>

      <p className="network-empty-description">
        {content.description}
      </p>
    </div>
  );
}