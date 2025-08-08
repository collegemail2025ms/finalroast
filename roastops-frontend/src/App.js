import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Roster from "./pages/Roster";
import Inventory from "./pages/Inventory";
import UserManagement from "./pages/UserManagement";
import Profile from "./pages/Profile";
import Layout from "./components/Layout";
import Deliveries from "./pages/Deliveries";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  return (
    <Router>
      <Routes>
        {/* Home and Register always visible */}
        <Route path="/" element={<Home setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />

        {/* Protected routes */}
        {user && (
          <>
            <Route
              path="/dashboard"
              element={
                <Layout user={user} setUser={setUser}>
                  <Dashboard user={user} />
                </Layout>
              }
            />
            <Route
              path="/tasks"
              element={
                <Layout user={user} setUser={setUser}>
                  <Tasks user={user} />
                </Layout>
              }
            />
            <Route
              path="/roster"
              element={
                <Layout user={user} setUser={setUser}>
                  <Roster user={user} />
                </Layout>
              }
            />
            <Route
              path="/inventory"
              element={
                user.role === "admin" ? (
                  <Layout user={user} setUser={setUser}>
                    <Inventory />
                  </Layout>
                ) : (
                  <Home setUser={setUser} />
                )
              }
            />
            <Route
              path="/users"
              element={
                user.role === "admin" ? (
                  <Layout user={user} setUser={setUser}>
                    <UserManagement />
                  </Layout>
                ) : (
                  <Home setUser={setUser} />
                )
              }
            />
            <Route
              path="/profile"
              element={
                <Layout user={user} setUser={setUser}>
                  <Profile user={user} />
                </Layout>
              }
            />
            <Route
              path="/deliveries"
              element={
                <Layout user={user} setUser={setUser}>
                  <Deliveries user={user} />
                </Layout>
              }
            />
          </>
        )}
      </Routes>
    </Router>
  );
}

export default App;
