import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMapPin, FiUsers } from "react-icons/fi";
import ConnectionDropdown from "./ConnectionDropdown";
import {
  acceptConnection,
  rejectConnection,
  cancelConnection,
  blockConnection,
} from "../../public-profile/services/connectionApi";

export default function NetworkUserCard({ user, type, onRefresh }) {
  if (!user) return null;

  const navigate = useNavigate();
  const [actionLoading, setActionLoading] = useState("");
  const auth = JSON.parse(localStorage.getItem("ohunter.auth") || "{}");
  const myId = Number(auth.userId ?? auth.user?.id ?? 0);
  const senderId = Number(user.senderId ?? user.sender?.id ?? 0);
  const receiverId = Number(user.receiverId ?? user.receiver?.id ?? 0);
  const connectionId = user.connectionId ?? user.id;
  const isSender = senderId === myId;
  const isReceiver = receiverId === myId;

  const name =
    user.fullName ||
    user.name ||
    (isSender ? user.receiverName : user.senderName) ||
    user.receiver?.fullName ||
    user.sender?.fullName ||
    user.receiver?.name ||
    user.sender?.name ||
    "OHunter User";

  const profileImage =
    user.profilePhoto ||
    user.avatar ||
    (isSender ? user.receiverProfilePhoto : user.senderProfilePhoto) ||
    user.receiver?.profilePhoto ||
    user.sender?.profilePhoto ||
    user.receiver?.avatar ||
    user.sender?.avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=2563eb&color=fff`;

  const headline =
    user.headline ||
    user.title ||
    (isSender ? user.receiverHeadline : user.senderHeadline) ||
    user.receiver?.headline ||
    user.sender?.headline ||
    "OHunter User";

  const location =
    user.location ||
    user.city ||
    (isSender ? user.receiverCity : user.senderCity) ||
    user.receiver?.city ||
    user.sender?.city ||
    "Location not available";
  const mutual =
    user.mutualConnections || 0;
  const profileUserId =
    user.userId ??
    (!user.status ? user.id : null) ??
    (isSender ? receiverId : senderId) ??
    null;
  const canOpenProfile = Boolean(profileUserId);

  const refreshAfterAction = async () => {
    if (typeof onRefresh === "function") {
      await onRefresh();
    } else {
      window.location.reload();
    }
  };

  const handleAction = async (action) => {
    if (!connectionId) return;

    try {
      setActionLoading(action);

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
        case "block":
          await blockConnection(connectionId);
          break;
        default:
          return;
      }

      await refreshAfterAction();
    } catch (error) {
      console.error(error);
      alert(error?.response?.data?.message || "Something went wrong.");
    } finally {
      setActionLoading("");
    }
  };

  const openProfile = () => {
    if (canOpenProfile) {
      navigate(`/public/profile/${profileUserId}`);
    }
  };

  return (
    <div
      className={`network-card ${canOpenProfile ? "network-card--interactive" : ""}`}
      onClick={openProfile}
      onKeyDown={(event) => {
        if ((event.key === "Enter" || event.key === " ") && canOpenProfile) {
          event.preventDefault();
          openProfile();
        }
      }}
      role={canOpenProfile ? "link" : undefined}
      tabIndex={canOpenProfile ? 0 : undefined}
      aria-label={canOpenProfile ? `Open ${name}'s public profile` : undefined}
    >

      <div className="network-cover" />

      <div className="network-body">

        <img
          src={profileImage}
          alt={name}
          className="network-avatar"
          onError={(e) => {
            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
              name
            )}&background=2563eb&color=fff`;
          }}
        />

        <h3 className="network-name">
          {profileUserId ? (
            <Link to={`/public/profile/${profileUserId}`}>
              {name}
            </Link>
          ) : (
            name
          )}
        </h3>

        <p className="network-role">
          {headline}
        </p>

        <div className="network-location">
          <FiMapPin /> {location}
        </div>

        <div className="network-mutual">
          <FiUsers /> {mutual} Mutual Connections
        </div>

        <div
          className="network-actions"
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
        >

          {canOpenProfile && (
            <Link
              to={`/public/profile/${profileUserId}`}
              className="btn btn-outline-primary"
            >
              View Profile
            </Link>
          )}

          {type === "connections" && (
            <>
              <button className="btn btn-primary" type="button">
                Message
              </button>

              <ConnectionDropdown
                user={user}
                type={type}
                onRefresh={refreshAfterAction}
              />
            </>
          )}

          {type === "pending" && isReceiver && (
            <>
              <button
                className="btn btn-success"
                type="button"
                disabled={actionLoading === "accept"}
                onClick={() => handleAction("accept")}
              >
                Accept
              </button>

              <button
                className="btn btn-outline-danger"
                type="button"
                disabled={actionLoading === "reject"}
                onClick={() => handleAction("reject")}
              >
                Ignore
              </button>

              <button
                className="btn btn-outline-danger"
                type="button"
                disabled={actionLoading === "block"}
                onClick={() => handleAction("block")}
              >
                Block
              </button>
            </>
          )}

          {type === "pending" && !isReceiver && (
            <>
              <button
                className="btn btn-outline-warning"
                type="button"
                disabled={actionLoading === "cancel"}
                onClick={() => handleAction("cancel")}
              >
                Cancel Request
              </button>

              <button
                className="btn btn-outline-danger"
                type="button"
                disabled={actionLoading === "block"}
                onClick={() => handleAction("block")}
              >
                Block
              </button>
            </>
          )}

          {type === "sent" && (
            <>
              <button
                className="btn btn-outline-warning"
                type="button"
                disabled={actionLoading === "cancel"}
                onClick={() => handleAction("cancel")}
              >
                Cancel 
              </button>

              <button
                className="btn btn-outline-danger"
                type="button"
                disabled={actionLoading === "block"}
                onClick={() => handleAction("block")}
              >
                Block
              </button>
            </>
          )}

          {type === "blocked" && (
            <ConnectionDropdown
              user={user}
              type={type}
              onRefresh={refreshAfterAction}
            />
          )}

        </div>

      </div>

    </div>
  );
}
