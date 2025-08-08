import { useEffect, useState } from "react";
import API from "../services/api";
import "../App.css";

function AdminDashboard() {
  const [tasks, setTasks] = useState([]);
  const [deliveries, setDeliveries] = useState([]);
  const [lowInventory, setLowInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/admin_dashboard")
      .then((res) => {
        setTasks(res.data.tasks);
        setDeliveries(res.data.upcoming_deliveries);
        setLowInventory(res.data.low_inventory);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch admin dashboard data");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading admin dashboard...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="container-fluid admin-dashboard">
      <h2 className="mt-3 mb-4">Admin Dashboard</h2>

      {/* All Tasks */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h4>All Tasks</h4>
          {tasks.length === 0 ? (
            <p>No tasks available.</p>
          ) : (
            <ul className="list-group">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <span>
                    <strong>{task.title}</strong> — {task.description || "No description"}
                  </span>
                  {task.completed ? (
                    <span className="badge bg-success">Done</span>
                  ) : (
                    <span className="badge bg-warning">Pending</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Upcoming Deliveries */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h4>Upcoming Deliveries</h4>
          {deliveries.length === 0 ? (
            <p>No upcoming deliveries.</p>
          ) : (
            <ul className="list-group">
              {deliveries.map((delivery) => (
                <li key={delivery.id} className="list-group-item">
                  <strong>{delivery.courier}</strong> — {delivery.expected_date}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Low Inventory */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h4>Low Inventory (Less than 2)</h4>
          {lowInventory.length === 0 ? (
            <p>All inventory levels are sufficient.</p>
          ) : (
            <ul className="list-group">
              {lowInventory.map((item) => (
                <li key={item.id} className="list-group-item">
                  <strong>{item.name}</strong> — {item.quantity} left
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
