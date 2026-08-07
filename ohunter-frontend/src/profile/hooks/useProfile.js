import { useCallback, useEffect, useState } from "react";

import {
  getProfile,
  updateProfile,
} from "../services/profileApi";

export default function useProfile(userId) {

  const [profile, setProfile] = useState(null);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const loadProfile = useCallback(async () => {
    if (!userId) {
      setProfile(null);
      setLoading(false);
      return;
    }

    setLoading(true);

    setError("");

    try {

      const response = await getProfile(userId);

      setProfile(response);

    } catch (err) {

      setError(
        err?.message || "Unable to load profile."
      );

    } finally {

      setLoading(false);

    }

  }, [userId]);

  useEffect(() => {

    loadProfile();

  }, [loadProfile]);

  async function saveProfile(updatedProfile) {

    setSaving(true);

    setError("");

    try {

      const response = await updateProfile(
        userId,
        updatedProfile
      );

      setProfile(response);

      return response;

    } catch (err) {

      setError(
        err?.message || "Unable to update profile."
      );

      throw err;

    } finally {

      setSaving(false);

    }
  }

  return {

    profile,

    loading,

    saving,

    error,

    loadProfile,

    saveProfile,

    setProfile,

  };

}
