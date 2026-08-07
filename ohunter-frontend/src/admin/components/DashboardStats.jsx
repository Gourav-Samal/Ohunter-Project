import StatCard from "./StatCard";

export default function DashboardStats({ stats }) {
  return (
    <div className="stats-grid">
      <StatCard title="Users" value={stats.users} />
      <StatCard title="Jobs" value={stats.jobs} />
      <StatCard title="Applications" value={stats.applications} />
      <StatCard title="Banned Users" value={stats.bannedUsers} />
    </div>
  );
}