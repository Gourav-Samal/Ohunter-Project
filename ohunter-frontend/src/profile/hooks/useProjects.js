import { useEffect, useState } from "react";
import { getProjects } from "../services/projectApi";

export default function useProjects(userId) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      loadProjects();
    } else {
      setProjects([]);
      setLoading(false);
    }
  }, [userId]);

  async function loadProjects() {
    setLoading(true);

    try {
      const data = await getProjects(userId);
      setProjects(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to load projects:", error);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  }

  return {
    projects,
    loading,
    reload: loadProjects,
  };
}
