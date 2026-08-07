import { useLocation } from "react-router-dom";

const TITLES = {
  "/employer/dashboard": "Employer Dashboard",
  "/employer/post-job": "Post a Job",
  "/employer/my-jobs": "My Jobs",
};

function getPageTitle(pathname) {
  if (pathname.includes("/applicants")) {
    return "Applicants";
  }

  return TITLES[pathname] || "Employer Workspace";
}

export default function EmployerHeader() {
  const location = useLocation();

  return (
    <header className="employer-header">
      <div>
        <p className="employer-header-kicker">OHunter Employer</p>
        <h1>{getPageTitle(location.pathname)}</h1>
      </div>
    </header>
  );
}
