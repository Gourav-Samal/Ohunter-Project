import { useEffect, useState } from "react";
import { getPublicProfile } from "../services/publicProfileApi";

export default function usePublicProfile(userId) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!userId) {
      setProfile(null);
      setLoading(false);
      setError("Profile not found.");
      return;
    }

    const loadProfile = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getPublicProfile(userId);
        setProfile(data);
      } catch (err) {
        setProfile(null);
        setError(
          err?.message || err?.error || "Failed to load public profile."
        );
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [userId]);

  return {
    profile,
    loading,
    error,
    reload: async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getPublicProfile(userId);
        setProfile(data);
      } catch (err) {
        setProfile(null);
        setError(err?.message || err?.error || "Failed to load public profile.");
      } finally {
        setLoading(false);
      }
    },
  };
}
