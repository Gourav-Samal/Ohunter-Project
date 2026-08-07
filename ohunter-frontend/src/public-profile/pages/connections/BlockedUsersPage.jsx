import React, { useEffect } from "react";
import ConnectionCard from "../../components/connections/ConnectionCard";
import useConnections from "../../hooks/useConnections";
import LoadingSpinner from "../../../components/LoadingSpinner";
import EmptyState from "../../../components/EmptyState";
import { useAuth } from "../../../context/AuthContext";

const BlockedUsersPage = () => {

    const { user } = useAuth();

    const {
        blockedUsers,
        loading,
        error,
        loadBlockedUsers
    } = useConnections();

    useEffect(() => {
        loadBlockedUsers();
    }, [loadBlockedUsers]);

    if (loading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return (
            <div className="alert alert-danger">
                Failed to load blocked users.
            </div>
        );
    }

    return (
        <div className="container py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Blocked Users</h2>
            </div>

            {blockedUsers.length === 0 ? (
                <EmptyState
                    title="No Blocked Users"
                    message="You haven't blocked any users."
                />
            ) : (
                <div className="row">

                    {blockedUsers.map((connection) => (

                        <div
                            className="col-lg-6 mb-3"
                            key={connection.id}
                        >
                            <ConnectionCard
                                connection={connection}
                                currentUserId={user?.id}
                                onRefresh={loadBlockedUsers}
                            />
                        </div>

                    ))}

                </div>
            )}

        </div>
    );
};

export default BlockedUsersPage;
