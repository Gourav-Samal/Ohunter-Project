import { useEffect, useState } from "react";
import {
  getAllAdminJobs,
  deleteAdminJob,
} from "../../api";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    loadJobs();
  }, []);

  async function loadJobs() {
    const data = await getAllAdminJobs();
    setJobs(data || []);
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete Job?")) return;

    await deleteAdminJob(id);
    loadJobs();
  }

  return (
    <div>
      <h1>Job Management</h1>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Company</th>
            <th>Location</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {jobs.map((job) => (
            <tr key={job.id}>
              <td>{job.title}</td>
              <td>{job.company}</td>
              <td>{job.location}</td>

              <td>
                <button onClick={() => handleDelete(job.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}