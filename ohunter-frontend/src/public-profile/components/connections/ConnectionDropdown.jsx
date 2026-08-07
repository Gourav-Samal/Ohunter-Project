import React, { useState } from "react";
import {
    acceptConnection,
    rejectConnection,
    cancelConnection,
    removeConnection,
    blockConnection,
    unblockConnection
} from "../../services/connectionApi";

const ConnectionDropdown = ({
    connectionId,
    status,
    isReceiver,
    onActionComplete
}) => {

    const [loading, setLoading] = useState(false);

    const executeAction = async (action) => {
        try {
            setLoading(true);

            switch (action) {
                case "accept":
                    await acceptConnection(connectionId);
                    break;

                case "reject":
                    await rejectConnection(connectionId);
                    break;

                case "cancel":
                    await cancelConnection(connectionId);
                    break;

                case "remove":
                    await removeConnection(connectionId);
                    break;

                case "block":
                    await blockConnection(connectionId);
                    break;

                case "unblock":
                    await unblockConnection(connectionId);
                    break;

                default:
                    return;
            }

            if (onActionComplete) {
                onActionComplete();
            }

        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "Operation failed.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <button
                className="btn btn-secondary"
                disabled
            >
                Processing...
            </button>
        );
    }

    return (
        <div className="dropdown">

            <button
                className="btn btn-primary dropdown-toggle"
                type="button"
                data-bs-toggle="dropdown"
            >
                Actions
            </button>

            <ul className="dropdown-menu">

                {status === "PENDING" && isReceiver && (
                    <>
                        <li>
                            <button
                                className="dropdown-item"
                                onClick={() => executeAction("accept")}
                            >
                                Accept
                            </button>
                        </li>

                        <li>
                            <button
                                className="dropdown-item text-danger"
                                onClick={() => executeAction("reject")}
                            >
                                Reject
                            </button>
                        </li>
                    </>
                )}

                {status === "PENDING" && !isReceiver && (
                    <li>
                        <button
                            className="dropdown-item text-danger"
                            onClick={() => executeAction("cancel")}
                        >
                            Cancel Request
                        </button>
                    </li>
                )}

                {status === "CONNECTED" && (
                    <>
                        <li>
                            <button
                                className="dropdown-item"
                                onClick={() => executeAction("remove")}
                            >
                                Remove Connection
                            </button>
                        </li>

                        <li>
                            <button
                                className="dropdown-item text-danger"
                                onClick={() => executeAction("block")}
                            >
                                Block User
                            </button>
                        </li>
                    </>
                )}

                {status === "BLOCKED" && (
                    <li>
                        <button
                            className="dropdown-item"
                            onClick={() => executeAction("unblock")}
                        >
                            Unblock User
                        </button>
                    </li>
                )}

            </ul>

        </div>
    );
};

export default ConnectionDropdown;