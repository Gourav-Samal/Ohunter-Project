import { useCallback, useEffect, useState } from "react";

import {
    getFeatured,
    deleteFeatured,
} from "../services/featuredApi";

export default function useFeatured(userId) {

    const [featured, setFeatured] = useState([]);

    const [loading, setLoading] = useState(true);

    const reload = useCallback(async () => {

        if (!userId) return;

        setLoading(true);

        try {

            const data = await getFeatured(userId);

            setFeatured(data);

        } catch (error) {

            console.error(error);

            setFeatured([]);

        } finally {

            setLoading(false);

        }

    }, [userId]);

    useEffect(() => {

        reload();

    }, [reload]);

    async function remove(featuredId) {

        await deleteFeatured(
            userId,
            featuredId
        );

        reload();

    }

    return {

        featured,

        loading,

        remove,

        reload,

    };

}