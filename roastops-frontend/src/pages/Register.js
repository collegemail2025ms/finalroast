import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });
  const navigate = useNavigate();

  const handleRegister = async () => {
  try {
    await API.post("/register", { user: form });
    navigate("/");
  } catch (err) {
    console.error("Registration failed:", err);
    alert("Registration failed.");
  }
};

  return (
    <div className="home-container d-flex justify-content-center align-items-center">
      <div className="home-card text-center shadow">
        <h2 className="mb-4">Register</h2>
        <input
          className="form-control mb-3"
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="form-control mb-3"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          className="form-control mb-3"
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <select
          className="form-select mb-3"
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <button className="btn btn-coffee w-100 mb-3" onClick={handleRegister}>
          Register
        </button>
        <p className="text-muted">
          Already have an account? <a href="/">Log In</a>
        </p>
      </div>
    </div>
  );
}

export default Register;
