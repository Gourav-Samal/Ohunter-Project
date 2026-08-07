import { useState, useEffect, useCallback } from "react";
import {
    getMyConnections,
    getPendingRequests,
    getSentRequests,
    getBlockedUsers
} from "../services/connectionApi";

function extractList(payload) {
    if (Array.isArray(payload)) {
        return payload;
    }

    if (!payload || typeof payload !== "object") {
        return [];
    }

    const candidates = [
        payload.data,
        payload.items,
        payload.content,
        payload.connections,
        payload.pendingRequests,
        payload.sentRequests,
        payload.blockedUsers,
        payload.results,
    ];

    for (const candidate of candidates) {
        if (Array.isArray(candidate)) {
            return candidate;
        }
    }

    return [];
}

function normalizeConnectionItem(item) {
    if (!item || typeof item !== "object") {
        return null;
    }

    const fallbackName =
        item.fullName ||
        item.name ||
        item.senderName ||
        item.receiverName ||
        "OHunter User";

    return {
        ...item,
        id:
            item.id ??
            item.connectionId ??
            item.userId ??
            `${item.senderId ?? "network"}-${item.receiverId ?? fallbackName}`,
        connectionId: item.connectionId ?? item.id ?? null,
        userId: item.userId ?? item.receiverId ?? item.senderId ?? null,
        fullName: item.fullName ?? item.name ?? item.senderName ?? item.receiverName ?? fallbackName,
        name: item.name ?? item.fullName ?? item.senderName ?? item.receiverName ?? fallbackName,
        profilePhoto:
            item.profilePhoto ??
            item.avatar ??
            item.senderProfilePhoto ??
            item.receiverProfilePhoto ??
            "",
        headline: item.headline ?? item.title ?? item.role ?? "OHunter User",
        city: item.city ?? item.location ?? "",
        mutualConnections: item.mutualConnections ?? item.mutualConnectionsCount ?? 0,
    };
}

function normalizeConnectionList(payload) {
    return extractList(payload)
        .map(normalizeConnectionItem)
        .filter(Boolean);
}

const useConnections = () => {

    const [connections, setConnections] = useState([]);
    const [pendingRequests, setPendingRequests] = useState([]);
    const [sentRequests, setSentRequests] = useState([]);
    const [blockedUsers, setBlockedUsers] = useState([]);

    const [activeRequests, setActiveRequests] = useState(0);
    const [error, setError] = useState(null);

    const startLoading = useCallback(() => {
        setActiveRequests((current) => current + 1);
    }, []);

    const stopLoading = useCallback(() => {
        setActiveRequests((current) => Math.max(0, current - 1));
    }, []);

    const loadConnections = useCallback(async () => {
        try {
            startLoading();
            setError(null);

            const data = await getMyConnections();
            const normalized = normalizeConnectionList(data);

            setConnections(normalized);
            return normalized;

        } catch (err) {
            console.error(err);
            setError(err);
            return [];
        } finally {
            stopLoading();
        }
    }, [startLoading, stopLoading]);

    const loadPendingRequests = useCallback(async () => {
        try {
            startLoading();
            setError(null);

            const data = await getPendingRequests();
            const normalized = normalizeConnectionList(data);

            setPendingRequests(normalized);
            return normalized;

        } catch (err) {
            console.error(err);
            setError(err);
            return [];
        } finally {
            stopLoading();
        }
    }, [startLoading, stopLoading]);

    const loadSentRequests = useCallback(async () => {
        try {
            startLoading();
            setError(null);

            const data = await getSentRequests();
            const normalized = normalizeConnectionList(data);

            setSentRequests(normalized);
            return normalized;

        } catch (err) {
            console.error(err);
            setError(err);
            return [];
        } finally {
            stopLoading();
        }
    }, [startLoading, stopLoading]);

    const loadBlockedUsers = useCallback(async () => {
        try {
            startLoading();
            setError(null);

            const data = await getBlockedUsers();
            const normalized = normalizeConnectionList(data);

            setBlockedUsers(normalized);
            return normalized;

        } catch (err) {
            console.error(err);
            setError(err);
            return [];
        } finally {
            stopLoading();
        }
    }, [startLoading, stopLoading]);

    useEffect(() => {
        loadConnections();
    }, [loadConnections]);

    return {
        loading: activeRequests > 0,
        error,

        connections,
        pendingRequests,
        sentRequests,
        blockedUsers,

        loadConnections,
        loadPendingRequests,
        loadSentRequests,
        loadBlockedUsers
    };
};

export default useConnections;
