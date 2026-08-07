import { useEffect, useState } from "react";
import { getDashboard } from "../../api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    users: 0,
    jobs: 0,
    applications: 0,
    bannedUsers: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      const data = await getDashboard();
      setStats(data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div>
      <h1>Admin Dashboard</h1>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <h2>{stats.users}</h2>
          <p>Total Users</p>
        </div>

        <div className="admin-stat-card">
          <h2>{stats.jobs}</h2>
          <p>Total Jobs</p>
        </div>

        <div className="admin-stat-card">
          <h2>{stats.applications}</h2>
          <p>Total Applications</p>
        </div>

        <div className="admin-stat-card">
          <h2>{stats.bannedUsers}</h2>
          <p>Banned Users</p>
        </div>
      </div>
    </div>
  );
}
