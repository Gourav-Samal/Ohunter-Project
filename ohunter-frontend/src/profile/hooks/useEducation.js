import { useEffect, useState } from "react";
import { getEducations } from "../services/educationApi";

export default function useEducation(userId) {

    const [educations, setEducations] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (userId) {
            loadEducations();
            return;
        }

        setEducations([]);
        setLoading(false);

    }, [userId]);

    async function loadEducations() {

        if (!userId) {
            setEducations([]);
            setLoading(false);
            return;
        }

        setLoading(true);

        try {

            const data = await getEducations(userId);

            setEducations(data);

        } catch (error) {

            console.error("Failed to load educations:", error);

        } finally {

            setLoading(false);

        }

    }

    return {

        educations,

        loading,

        reload: loadEducations

    };

}
