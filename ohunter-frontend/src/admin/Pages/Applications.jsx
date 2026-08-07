import { useEffect, useState } from "react";
import { getAllAdminApplications } from "../../api";

export default function Applications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    loadApplications();
  }, []);

  async function loadApplications() {
    const data = await getAllAdminApplications();
    setApplications(data || []);
  }

  return (
    <div>
      <h1>Applications</h1>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Applicant</th>
            <th>Job</th>
            <th>Applied At</th>
          </tr>
        </thead>

        <tbody>
          {applications.map((app) => (
            <tr key={app.id}>
              <td>{app.applicantName}</td>
              <td>{app.jobTitle}</td>
              <td>
                {app.appliedAt
                  ? new Date(app.appliedAt).toLocaleString()
                  : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}