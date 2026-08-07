import { useEffect, useMemo, useState } from "react";
import {
  banUser,
  deleteAdminJob,
  deleteUser,
  getAllAdminApplications,
  getAllAdminJobs,
  getAllUsers,
  getDashboard,
  unbanUser,
} from "../api";
import "../css/AdminPanel.css";

const TABS = ["Dashboard", "Users", "Jobs", "Applications"];

const defaultStats = {
  users: 0,
  jobs: 0,
  applications: 0,
  bannedUsers: 0,
};

function getBannedStatus(user) {
  return Boolean(user?.isBanned ?? user?.banned ?? user?.is_banned);
}

function normalizeUser(user) {
  const banned = getBannedStatus(user);

  return {
    ...user,
    isBanned: banned,
    banned,
    is_banned: banned,
  };
}

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [stats, setStats] = useState(defaultStats);
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadDashboard() {
    const response = await getDashboard();

    setStats((currentStats) => ({
      ...currentStats,
      users: response?.users ?? 0,
      jobs: response?.jobs ?? 0,
      applications: response?.applications ?? 0,
      bannedUsers: response?.bannedUsers ?? response?.banned_users ?? currentStats.bannedUsers,
    }));
  }

  async function loadUsers() {
    const response = await getAllUsers();

    const normalizedUsers = Array.isArray(response) ? response.map(normalizeUser) : [];

    setUsers(normalizedUsers);
    setStats((currentStats) => ({
      ...currentStats,
      bannedUsers: normalizedUsers.filter((user) => user.isBanned).length,
    }));

    return normalizedUsers;
  }

  async function loadJobs() {
    const response = await getAllAdminJobs();
    setJobs(Array.isArray(response) ? response : []);
  }

  async function loadApplications() {
    const response = await getAllAdminApplications();
    setApplications(Array.isArray(response) ? response : []);
  }

  useEffect(() => {
    let active = true;

    async function loadTab() {
      setLoading(true);
      setError("");

      try {
        if (activeTab === "Dashboard") {
          await loadDashboard();
        }

        if (activeTab === "Users") {
          await loadUsers();
        }

        if (activeTab === "Jobs") {
          await loadJobs();
        }

        if (activeTab === "Applications") {
          await loadApplications();
        }
      } catch (requestError) {
        if (!active) return;
        setError(requestError?.message || requestError?.error || "Unable to load admin data.");
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadTab();
    return () => {
      active = false;
    };
  }, [activeTab]);

  const statsCards = useMemo(
    () => [
      { label: "Total Users", value: stats.users },
      { label: "Active Jobs", value: stats.jobs },
      { label: "Total Applications", value: stats.applications },
      { label: "Banned Users", value: stats.bannedUsers },
    ],
    [stats],
  );

  async function handleBanToggle(user) {
    try {
      const currentlyBanned = getBannedStatus(user);
      const nextBanned = !currentlyBanned;
      await (currentlyBanned ? unbanUser(user.id) : banUser(user.id));

      setUsers((currentUsers) =>
        currentUsers.map((currentUser) =>
          currentUser.id === user.id
            ? normalizeUser({
                ...currentUser,
                isBanned: nextBanned,
                banned: nextBanned,
                is_banned: nextBanned,
              })
            : currentUser,
        ),
      );

      setStats((currentStats) => ({
        ...currentStats,
        bannedUsers: Math.max(0, currentStats.bannedUsers + (nextBanned ? 1 : -1)),
      }));

      await Promise.all([loadUsers(), loadDashboard()]);
    } catch (requestError) {
      setError(requestError?.message || requestError?.error || "Unable to update user status.");
    }
  }

  async function handleDeleteUser(userId) {
    if (!window.confirm("Delete this user? This action cannot be undone.")) return;
    try {
      await deleteUser(userId);
      await Promise.all([loadUsers(), loadDashboard()]);
    } catch (requestError) {
      setError(requestError?.message || requestError?.error || "Unable to delete user.");
    }
  }

  async function handleDeleteJob(jobId) {
    if (!window.confirm("Delete this job? This action cannot be undone.")) return;
    try {
      await deleteAdminJob(jobId);
      await Promise.all([loadJobs(), loadDashboard()]);
    } catch (requestError) {
      setError(requestError?.message || requestError?.error || "Unable to delete job.");
    }
  }

  return (
    <main className="admin-panel-page">
      <section className="admin-layout">
        <aside className="admin-sidebar">
          <div className="admin-brand">
            <h2>OHunter Admin</h2>
            <p>Control center</p>
          </div>
          <nav className="admin-nav">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`admin-nav-link${activeTab === tab ? " active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </nav>
        </aside>

        <section className="admin-main">
          <header className="admin-main-header">
            <h1>{activeTab}</h1>
            <p>Manage platform-wide resources and moderation actions.</p>
          </header>

          {error ? <p className="admin-message error">{error}</p> : null}
          {loading ? <p className="admin-message">Loading...</p> : null}

          {!loading && activeTab === "Dashboard" ? (
            <div className="admin-stats-grid">
              {statsCards.map((card) => (
                <article className="admin-stat-card" key={card.label}>
                  <p>{card.label}</p>
                  <h3>{card.value}</h3>
                </article>
              ))}
            </div>
          ) : null}

          {!loading && activeTab === "Users" ? (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td>
                        <span className={`status-pill ${getBannedStatus(user) ? "banned" : "active"}`}>
                          {getBannedStatus(user) ? "Banned" : "Active"}
                        </span>
                      </td>
                      <td>
                        <div className="admin-actions-cell">
                          <button
                            type="button"
                            className={`admin-pill-btn ${getBannedStatus(user) ? "success" : "warning"}`}
                            onClick={() => handleBanToggle(user)}
                          >
                            {getBannedStatus(user) ? "Unban" : "Ban"}
                          </button>
                          <button
                            type="button"
                            className="admin-pill-btn danger"
                            onClick={() => handleDeleteUser(user.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          {!loading && activeTab === "Jobs" ? (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Company</th>
                    <th>Location</th>
                    <th>Posted By</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map((job) => (
                    <tr key={job.id}>
                      <td>{job.title}</td>
                      <td>{job.company?.name || "-"}</td>
                      <td>{job.location || "-"}</td>
                      <td>{job.postedBy?.fullName || "-"}</td>
                      <td>
                        <button
                          type="button"
                          className="admin-pill-btn danger"
                          onClick={() => handleDeleteJob(job.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          {!loading && activeTab === "Applications" ? (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Applicant Name</th>
                    <th>Job Title</th>
                    <th>Applied At</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((application) => (
                    <tr key={application.id}>
                      <td>{application.applicantName || "-"}</td>
                      <td>{application.jobTitle || "-"}</td>
                      <td>{application.appliedAt ? new Date(application.appliedAt).toLocaleString() : "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </section>
      </section>
    </main>
  );
}
