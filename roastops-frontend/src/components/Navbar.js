import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import "../App.css";
import {
  Home,
  ListChecks,
  ClipboardList,
  Package,
  Warehouse,
  Users,
  User as UserIcon,
  LogOut,
} from "lucide-react";

function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  if (!user) return null;

  const menuItems = [
    { path: "/dashboard", label: "Dashboard", icon: <Home size={18} /> },
    { path: "/tasks", label: "Tasks", icon: <ListChecks size={18} /> },
    { path: "/roster", label: "Roster", icon: <ClipboardList size={18} /> },
    { path: "/deliveries", label: "Deliveries", icon: <Package size={18} /> },
  ];

  if (user.role === "admin") {
    menuItems.push(
      { path: "/inventory", label: "Inventory", icon: <Warehouse size={18} /> },
      { path: "/users", label: "Users", icon: <Users size={18} /> }
    );
  }

  menuItems.push({ path: "/profile", label: "Profile", icon: <UserIcon size={18} /> });

  return (
    <nav className="navbar navbar-expand-lg coffee-navbar">
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand" to="/dashboard">
          RoastOps ☕
        </Link>

        {/* Toggle for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Menu */}
        <div className={`collapse navbar-collapse ${isCollapsed ? "" : "show"}`}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {menuItems.map((item) => (
              <li key={item.path} className="nav-item">
                <Link
                  className={`nav-link d-flex align-items-center ${
                    location.pathname === item.path ? "active" : ""
                  }`}
                  to={item.path}
                >
                  {item.icon}
                  <span className="ms-2">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          {/* User Info + Logout */}
          <div className="d-flex align-items-center">
            <span className="text-white me-3">
              {user.name} ({user.role})
            </span>
            <button className="btn btn-sm btn-light d-flex align-items-center" onClick={handleLogout}>
              <LogOut size={16} className="me-1" /> Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
