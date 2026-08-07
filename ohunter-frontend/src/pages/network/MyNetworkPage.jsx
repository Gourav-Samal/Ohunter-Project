import { useEffect, useMemo, useState } from "react";
import useConnections from "../../public-profile/hooks/useConnections";

import NetworkStats from "../../components/network/NetworkStats";
import NetworkTabs from "../../components/network/NetworkTabs";
import NetworkSearch from "../../components/network/NetworkSearch";
import NetworkUserCard from "../../components/network/NetworkUserCard";

import LoadingSpinner from "../../components/LoadingSpinner";
import EmptyState from "../../components/EmptyState";

const TABS = [
  "connections",
  "pending",
  "sent",
  "blocked",
];

const EMPTY_STATE_BY_TAB = {
  connections: {
    title: "No Connections Yet",
    message: "Start connecting with professionals to grow your network.",
  },
  pending: {
    title: "No Pending Requests",
    message: "Incoming connection requests will appear here.",
  },
  sent: {
    title: "No Sent Requests",
    message: "Connection requests you send will appear here.",
  },
  blocked: {
    title: "No Blocked Users",
    message: "Blocked profiles will appear here when you restrict someone.",
  },
};

export default function MyNetworkPage() {
  const [activeTab, setActiveTab] = useState("connections");
  const [search, setSearch] = useState("");

  const {
    connections,
    pendingRequests,
    sentRequests,
    blockedUsers,
    loading,
    error,
    loadConnections,
    loadPendingRequests,
    loadSentRequests,
    loadBlockedUsers,
  } = useConnections();

  const refreshNetwork = async () => {
    const [freshConnections, freshPending, freshSent, freshBlocked] = await Promise.all([
      loadConnections(),
      loadPendingRequests(),
      loadSentRequests(),
      loadBlockedUsers(),
    ]);

    const nextTab =
      (activeTab === "connections" && freshConnections.length > 0 && "connections") ||
      (activeTab === "pending" && freshPending.length > 0 && "pending") ||
      (activeTab === "sent" && freshSent.length > 0 && "sent") ||
      (activeTab === "blocked" && freshBlocked.length > 0 && "blocked") ||
      (freshConnections.length > 0 && "connections") ||
      (freshPending.length > 0 && "pending") ||
      (freshSent.length > 0 && "sent") ||
      (freshBlocked.length > 0 && "blocked") ||
      activeTab;

    setActiveTab(nextTab);
  };

  useEffect(() => {
    void Promise.all([
      loadConnections(),
      loadPendingRequests(),
      loadSentRequests(),
      loadBlockedUsers(),
    ]);
  }, [
    loadConnections,
    loadPendingRequests,
    loadSentRequests,
    loadBlockedUsers,
  ]);

  useEffect(() => {
    if (activeTab !== "connections" || connections.length > 0) {
      return;
    }

    if (pendingRequests.length > 0) {
      setActiveTab("pending");
      return;
    }

    if (sentRequests.length > 0) {
      setActiveTab("sent");
      return;
    }

    if (blockedUsers.length > 0) {
      setActiveTab("blocked");
    }
  }, [
    activeTab,
    blockedUsers.length,
    connections.length,
    pendingRequests.length,
    sentRequests.length,
  ]);

  const currentList = useMemo(() => {
    switch (activeTab) {
      case "pending":
        return pendingRequests;

      case "sent":
        return sentRequests;

      case "blocked":
        return blockedUsers;

      default:
        return connections;
    }
  }, [
    activeTab,
    connections,
    pendingRequests,
    sentRequests,
    blockedUsers,
  ]);

  const filteredList = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return currentList;

    return currentList.filter((item) => {
      const name =
        item.fullName ||
        item.name ||
        item.senderName ||
        item.receiverName ||
        "";

      const email =
        item.email ||
        item.senderEmail ||
        item.receiverEmail ||
        "";

      return (
        name.toLowerCase().includes(query) ||
        email.toLowerCase().includes(query)
      );
    });
  }, [currentList, search]);

  const emptyState = EMPTY_STATE_BY_TAB[activeTab] || EMPTY_STATE_BY_TAB.connections;

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="container py-4">

      <div className="mb-4">
        <h2 className="fw-bold">
          My Network
        </h2>

        <p className="fw-bold">
          Build and manage your professional connections.
        </p>
      </div>

      <NetworkStats
        connections={connections.length}
        pending={pendingRequests.length}
        sent={sentRequests.length}
        blocked={blockedUsers.length}
      />

      <div className="mt-4">

        <NetworkTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={TABS}
        />

      </div>

      <div className="mt-4">

        <NetworkSearch
          value={search}
          onChange={setSearch}
        />

      </div>

      {error && (
        <div className="alert alert-danger mt-3">
          {error.message || "Unable to load connections."}
        </div>
      )}

      <div className="row mt-4">

        {filteredList.length === 0 ? (
          <div className="col-12">
            <EmptyState
              title={emptyState.title}
              message={emptyState.message}
            />
          </div>
        ) : (
          filteredList.map((user) => (
            <div
              className="col-lg-6 col-xl-4 mb-4"
              key={user.id}
            >
              <NetworkUserCard
                user={user}
                type={activeTab}
                onRefresh={refreshNetwork}
              />
            </div>
          ))
        )}

      </div>

    </div>
  );
}
