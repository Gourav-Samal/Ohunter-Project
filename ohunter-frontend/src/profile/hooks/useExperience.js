import { useEffect, useState } from "react";
import { getExperiences } from "../services/experienceApi";

export default function useExperience(userId) {

    const [experiences, setExperiences] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (userId) {
            loadExperiences();
            return;
        }

        setExperiences([]);
        setLoading(false);

    }, [userId]);

    async function loadExperiences() {

        if (!userId) {
            setExperiences([]);
            setLoading(false);
            return;
        }

        setLoading(true);

        try {

            const data = await getExperiences(userId);

            setExperiences(data);

        } catch (err) {

            console.error(err);

        } finally {

            setLoading(false);

        }

    }

    return {

        experiences,

        loading,

        reload: loadExperiences

    };

}
