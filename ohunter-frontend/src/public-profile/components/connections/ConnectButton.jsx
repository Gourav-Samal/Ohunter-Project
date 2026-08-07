import React, { useEffect, useMemo } from "react";
import useConnectionStatus from "../../hooks/useConnectionStatus";
import useConnections from "../../hooks/useConnections";
import {
    acceptConnection,
    rejectConnection,
    cancelConnection,
    blockConnection,
} from "../../services/connectionApi";

const ConnectButton = ({ userId }) => {
    const profileUserId = Number(userId);

    const {
        status,
        loading,
        connect,
        refreshStatus,
    } = useConnectionStatus(userId);

    const {
        connections,
        pendingRequests,
        sentRequests,
        blockedUsers,
        loading: listsLoading,
        loadConnections,
        loadPendingRequests,
        loadSentRequests,
        loadBlockedUsers,
    } = useConnections();

    useEffect(() => {
        if (!profileUserId) return;

        void Promise.all([
            loadConnections(),
            loadPendingRequests(),
            loadSentRequests(),
            loadBlockedUsers(),
            refreshStatus(),
        ]);
    }, [
        profileUserId,
        loadConnections,
        loadPendingRequests,
        loadSentRequests,
        loadBlockedUsers,
        refreshStatus,
    ]);

    const relation = useMemo(() => {
        const incomingMatch = pendingRequests.find((item) =>
            Number(item.senderId) === profileUserId,
        );

        const outgoingMatch = sentRequests.find((item) =>
            Number(item.receiverId) === profileUserId,
        );

        const connectedMatch = connections.find((item) =>
            Number(item.senderId) === profileUserId || Number(item.receiverId) === profileUserId,
        );

        const blockedMatch = blockedUsers.find((item) =>
            Number(item.senderId) === profileUserId || Number(item.receiverId) === profileUserId,
        );

        const isConnected = connections.some((item) =>
            Number(item.senderId) === profileUserId || Number(item.receiverId) === profileUserId,
        );

        const isIncomingRequest = pendingRequests.some((item) =>
            Number(item.senderId) === profileUserId,
        );

        const isOutgoingRequest = sentRequests.some((item) =>
            Number(item.receiverId) === profileUserId,
        );

        const isBlocked = blockedUsers.some((item) =>
            Number(item.senderId) === profileUserId || Number(item.receiverId) === profileUserId,
        );

        return {
            isConnected,
            isIncomingRequest,
            isOutgoingRequest,
            isBlocked,
            connectionId:
                incomingMatch?.connectionId ??
                incomingMatch?.id ??
                outgoingMatch?.connectionId ??
                outgoingMatch?.id ??
                connectedMatch?.connectionId ??
                connectedMatch?.id ??
                blockedMatch?.connectionId ??
                blockedMatch?.id ??
                null,
        };
    }, [blockedUsers, connections, pendingRequests, profileUserId, sentRequests]);

    const refreshAll = async () => {
        await Promise.all([
            loadConnections(),
            loadPendingRequests(),
            loadSentRequests(),
            loadBlockedUsers(),
            refreshStatus(),
        ]);
    };

    const handleAction = async (action) => {
        try {
            switch (action) {
                case "accept":
                    await acceptConnection(relation.connectionId);
                    break;
                case "reject":
                    await rejectConnection(relation.connectionId);
                    break;
                case "cancel":
                    await cancelConnection(relation.connectionId);
                    break;
                case "block":
                    await blockConnection(relation.connectionId);
                    break;
                default:
                    return;
            }

            await refreshAll();
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "Unable to update connection.");
        }
    };

    const handleConnect = async () => {
        try {
            await connect();
            await refreshAll();
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "Unable to send connection request.");
        }
    };

    if (loading || listsLoading) {
        return (
            <button
                className="btn btn-secondary"
                disabled
            >
                Loading...
            </button>
        );
    }

    if (relation.isBlocked) {
        return (
            <button
                className="btn btn-danger"
                disabled
            >
                Blocked
            </button>
        );
    }

    if (relation.isConnected || status === "CONNECTED") {
        return (
            <button
                className="btn btn-success"
                disabled
            >
                Connected
            </button>
        );
    }

    if (relation.isIncomingRequest || status === "PENDING" && !relation.isOutgoingRequest) {
        return (
            <div className="d-flex flex-wrap gap-2 justify-content-center">
                <button
                    className="btn btn-success"
                    onClick={() => handleAction("accept")}
                >
                    Accept
                </button>

                <button
                    className="btn btn-outline-danger"
                    onClick={() => handleAction("reject")}
                >
                    Ignore
                </button>

                <button
                    className="btn btn-outline-dark"
                    onClick={() => handleAction("block")}
                >
                    Block
                </button>
            </div>
        );
    }

    if (relation.isOutgoingRequest) {
        return (
            <button
                className="btn btn-warning"
                disabled
            >
                Pending
            </button>
        );
    }

    switch (status) {

        case "NONE":
            return (
                <button
                    className="btn btn-primary"
                    onClick={handleConnect}
                >
                    Connect
                </button>
            );

        case "PENDING":
            return (
                <button
                    className="btn btn-warning"
                    onClick={handleConnect}
                >
                    Connect
                </button>
            );

        case "CONNECTED":
            return (
                <button
                    className="btn btn-success"
                    disabled
                >
                    Connected
                </button>
            );

        case "BLOCKED":
            return (
                <button
                    className="btn btn-danger"
                    disabled
                >
                    Blocked
                </button>
            );

        case "REJECTED":
            return (
                <button
                    className="btn btn-outline-danger"
                    onClick={handleConnect}
                >
                    Send Again
                </button>
            );

        case "CANCELLED":
            return (
                <button
                    className="btn btn-outline-primary"
                    onClick={handleConnect}
                >
                    Connect
                </button>
            );

        case "REMOVED":
            return (
                <button
                    className="btn btn-outline-primary"
                    onClick={handleConnect}
                >
                    Reconnect
                </button>
            );

        default:
            return (
                <button
                    className="btn btn-primary"
                    onClick={handleConnect}
                >
                    Connect
                </button>
            );
    }
};

export default ConnectButton;