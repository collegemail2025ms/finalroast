import { useEffect, useState } from "react";
import API from "../services/api";
import "../App.css";

function Dashboard({ user }) {
  const [tasks, setTasks] = useState([]);
  const [shifts, setShifts] = useState([]);
  const [deliveries, setDeliveries] = useState([]);
  const [lowInventory, setLowInventory] = useState([]);

  useEffect(() => {
    if (user.role === "admin") {
      // Admin Dashboard Data
      API.get("/admin_dashboard").then((res) => {
        setTasks(res.data.tasks);
        setDeliveries(res.data.upcoming_deliveries);
        setLowInventory(res.data.low_inventory);
      });
    } else {
      // Fetch tasks assigned to the current user
      API.get("/tasks").then((res) => {
        const userTasks = res.data.filter((t) => t.user_id === user.id);
        setTasks(userTasks);
      });

      // Fetch shifts for the current user
      API.get("/roster_entries").then((res) => {
        const userShifts = res.data.filter((entry) => entry.user_id === user.id);
        setShifts(userShifts);
      });
    }
  }, [user.id, user.role]);

  const markTaskDone = (taskId) => {
    API.patch(`/tasks/${taskId}`, { completed: true }).then(() => {
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, completed: true } : t))
      );
    });
  };

  return (
    <div className="dashboard-container container-fluid">
      <main className="col-12 p-4">
        <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <h3 className="card-title">
              Welcome back, {user.name}!
            </h3>
            <p className="card-text">
              {user.role === "admin"
                ? "Here is your admin dashboard."
                : "Here are your tasks and upcoming shifts."}
            </p>
          </div>
        </div>

        {/* Admin View */}
        {user.role === "admin" ? (
          <>
            {/* All Tasks */}
            <div className="card mb-4 shadow-sm">
              <div className="card-body">
                <h4>All Tasks</h4>
                {tasks.length === 0 ? (
                  <p>No tasks available.</p>
                ) : (
                  <ul className="list-group">
                    {tasks.map((task) => (
                      <li key={task.id} className="list-group-item">
                        {task.title} — Assigned to User #{task.user_id}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Deliveries */}
            <div className="card mb-4 shadow-sm">
              <div className="card-body">
                <h4>Upcoming Deliveries</h4>
                {deliveries.length === 0 ? (
                  <p>No upcoming deliveries.</p>
                ) : (
                  <ul className="list-group">
                    {deliveries.map((delivery) => (
                      <li key={delivery.id} className="list-group-item">
                        {delivery.courier} — {delivery.expected_date}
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
                  <p>All inventory is sufficient.</p>
                ) : (
                  <ul className="list-group">
                    {lowInventory.map((item) => (
                      <li key={item.id} className="list-group-item">
                        {item.name} — {item.quantity} left
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* User Tasks */}
            <div className="card mb-4 shadow-sm">
              <div className="card-body">
                <h4>Your Tasks</h4>
                {tasks.length === 0 ? (
                  <p>No tasks assigned.</p>
                ) : (
                  <ul className="list-group">
                    {tasks.map((task) => (
                      <li
                        key={task.id}
                        className="list-group-item d-flex justify-content-between align-items-center"
                      >
                        {task.title}
                        {task.completed ? (
                          <span className="badge bg-success">Done</span>
                        ) : (
                          <button
                            className="btn btn-sm btn-outline-success"
                            onClick={() => markTaskDone(task.id)}
                          >
                            Mark Done
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* User Shifts */}
            <div className="card shadow-sm">
              <div className="card-body">
                <h4>Your Shifts</h4>
                {shifts.length === 0 ? (
                  <p>No shifts assigned.</p>
                ) : (
                  <ul className="list-group">
                    {shifts.map((shift) => (
                      <li key={shift.id} className="list-group-item">
                        {shift.date} — {shift.shift}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
