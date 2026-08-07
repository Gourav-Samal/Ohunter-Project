import React from "react";

const labels = {
  connections: "Connections",
  pending: "Pending",
  sent: "Sent",
  blocked: "Blocked",
};

export default function NetworkTabs({
  tabs = [],
  activeTab,
  onTabChange,
}) {
  return (
    <div className="network-tabs" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          role="tab"
          aria-selected={activeTab === tab}
          className={`network-tab ${
            activeTab === tab ? "active" : ""
          }`}
          onClick={() => onTabChange(tab)}
        >
          {labels[tab]}
        </button>
      ))}
    </div>
  );
}