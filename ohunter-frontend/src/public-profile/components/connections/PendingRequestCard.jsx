import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    acceptConnection,
    rejectConnection
} from "../../services/connectionApi";

const PendingRequestCard = ({
    connection,
    onRefresh
}) => {

    const [loading, setLoading] = useState(false);

    const handleAccept = async () => {
        try {
            setLoading(true);

            await acceptConnection(connection.id);

            if (onRefresh) {
                onRefresh();
            }

        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "Failed to accept request.");
        } finally {
            setLoading(false);
        }
    };

    const handleReject = async () => {
        try {
            setLoading(true);

            await rejectConnection(connection.id);

            if (onRefresh) {
                onRefresh();
            }

        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "Failed to reject request.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card shadow-sm mb-3">

            <div className="card-body">

                <div className="d-flex align-items-center justify-content-between">

                    <div className="d-flex align-items-center">

                        <img
                            src={
                                connection.senderProfilePhoto ||
                                "https://via.placeholder.com/60"
                            }
                            alt={connection.senderName}
                            className="rounded-circle"
                            width="60"
                            height="60"
                        />

                        <div className="ms-3">

                            <Link
                                to={`/profile/${connection.senderId}`}
                                className="text-decoration-none"
                            >
                                <h6 className="mb-1">
                                    {connection.senderName}
                                </h6>
                            </Link>

                            <small className="text-muted">
                                Wants to connect with you
                            </small>

                        </div>

                    </div>

                    <div className="d-flex gap-2">

                        <button
                            className="btn btn-success"
                            disabled={loading}
                            onClick={handleAccept}
                        >
                            Accept
                        </button>

                        <button
                            className="btn btn-outline-danger"
                            disabled={loading}
                            onClick={handleReject}
                        >
                            Reject
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default PendingRequestCard;