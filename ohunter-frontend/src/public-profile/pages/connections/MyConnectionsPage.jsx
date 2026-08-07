import React, { useEffect, useState } from "react";
import {
  FiUsers,
  FiClock,
  FiSend,
} from "react-icons/fi";

import ConnectionCard from "../../components/connections/ConnectionCard";

import {
  getConnectionCount,
  getPendingCount,
  getSentCount,
} from "../../services/connectionApi";

import useConnections from "../../hooks/useConnections";

import LoadingSpinner from "../../../components/LoadingSpinner";
import EmptyState from "../../../components/EmptyState";
import { useAuth } from "../../../context/AuthContext";

import "../../../profile/css/MyNetwork.css";

const MyConnectionsPage = () => {

  const { user } = useAuth();

  const {
    connections,
    loading,
    error,
    loadConnections,
  } = useConnections();

  const [counts, setCounts] = useState({
    connections: 0,
    pending: 0,
    sent: 0,
  });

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

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadCounts();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="alert alert-danger">
        Failed to load your connections.
      </div>
    );
  }

  return (
    <div className="container py-4">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">
            My Connections
          </h2>

          <p className="fw-bold mb-1">
            Grow your professional network
          </p>
        </div>
      </div>

      <div className="network-stats">

        <div className="network-stat-card">
          <div className="network-stat-icon">
            <FiUsers />
          </div>

          <h2>{counts.connections}</h2>

          <p>Connections</p>
        </div>

        <div className="network-stat-card">
          <div className="network-stat-icon">
            <FiClock />
          </div>

          <h2>{counts.pending}</h2>

          <p>Pending</p>
        </div>

        <div className="network-stat-card">
          <div className="network-stat-icon">
            <FiSend />
          </div>

          <h2>{counts.sent}</h2>

          <p>Sent</p>
        </div>

      </div>

      <hr className="my-4" />

      {connections.length === 0 ? (

        <EmptyState
          title="No Connections Yet"
          message="Start connecting with professionals to grow your network."
        />

      ) : (

        <div className="row g-4">

          {connections.map((connection) => (

            <div
              className="col-lg-4 col-md-6"
              key={connection.id}
            >
              <ConnectionCard
                connection={connection}
                currentUserId={user?.id}
                onRefresh={() => {
                  loadConnections();
                  loadCounts();
                }}
              />
            </div>

          ))}

        </div>

      )}

    </div>
  );
};

export default MyConnectionsPage;