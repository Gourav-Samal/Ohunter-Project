import React from "react";

import {
  acceptConnection,
  rejectConnection,
  cancelConnection,
  removeConnection,
  blockConnection,
  unblockConnection,
} from "../../public-profile/services/connectionApi";

export default function ConnectionDropdown({
  user,
  type,
  onRefresh,
}) {
  const handleAction = async (action) => {
    try {
      switch (action) {
        case "accept":
          await acceptConnection(user.connectionId);
          break;

        case "reject":
          await rejectConnection(user.connectionId);
          break;

        case "cancel":
          await cancelConnection(user.connectionId);
          break;

        case "remove":
          await removeConnection(user.connectionId);
          break;

        case "block":
          await blockConnection(user.connectionId);
          break;

        case "unblock":
          await unblockConnection(user.connectionId);
          break;

        default:
          return;
      }

      if (onRefresh) {
        onRefresh();
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="dropdown">

      <button
        className="btn btn-outline-secondary dropdown-toggle"
        type="button"
        data-bs-toggle="dropdown"
      >
        Actions
      </button>

      <ul className="dropdown-menu dropdown-menu-end">

        {type === "connections" && (
          <>
            <li>
              <button
                className="dropdown-item"
                onClick={() => handleAction("remove")}
              >
                Remove Connection
              </button>
            </li>

            <li>
              <button
                className="dropdown-item text-danger"
                onClick={() => handleAction("block")}
              >
                Block User
              </button>
            </li>
          </>
        )}

        {type === "pending" && (
          <>
            <li>
              <button
                className="dropdown-item text-success"
                onClick={() => handleAction("accept")}
              >
                Accept Request
              </button>
            </li>

            <li>
              <button
                className="dropdown-item text-danger"
                onClick={() => handleAction("reject")}
              >
                Reject Request
              </button>
            </li>
          </>
        )}

        {type === "sent" && (
          <li>
            <button
              className="dropdown-item text-warning"
              onClick={() => handleAction("cancel")}
            >
              Cancel Request
            </button>
          </li>
        )}

        {type === "blocked" && (
          <li>
            <button
              className="dropdown-item text-success"
              onClick={() => handleAction("unblock")}
            >
              Unblock User
            </button>
          </li>
        )}

      </ul>

    </div>
  );
}