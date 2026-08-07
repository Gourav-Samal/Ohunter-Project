import React, { useEffect } from "react";
import ConnectionCard from "../../components/connections/ConnectionCard";
import useConnections from "../../hooks/useConnections";
import LoadingSpinner from "../../../components/LoadingSpinner";
import EmptyState from "../../../components/EmptyState";
import { useAuth } from "../../../context/AuthContext";

const SentRequestsPage = () => {

    const { user } = useAuth();

    const {
        sentRequests,
        loading,
        error,
        loadSentRequests
    } = useConnections();

    useEffect(() => {
        loadSentRequests();
    }, [loadSentRequests]);

    if (loading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return (
            <div className="alert alert-danger">
                Failed to load sent requests.
            </div>
        );
    }

    return (
        <div className="container py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Sent Connection Requests</h2>
            </div>

            {sentRequests.length === 0 ? (
                <EmptyState
                    title="No Sent Requests"
                    message="You haven't sent any connection requests."
                />
            ) : (
                <div className="row">

                    {sentRequests.map((connection) => (

                        <div
                            className="col-lg-6 mb-3"
                            key={connection.id}
                        >
                            <ConnectionCard
                                connection={connection}
                                currentUserId={user?.id}
                                onRefresh={loadSentRequests}
                            />
                        </div>

                    ))}

                </div>
            )}

        </div>
    );
};

export default SentRequestsPage;
