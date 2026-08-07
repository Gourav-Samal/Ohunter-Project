import React from "react";
import { Link } from "react-router-dom";
import { FiMapPin } from "react-icons/fi";
import ConnectionDropdown from "./ConnectionDropdown";

const ConnectionCard = ({
  connection,
  currentUserId,
  onRefresh,
}) => {

  const isSender = connection.senderId === currentUserId;

  const userId = isSender
    ? connection.receiverId
    : connection.senderId;

  const name = isSender
    ? connection.receiverName
    : connection.senderName;

  const profilePhoto = isSender
    ? connection.receiverProfilePhoto
    : connection.senderProfilePhoto;

  const headline =
    isSender
      ? connection.receiverHeadline
      : connection.senderHeadline;

  const city =
    isSender
      ? connection.receiverCity
      : connection.senderCity;

  return (
    <div className="network-card">

      <div className="network-cover"></div>

      <div className="network-body">

        <img
          src={
            profilePhoto ||
            `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=2563eb&color=fff`
          }
          alt={name}
          className="network-avatar"
          onError={(e) => {
            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=2563eb&color=fff`;
          }}
        />

        <Link
          to={`/public/profile/${userId}`}
          className="text-decoration-none"
        >
          <h3 className="network-name">
            {name}
          </h3>
        </Link>

        <p className="network-role">
          {headline || "Professional"}
        </p>

        <p className="network-location">
          <FiMapPin /> {city || "Location not available"}
        </p>

        <div className="network-mutual">
          Status : {connection.status}
        </div>

        <div className="network-actions">

          <Link
            to={`/public/profile/${userId}`}
            className="btn btn-primary"
          >
            View Profile
          </Link>

          <ConnectionDropdown
            connectionId={connection.id}
            status={connection.status}
            isReceiver={!isSender}
            onActionComplete={onRefresh}
          />

        </div>

      </div>

    </div>
  );
};

export default ConnectionCard;