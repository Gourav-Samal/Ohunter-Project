import { useEffect, useState } from "react";
import { getSkills } from "../services/skillsApi";

export default function useSkills(userId) {

    const [skills, setSkills] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (userId) {
            loadSkills();
            return;
        }

        setSkills([]);
        setLoading(false);

    }, [userId]);

    async function loadSkills() {

        if (!userId) {
            setSkills([]);
            setLoading(false);
            return;
        }

        setLoading(true);

        try {

            const data = await getSkills(userId);

            setSkills(data);

        } catch (error) {

            console.error("Failed to load skills:", error);

        } finally {

            setLoading(false);

        }

    }

    return {

        skills,

        loading,

        reload: loadSkills

    };

}
