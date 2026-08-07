export default function AdminHeader({ title }) {
  return (
    <div className="admin-header">
      <h1>{title}</h1>
      <p>OHunter Administration Panel</p>
    </div>
  );
}