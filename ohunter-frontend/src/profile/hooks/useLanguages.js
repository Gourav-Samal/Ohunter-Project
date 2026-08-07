import { useEffect, useState } from "react";
import { getLanguages } from "../services/languageApi";

export default function useLanguages(userId) {

    const [languages, setLanguages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (userId) {
            loadLanguages();
            return;
        }

        setLanguages([]);
        setLoading(false);

    }, [userId]);

    async function loadLanguages() {

        if (!userId) {
            setLanguages([]);
            setLoading(false);
            return;
        }

        setLoading(true);

        try {

            const data = await getLanguages(userId);

            setLanguages(data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    }

    return {

        languages,

        loading,

        reload: loadLanguages

    };

}
