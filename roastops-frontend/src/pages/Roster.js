import { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import API from "../services/api";
import "../App.css";

function Roster({ user }) {
  const [roster, setRoster] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [newEntry, setNewEntry] = useState({ user_id: "", shift: "" });

  const fetchData = () => {
    API.get("/roster_entries").then((res) => setRoster(res.data));
    API.get("/users").then((res) => setUsers(res.data));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = () => {
    if (!newEntry.user_id || !newEntry.shift) return;
    API.post("/roster_entries", {
      roster_entry: { ...newEntry, date: selectedDate.toISOString().split("T")[0] }
    }).then(fetchData);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this shift?")) {
      API.delete(`/roster_entries/${id}`).then(fetchData);
    }
  };

  const handleUpdate = (entry) => {
    const newShift = prompt("Enter new shift", entry.shift);
    if (newShift) {
      API.patch(`/roster_entries/${entry.id}`, {
        roster_entry: { shift: newShift }
      }).then(fetchData);
    }
  };

  const formatDate = (date) => date.toISOString().split("T")[0];
  const entriesForDate = roster.filter((e) => e.date === formatDate(selectedDate));

  return (
    <div className="container mt-4 roster-container">
      <h2 className="mb-4">Roster Calendar</h2>
      <div className="row">
        {/* Calendar */}
        <div className="col-lg-5 mb-4">
          <div className="card p-3 shadow-sm">
            <Calendar onChange={setSelectedDate} value={selectedDate} />
          </div>
        </div>

        {/* Shifts List */}
        <div className="col-lg-7">
          <div className="card p-3 shadow-sm mb-4">
            <h4>Shifts on {formatDate(selectedDate)}</h4>
            {entriesForDate.length === 0 ? (
              <p>No shifts for this date.</p>
            ) : (
              <ul className="list-group">
                {entriesForDate.map((entry) => (
                  <li
                    key={entry.id}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    {entry.user?.name || "Unassigned"} — {entry.shift}
                    {user.role === "admin" && (
                      <div>
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => handleUpdate(entry)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(entry.id)}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Add Shift Form (Admin Only) */}
          {user.role === "admin" && (
            <div className="card p-3 shadow-sm">
              <h5>Add Shift</h5>
              <select
                className="form-select mb-2"
                value={newEntry.user_id}
                onChange={(e) => setNewEntry({ ...newEntry, user_id: e.target.value })}
              >
                <option value="">Select User</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
              <input
                className="form-control mb-2"
                placeholder="Shift (e.g., 9–17)"
                value={newEntry.shift}
                onChange={(e) => setNewEntry({ ...newEntry, shift: e.target.value })}
              />
              <button className="btn btn-coffee w-100" onClick={handleAdd}>
                Add Shift
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Roster;
