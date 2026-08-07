package com.vanguard.ohunter_backend.controller;

import com.vanguard.ohunter_backend.dto.response.ConnectionResponse;
import com.vanguard.ohunter_backend.dto.response.ConnectionStatusResponse;
import com.vanguard.ohunter_backend.service.ConnectionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/connections")
@RequiredArgsConstructor
public class ConnectionController {

    private final ConnectionService connectionService;

    /**
     * Send Connection Request
     */
    @PostMapping("/request/{receiverId}")
    public ResponseEntity<ConnectionResponse> sendConnectionRequest(
            @PathVariable Long receiverId,
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.sendConnectionRequest(
                        authentication.getName(),
                        receiverId
                )
        );
    }

    /**
     * Accept Connection Request
     */
    @PutMapping("/{connectionId}/accept")
    public ResponseEntity<ConnectionResponse> acceptConnection(
            @PathVariable Long connectionId,
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.acceptConnection(
                        authentication.getName(),
                        connectionId
                )
        );
    }

    /**
     * Reject Connection Request
     */
    @PutMapping("/{connectionId}/reject")
    public ResponseEntity<ConnectionResponse> rejectConnection(
            @PathVariable Long connectionId,
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.rejectConnection(
                        authentication.getName(),
                        connectionId
                )
        );
    }

    /**
     * Cancel Sent Request
     */
    @PutMapping("/{connectionId}/cancel")
    public ResponseEntity<ConnectionResponse> cancelConnection(
            @PathVariable Long connectionId,
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.cancelConnection(
                        authentication.getName(),
                        connectionId
                )
        );
    }

    /**
     * Remove Existing Connection
     */
    @DeleteMapping("/{connectionId}/remove")
    public ResponseEntity<ConnectionResponse> removeConnection(
            @PathVariable Long connectionId,
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.removeConnection(
                        authentication.getName(),
                        connectionId
                )
        );
    }

    /**
     * Block User
     */
    @PutMapping("/{connectionId}/block")
    public ResponseEntity<ConnectionResponse> blockConnection(
            @PathVariable Long connectionId,
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.blockConnection(
                        authentication.getName(),
                        connectionId
                )
        );
    }

    /**
     * Unblock User
     */
    @PutMapping("/{connectionId}/unblock")
    public ResponseEntity<ConnectionResponse> unblockConnection(
            @PathVariable Long connectionId,
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.unblockConnection(
                        authentication.getName(),
                        connectionId
                )
        );
    }

    /**
     * My Connections
     */
    @GetMapping
    public ResponseEntity<List<ConnectionResponse>> getMyConnections(
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.getMyConnections(
                        authentication.getName()
                )
        );
    }

    /**
     * Pending Requests Received
     */
    @GetMapping("/pending")
    public ResponseEntity<List<ConnectionResponse>> getPendingRequests(
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.getPendingRequests(
                        authentication.getName()
                )
        );
    }

    /**
     * Sent Requests
     */
    @GetMapping("/sent")
    public ResponseEntity<List<ConnectionResponse>> getSentRequests(
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.getSentRequests(
                        authentication.getName()
                )
        );
    }

    /**
     * Blocked Users
     */
    @GetMapping("/blocked")
    public ResponseEntity<List<ConnectionResponse>> getBlockedUsers(
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.getBlockedUsers(
                        authentication.getName()
                )
        );
    }

    /**
     * Connection Status with another User
     */
    @GetMapping("/status/{userId}")
    public ResponseEntity<ConnectionStatusResponse> getConnectionStatus(
            @PathVariable Long userId,
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.getConnectionStatus(
                        authentication.getName(),
                        userId
                )
        );
    }

    /**
     * Total Connections Count
     */
    @GetMapping("/count")
    public ResponseEntity<Long> getConnectionCount(
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.getConnectionCount(
                        authentication.getName()
                )
        );
    }

    /**
     * Pending Request Count
     */
    @GetMapping("/pending/count")
    public ResponseEntity<Long> getPendingCount(
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.getPendingCount(
                        authentication.getName()
                )
        );
    }

    /**
     * Sent Request Count
     */
    @GetMapping("/sent/count")
    public ResponseEntity<Long> getSentCount(
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.getSentCount(
                        authentication.getName()
                )
        );
    }

    /**
     * Search My Connections
     */
    @GetMapping("/search")
    public ResponseEntity<List<ConnectionResponse>> searchConnections(
            @RequestParam String keyword,
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.searchConnections(
                        authentication.getName(),
                        keyword
                )
        );
    }

    /**
     * Mutual Connections
     */
    @GetMapping("/mutual/{userId}")
    public ResponseEntity<List<ConnectionResponse>> getMutualConnections(
            @PathVariable Long userId,
            Authentication authentication) {

        return ResponseEntity.ok(
                connectionService.getMutualConnections(
                        authentication.getName(),
                        userId
                )
        );
    }

}