import { useEffect, useState } from "react";
import API from "../services/api";

function Tasks({ user }) {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: "", description: "", user_id: "" });
  const [users, setUsers] = useState([]);

  const fetchTasks = () => {
    API.get("/tasks").then((res) => setTasks(res.data));
  };

  const fetchUsers = () => {
    if (user.role === "admin") {
      API.get("/users").then((res) => setUsers(res.data));
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchUsers();
  }, []);

  const handleComplete = (id) => {
    API.patch(`/tasks/${id}`, { completed: true }).then(fetchTasks);
  };

  const handleAdd = () => {
    if (!newTask.title || !newTask.user_id) return;
    API.post("/tasks", newTask).then(() => {
      setNewTask({ title: "", description: "", user_id: "" });
      fetchTasks();
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this task?")) {
      API.delete(`/tasks/${id}`).then(fetchTasks);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Tasks</h2>
      
      {user.role === "admin" && (
        <div className="card p-3 mb-4">
          <h5>Create New Task</h5>
          <input
            className="form-control mb-2"
            placeholder="Title"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          />
          <textarea
            className="form-control mb-2"
            placeholder="Description"
            value={newTask.description}
            onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
          />
          <select
            className="form-select mb-2"
            value={newTask.user_id}
            onChange={(e) => setNewTask({ ...newTask, user_id: e.target.value })}
          >
            <option value="">Assign to User</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </select>
          <button className="btn btn-coffee" onClick={handleAdd}>Add Task</button>
        </div>
      )}

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            {user.role === "admin" && <th>Assigned To</th>}
            <th>Status</th>
            {user.role === "admin" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>{task.description}</td>
              {user.role === "admin" && <td>{task.user?.name || "Unassigned"}</td>}
              <td>
                {task.completed ? "✅ Completed" : (
                  <button className="btn btn-sm btn-success" onClick={() => handleComplete(task.id)}>Mark Done</button>
                )}
              </td>
              {user.role === "admin" && (
                <td>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(task.id)}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Tasks;
