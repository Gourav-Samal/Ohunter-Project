import { useState, useEffect, useCallback } from "react";
import {
    getConnectionStatus,
    sendConnectionRequest
} from "../services/connectionApi";

const useConnectionStatus = (userId) => {

    const [status, setStatus] = useState("NONE");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchStatus = useCallback(async () => {

        if (!userId) return;

        try {
            setLoading(true);

            const response = await getConnectionStatus(userId);

            setStatus(response.status);

        } catch (err) {
            console.error(err);
            setError(err);
        } finally {
            setLoading(false);
        }

    }, [userId]);

    useEffect(() => {
        fetchStatus();
    }, [fetchStatus]);

    const connect = async () => {

        try {
            setLoading(true);

            await sendConnectionRequest(userId);

            setStatus("PENDING");

        } catch (err) {
            console.error(err);
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }

    };

    return {
        status,
        loading,
        error,
        connect,
        refreshStatus: fetchStatus
    };
};

export default useConnectionStatus;