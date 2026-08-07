package com.vanguard.ohunter_backend.service;

import com.vanguard.ohunter_backend.dto.response.ConnectionResponse;
import com.vanguard.ohunter_backend.dto.response.ConnectionStatusResponse;

import java.util.List;

public interface ConnectionService {

    /**
     * Send a connection request to another user.
     *
     * @param senderEmail Logged-in user's email
     * @param receiverId Receiver user ID
     * @return Connection details
     */
    ConnectionResponse sendConnectionRequest(String senderEmail, Long receiverId);

    /**
     * Accept a pending connection request.
     *
     * @param receiverEmail Logged-in user's email
     * @param connectionId Connection ID
     * @return Updated connection
     */
    ConnectionResponse acceptConnection(String receiverEmail, Long connectionId);

    /**
     * Reject a pending connection request.
     *
     * @param receiverEmail Logged-in user's email
     * @param connectionId Connection ID
     * @return Updated connection
     */
    ConnectionResponse rejectConnection(String receiverEmail, Long connectionId);

    /**
     * Cancel a connection request sent by the logged-in user.
     *
     * @param senderEmail Logged-in user's email
     * @param connectionId Connection ID
     * @return Updated connection
     */
    ConnectionResponse cancelConnection(String senderEmail, Long connectionId);

    /**
     * Remove an existing connection.
     *
     * @param email Logged-in user's email
     * @param connectionId Connection ID
     * @return Updated connection
     */
    ConnectionResponse removeConnection(String email, Long connectionId);

    /**
     * Block a user.
     *
     * @param email Logged-in user's email
     * @param connectionId Connection ID
     * @return Updated connection
     */
    ConnectionResponse blockConnection(String email, Long connectionId);

    /**
     * Unblock a blocked user.
     *
     * @param email Logged-in user's email
     * @param connectionId Connection ID
     * @return Updated connection
     */
    ConnectionResponse unblockConnection(String email, Long connectionId);

    /**
     * Get all accepted connections.
     *
     * @param email Logged-in user's email
     * @return List of connected users
     */
    List<ConnectionResponse> getMyConnections(String email);

    /**
     * Get all pending requests received.
     *
     * @param email Logged-in user's email
     * @return List of pending requests
     */
    List<ConnectionResponse> getPendingRequests(String email);

    /**
     * Get all connection requests sent by the logged-in user.
     *
     * @param email Logged-in user's email
     * @return List of sent requests
     */
    List<ConnectionResponse> getSentRequests(String email);

    /**
     * Get all blocked users.
     *
     * @param email Logged-in user's email
     * @return List of blocked users
     */
    List<ConnectionResponse> getBlockedUsers(String email);

    /**
     * Get connection status with another user.
     *
     * Used for the public profile Connect button.
     *
     * @param email Logged-in user's email
     * @param userId Public profile user ID
     * @return Current connection status
     */
    ConnectionStatusResponse getConnectionStatus(String email, Long userId);

    /**
     * Total accepted connections.
     *
     * @param email Logged-in user's email
     * @return Number of connections
     */
    Long getConnectionCount(String email);

    /**
     * Pending requests received count.
     *
     * @param email Logged-in user's email
     * @return Number of pending requests
     */
    Long getPendingCount(String email);

    /**
     * Pending requests sent count.
     *
     * @param email Logged-in user's email
     * @return Number of sent requests
     */
    Long getSentCount(String email);

    /**
     * Search within my connections.
     *
     * @param email Logged-in user's email
     * @param keyword Search keyword
     * @return Matching connections
     */
    List<ConnectionResponse> searchConnections(String email, String keyword);

    /**
     * Get mutual connections between two users.
     *
     * @param email Logged-in user's email
     * @param userId Other user's ID
     * @return Mutual connections
     */
    List<ConnectionResponse> getMutualConnections(String email, Long userId);

}