import { useEffect, useState } from "react";
import { getCertifications } from "../services/certificationApi";

export default function useCertifications(userId) {

    const [certifications, setCertifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (userId) {
            loadCertifications();
            return;
        }

        setCertifications([]);
        setLoading(false);

    }, [userId]);

    async function loadCertifications() {

        if (!userId) {
            setCertifications([]);
            setLoading(false);
            return;
        }

        setLoading(true);

        try {

            const data = await getCertifications(userId);

            setCertifications(data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    }

    return {

        certifications,

        loading,

        reload: loadCertifications

    };

}
