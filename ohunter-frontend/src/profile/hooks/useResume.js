import { useCallback, useEffect, useState } from "react";

import {
  getResume,
  uploadResume,
  updateResume,
  deleteResume,
  downloadResume,
} from "../services/profileApi";

export default function useResume(userId) {

  const [resume, setResume] = useState(null);

  const [loading, setLoading] = useState(true);

  const [uploading, setUploading] = useState(false);

  const loadResume = useCallback(async () => {

    if (!userId) {
      setResume(null);
      setLoading(false);
      return;
    }

    setLoading(true);

    try {

      const data = await getResume(userId);

      setResume(data);

    } catch (error) {

      console.error("Failed to load resume.", error);

      setResume(null);

    } finally {

      setLoading(false);

    }

  }, [userId]);

  useEffect(() => {

    loadResume();

  }, [loadResume]);

  async function upload(file) {

    setUploading(true);

    try {

      const data = await uploadResume(userId, file);

      setResume(data);

    } finally {

      setUploading(false);

    }

  }

  async function update(file) {

    setUploading(true);

    try {

      const data = await updateResume(userId, file);

      setResume(data);

    } finally {

      setUploading(false);

    }

  }

  async function remove() {

    await deleteResume(userId);

    setResume(null);

  }

  async function download() {

    await downloadResume(userId);

  }

  return {

    resume,

    loading,

    uploading,

    upload,

    update,

    remove,

    download,

    reload: loadResume,

  };

}
