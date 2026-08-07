package com.vanguard.ohunter_backend.dto.mapper;

import com.vanguard.ohunter_backend.dto.response.*;
import com.vanguard.ohunter_backend.model.Connection;
import com.vanguard.ohunter_backend.model.User;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

public class ConnectionMapper {

    private ConnectionMapper() {
    }

    /**
     * ConnectionResponse
     */
    public static ConnectionResponse toResponse(Connection connection) {

        return ConnectionResponse.builder()
                .id(connection.getId())

                // Sender
                .senderId(connection.getSender().getId())
                .senderName(connection.getSender().getFullName())
                .senderEmail(connection.getSender().getEmail())
                .senderProfilePhoto(connection.getSender().getProfilePhotoUrl())

                // Receiver
                .receiverId(connection.getReceiver().getId())
                .receiverName(connection.getReceiver().getFullName())
                .receiverEmail(connection.getReceiver().getEmail())
                .receiverProfilePhoto(connection.getReceiver().getProfilePhotoUrl())

                // Connection
                .status(connection.getStatus())
                .requestMessage(connection.getRequestMessage())
                .active(connection.getActive())

                // Dates
                .requestedAt(connection.getRequestedAt())
                .acceptedAt(connection.getAcceptedAt())
                .rejectedAt(connection.getRejectedAt())
                .cancelledAt(connection.getCancelledAt())
                .blockedAt(connection.getBlockedAt())
                .disconnectedAt(connection.getDisconnectedAt())
                .lastInteractionAt(connection.getLastInteractionAt())

                .build();
    }

    /**
     * PendingConnectionResponse
     */
    public static PendingConnectionResponse toPendingResponse(Connection connection) {

        return PendingConnectionResponse.builder()
                .connectionId(connection.getId())
                .senderId(connection.getSender().getId())
                .senderName(connection.getSender().getFullName())
                .senderEmail(connection.getSender().getEmail())
                .senderProfilePhoto(connection.getSender().getProfilePhotoUrl())
                .requestMessage(connection.getRequestMessage())
                .requestedAt(connection.getRequestedAt())
                .viewed(false)
                .build();
    }

    /**
     * ConnectedUserResponse
     */
    public static ConnectedUserResponse toConnectedUserResponse(
            Connection connection,
            User loggedInUser,
            int mutualConnections) {

        User otherUser = connection.getSender().getId().equals(loggedInUser.getId())
                ? connection.getReceiver()
                : connection.getSender();

        return ConnectedUserResponse.builder()
                .connectionId(connection.getId())
                .userId(otherUser.getId())
                .fullName(otherUser.getFullName())
                .email(otherUser.getEmail())
                .profilePhoto(otherUser.getProfilePhotoUrl())
                .headline(otherUser.getSkills())
                .city(otherUser.getCity())
                .role(otherUser.getRole().name())
                .skills(convertSkills(otherUser.getSkills()))
                .mutualConnections(mutualConnections)
                .connectedSince(connection.getAcceptedAt())
                .lastInteractionAt(connection.getLastInteractionAt())
                .online(false)
                .build();
    }

    /**
     * MutualConnectionResponse
     */
    public static MutualConnectionResponse toMutualResponse(
            User user,
            int mutualConnections,
            boolean connected,
            boolean pendingRequest) {

        return MutualConnectionResponse.builder()
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .profilePhoto(user.getProfilePhotoUrl())
                .headline(user.getSkills())
                .city(user.getCity())
                .role(user.getRole().name())
                .skills(convertSkills(user.getSkills()))
                .mutualConnectionsCount(mutualConnections)
                .connectedSince(null)
                .connected(connected)
                .pendingRequest(pendingRequest)
                .online(false)
                .build();
    }

    /**
     * ConnectionStatusResponse
     */
    public static ConnectionStatusResponse toStatusResponse(
            Connection connection,
            User loggedInUser) {

        if (connection == null) {
            return ConnectionStatusResponse.builder()
                    .connectionId(null)
                    .status("NONE")
                    .requestSentByMe(false)
                    .requestReceivedByMe(false)
                    .connected(false)
                    .blocked(false)
                    .build();
        }

        boolean sentByMe =
                connection.getSender().getId().equals(loggedInUser.getId());

        return ConnectionStatusResponse.builder()
                .connectionId(connection.getId())
                .status(connection.getStatus().name())
                .requestSentByMe(sentByMe)
                .requestReceivedByMe(!sentByMe)
                .connected(connection.getStatus().name().equals("CONNECTED"))
                .blocked(connection.getStatus().name().equals("BLOCKED"))
                .build();
    }

    /**
     * Convert comma-separated skills into List<String>
     */
    private static List<String> convertSkills(String skills) {

        if (skills == null || skills.isBlank()) {
            return Collections.emptyList();
        }

        return Arrays.stream(skills.split(","))
                .map(String::trim)
                .toList();
    }

}