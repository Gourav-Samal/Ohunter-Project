import React from "react";
import ConnectionCard from "../../components/connections/ConnectionCard";
import useConnections from "../../hooks/useConnections";
import LoadingSpinner from "../../../components/LoadingSpinner";
import EmptyState from "../../../components/EmptyState";
import { useAuth } from "../../../context/AuthContext";

const PendingRequestsPage = () => {

    const { user } = useAuth();

    const {
        pendingRequests,
        loading,
        error,
        loadPendingRequests
    } = useConnections();

    React.useEffect(() => {
        loadPendingRequests();
    }, [loadPendingRequests]);

    if (loading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return (
            <div className="alert alert-danger">
                Failed to load pending requests.
            </div>
        );
    }

    return (
        <div className="container py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Pending Connection Requests</h2>
            </div>

            {pendingRequests.length === 0 ? (
                <EmptyState
                    title="No Pending Requests"
                    message="You don't have any pending connection requests."
                />
            ) : (
                <div className="row">

                    {pendingRequests.map((connection) => (

                        <div
                            className="col-lg-6 mb-3"
                            key={connection.id}
                        >
                            <ConnectionCard
                                connection={connection}
                                currentUserId={user?.id}
                                onRefresh={loadPendingRequests}
                            />
                        </div>

                    ))}

                </div>
            )}

        </div>
    );
};

export default PendingRequestsPage;
