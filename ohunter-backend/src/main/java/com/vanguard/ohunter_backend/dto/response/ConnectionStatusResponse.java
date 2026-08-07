package com.vanguard.ohunter_backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ConnectionStatusResponse {

    /**
     * Connection ID (null if no connection exists)
     */
    private Long connectionId;

    /**
     * Current connection status.
     * Possible values:
     * NONE
     * PENDING
     * CONNECTED
     * REJECTED
     * CANCELLED
     * BLOCKED
     * REMOVED
     */
    private String status;

    /**
     * True if the logged-in user sent the request.
     */
    private Boolean requestSentByMe;

    /**
     * True if the logged-in user received the request.
     */
    private Boolean requestReceivedByMe;

    /**
     * True if the users are connected.
     */
    private Boolean connected;

    /**
     * True if either user has blocked the other.
     */
    private Boolean blocked;
}