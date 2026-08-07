import { Outlet } from "react-router-dom";
import EmployerSidebar from "../components/EmployerSidebar";
import EmployerHeader from "../components/EmployerHeader";
import "../styles/employer.css";

export default function EmployerLayout() {
  return (
    <main className="page-container employer-dashboard-page">
      <div className="employer-dashboard-layout">

        {/* Left Sidebar */}
        <EmployerSidebar />

        {/* Right Content */}
        <section className="employer-main">
          <EmployerHeader />
          <div className="employer-content-shell">
            <Outlet />
          </div>
        </section>

      </div>
    </main>
  );
}
