package com.vanguard.ohunter_backend.service.Impl;

import com.vanguard.ohunter_backend.dto.mapper.ConnectionMapper;
import com.vanguard.ohunter_backend.dto.response.ConnectionResponse;
import com.vanguard.ohunter_backend.dto.response.ConnectionStatusResponse;
import com.vanguard.ohunter_backend.enums.ConnectionStatus;
import com.vanguard.ohunter_backend.exception.ResourceNotFoundException;
import com.vanguard.ohunter_backend.model.Connection;
import com.vanguard.ohunter_backend.model.User;
import com.vanguard.ohunter_backend.repository.ConnectionRepository;
import com.vanguard.ohunter_backend.repository.UserRepository;
import com.vanguard.ohunter_backend.service.ConnectionService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.stream.Collectors;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ConnectionServiceImpl implements ConnectionService {

    private final ConnectionRepository connectionRepository;
    private final UserRepository userRepository;

    @Override
    public ConnectionResponse sendConnectionRequest(String senderEmail, Long receiverId) {

        User sender = userRepository.findByEmail(senderEmail)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Sender not found"));

        User receiver = userRepository.findById(receiverId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Receiver not found"));

        if (sender.getId().equals(receiver.getId())) {
            throw new RuntimeException("You cannot connect with yourself.");
        }

        boolean alreadyExists =
                connectionRepository.existsBySenderAndReceiver(sender, receiver)
                        ||
                        connectionRepository.existsByReceiverAndSender(receiver, sender);

        if (alreadyExists) {
            throw new RuntimeException("Connection already exists.");
        }

        Connection connection = new Connection();

        connection.setSender(sender);
        connection.setReceiver(receiver);
        connection.setStatus(ConnectionStatus.PENDING);
        connection.setRequestedAt(LocalDateTime.now());
        connection.setActive(true);

        Connection savedConnection = connectionRepository.save(connection);

        return ConnectionMapper.toResponse(savedConnection);
    }

    @Override
    public ConnectionResponse acceptConnection(String receiverEmail, Long connectionId) {

        User receiver = userRepository.findByEmail(receiverEmail)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Connection not found"));

        if (!connection.getReceiver().getId().equals(receiver.getId())) {
            throw new RuntimeException("You are not authorized to accept this request.");
        }

        if (connection.getStatus() != ConnectionStatus.PENDING) {
            throw new RuntimeException("Only pending requests can be accepted.");
        }

        connection.setStatus(ConnectionStatus.CONNECTED);
        connection.setAcceptedBy(receiver);
        connection.setAcceptedAt(LocalDateTime.now());

        Connection savedConnection = connectionRepository.save(connection);

        return ConnectionMapper.toResponse(savedConnection);
    }
    @Override
    public ConnectionResponse rejectConnection(String receiverEmail, Long connectionId) {

        User receiver = userRepository.findByEmail(receiverEmail)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Connection not found"));

        if (!connection.getReceiver().getId().equals(receiver.getId())) {
            throw new RuntimeException("You are not authorized to reject this request.");
        }

        if (connection.getStatus() != ConnectionStatus.PENDING) {
            throw new RuntimeException("Only pending requests can be rejected.");
        }

        connection.setStatus(ConnectionStatus.REJECTED);
        connection.setRejectedAt(LocalDateTime.now());

        Connection savedConnection = connectionRepository.save(connection);

        return ConnectionMapper.toResponse(savedConnection);
    }

    @Override
    public ConnectionResponse cancelConnection(String senderEmail, Long connectionId) {

        User sender = userRepository.findByEmail(senderEmail)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Connection not found"));

        if (!connection.getSender().getId().equals(sender.getId())) {
            throw new RuntimeException("You are not authorized to cancel this request.");
        }

        if (connection.getStatus() != ConnectionStatus.PENDING) {
            throw new RuntimeException("Only pending requests can be cancelled.");
        }

        connection.setStatus(ConnectionStatus.CANCELLED);
        connection.setCancelledAt(LocalDateTime.now());

        Connection savedConnection = connectionRepository.save(connection);

        return ConnectionMapper.toResponse(savedConnection);
    }

    @Override
    public ConnectionResponse removeConnection(String email, Long connectionId) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Connection not found"));

        boolean isSender = connection.getSender().getId().equals(user.getId());
        boolean isReceiver = connection.getReceiver().getId().equals(user.getId());

        if (!isSender && !isReceiver) {
            throw new RuntimeException("You are not authorized to remove this connection.");
        }

        if (connection.getStatus() != ConnectionStatus.CONNECTED) {
            throw new RuntimeException("Only connected users can remove a connection.");
        }

        connection.setStatus(ConnectionStatus.REMOVED);
        connection.setDisconnectedAt(LocalDateTime.now());

        Connection savedConnection = connectionRepository.save(connection);

        return ConnectionMapper.toResponse(savedConnection);
    }
    @Override
    public ConnectionResponse blockConnection(String email, Long connectionId) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Connection not found"));

        boolean isSender = connection.getSender().getId().equals(user.getId());
        boolean isReceiver = connection.getReceiver().getId().equals(user.getId());

        if (!isSender && !isReceiver) {
            throw new RuntimeException("You are not allowed to block this user.");
        }

        connection.setStatus(ConnectionStatus.BLOCKED);
        connection.setBlockedAt(LocalDateTime.now());

        Connection saved = connectionRepository.save(connection);

        return ConnectionMapper.toResponse(saved);
    }

    @Override
    public ConnectionResponse unblockConnection(String email, Long connectionId) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Connection not found"));

        boolean isSender = connection.getSender().getId().equals(user.getId());
        boolean isReceiver = connection.getReceiver().getId().equals(user.getId());

        if (!isSender && !isReceiver) {
            throw new RuntimeException("You are not allowed to unblock this user.");
        }

        if (connection.getStatus() != ConnectionStatus.BLOCKED) {
            throw new RuntimeException("Connection is not blocked.");
        }

        connection.setStatus(ConnectionStatus.CONNECTED);
        connection.setBlockedAt(null);

        Connection saved = connectionRepository.save(connection);

        return ConnectionMapper.toResponse(saved);
    }

    @Override
    public List<ConnectionResponse> getMyConnections(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        List<Connection> sent =
                connectionRepository.findBySenderAndStatusAndActiveTrue(
                        user,
                        ConnectionStatus.CONNECTED
                );

        List<Connection> received =
                connectionRepository.findByReceiverAndStatusAndActiveTrue(
                        user,
                        ConnectionStatus.CONNECTED
                );

        sent.addAll(received);

        return sent.stream()
                .map(ConnectionMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<ConnectionResponse> getPendingRequests(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        return connectionRepository
                .findByReceiverAndStatusAndActiveTrue(
                        user,
                        ConnectionStatus.PENDING
                )
                .stream()
                .map(ConnectionMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<ConnectionResponse> getSentRequests(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        return connectionRepository
                .findBySenderAndStatusAndActiveTrue(
                        user,
                        ConnectionStatus.PENDING
                )
                .stream()
                .map(ConnectionMapper::toResponse)
                .collect(Collectors.toList());
    }
    @Override
    public List<ConnectionResponse> getBlockedUsers(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        List<Connection> blocked = connectionRepository
                .findBySenderAndStatus(user, ConnectionStatus.BLOCKED);

        blocked.addAll(
                connectionRepository.findByReceiverAndStatus(
                        user,
                        ConnectionStatus.BLOCKED
                )
        );

        return blocked.stream()
                .map(ConnectionMapper::toResponse)
                .toList();
    }

    @Override
    public ConnectionStatusResponse getConnectionStatus(String email, Long userId) {

        User currentUser = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        User otherUser = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Connection connection = connectionRepository
                .findBySenderAndReceiver(currentUser, otherUser)
                .orElseGet(() ->
                        connectionRepository
                                .findBySenderAndReceiver(otherUser, currentUser)
                                .orElse(null));

        ConnectionStatusResponse response = new ConnectionStatusResponse();

        if (connection == null) {
            response.setStatus("NONE");
        } else {
            response.setStatus(connection.getStatus().name());
        }

        return response;
    }

    @Override
    public Long getConnectionCount(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        long sent = connectionRepository.countBySenderAndStatus(
                user,
                ConnectionStatus.CONNECTED
        );

        long received = connectionRepository.countByReceiverAndStatus(
                user,
                ConnectionStatus.CONNECTED
        );

        return sent + received;
    }

    @Override
    public Long getPendingCount(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        return connectionRepository.countByReceiverAndStatus(
                user,
                ConnectionStatus.PENDING
        );
    }

    @Override
    public Long getSentCount(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        return connectionRepository.countBySenderAndStatus(
                user,
                ConnectionStatus.PENDING
        );
    }

    @Override
    public List<ConnectionResponse> searchConnections(String email, String keyword) {

        return getMyConnections(email)
                .stream()
                .filter(connection ->
                        connection.getSenderName().toLowerCase().contains(keyword.toLowerCase())
                                ||
                                connection.getReceiverName().toLowerCase().contains(keyword.toLowerCase())
                )
                .toList();
    }

    @Override
    public List<ConnectionResponse> getMutualConnections(String email, Long userId) {

        // Future implementation
        // Requires custom JPQL query

        return List.of();
    }

}