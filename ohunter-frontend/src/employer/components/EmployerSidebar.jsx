import { NavLink } from "react-router-dom";

function dashboardNavClass({ isActive }) {
  return `dashboard-nav-link${isActive ? " active" : ""}`;
}

export default function EmployerSidebar() {
  return (
    <aside className="employer-sidebar">
      <div className="employer-sidebar-brand">
        <span className="navbar-logo-accent">O</span>
        <span className="navbar-logo-rest"> HUNTER</span>
      </div>

      <nav className="employer-sidebar-nav">

        <NavLink
          to="/employer/dashboard"
          className={dashboardNavClass}
        >
          📊 Dashboard
        </NavLink>

        <NavLink
          to="/employer/post-job"
          className={dashboardNavClass}
        >
          ➕ Post a Job
        </NavLink>

        <NavLink
          to="/employer/my-jobs"
          className={dashboardNavClass}
        >
          Manage Jobs
        </NavLink>

      </nav>
    </aside>
  );
}
