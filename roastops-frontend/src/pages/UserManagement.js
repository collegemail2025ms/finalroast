import { useEffect, useState } from "react";
import API from "../services/api";
import "../App.css";

function UserManagement() {
  const [users, setUsers] = useState([]);

  const fetchUsers = () => {
    API.get("/users")
      .then((res) => setUsers(res.data))
      .catch(() => alert("Failed to fetch users"));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const changeRole = (id, newRole) => {
    API.patch(`/users/${id}`, { role: newRole }).then(fetchUsers);
  };

  const deleteUser = (id) => {
    if (window.confirm("Delete this user?")) {
      API.delete(`/users/${id}`).then(fetchUsers);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-sm">
        <h2 className="mb-4">User Management</h2>
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  {u.role === "user" ? (
                    <button
                      className="btn btn-sm btn-coffee me-2"
                      onClick={() => changeRole(u.id, "admin")}
                    >
                      Make Admin
                    </button>
                  ) : (
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => changeRole(u.id, "user")}
                    >
                      Demote
                    </button>
                  )}
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteUser(u.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserManagement;
