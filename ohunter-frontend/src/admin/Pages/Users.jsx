import { useEffect, useState } from "react";
import {
  getAllUsers,
  banUser,
  unbanUser,
  deleteUser,
} from "../../api";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    const data = await getAllUsers();
    setUsers(data || []);
  }

  async function handleBan(user) {
    if (user.isBanned) {
      await unbanUser(user.id);
    } else {
      await banUser(user.id);
    }

    loadUsers();
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete User?")) return;

    await deleteUser(id);
    loadUsers();
  }

  return (
    <div>
      <h1>User Management</h1>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>{user.isBanned ? "Banned" : "Active"}</td>

              <td>
                <button onClick={() => handleBan(user)}>
                  {user.isBanned ? "Unban" : "Ban"}
                </button>

                <button
                  onClick={() => handleDelete(user.id)}
                  style={{ marginLeft: "10px" }}
                >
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