import Navbar from "./Navbar";
import "../App.css";
import { User, Mail, Phone, MapPin, Calendar, Users } from "lucide-react";

function Layout({ children, user, setUser }) {
  return (
    <div className="app-wrapper">
      <Navbar user={user} setUser={setUser} />
      <div className="main-content d-flex">
        {/* Sidebar */}
        <aside className="sidebar p-3 shadow-sm bg-light">
          <h5 className="mb-4 text-center">
            <User className="me-2" size={20} /> Your Info
          </h5>
          <ul className="list-unstyled sidebar-info">
            <li>
              <User size={18} className="me-2 text-primary" />
              {user.name}
            </li>
            <li>
              <Mail size={18} className="me-2 text-primary" />
              {user.email}
            </li>
            {user.surname && (
              <li>
                <Users size={18} className="me-2 text-primary" />
                {user.surname}
              </li>
            )}
            {user.phone && (
              <li>
                <Phone size={18} className="me-2 text-primary" />
                {user.phone}
              </li>
            )}
            {user.address && (
              <li>
                <MapPin size={18} className="me-2 text-primary" />
                {user.address}
              </li>
            )}
            {user.dob && (
              <li>
                <Calendar size={18} className="me-2 text-primary" />
                {user.dob}
              </li>
            )}
            {user.emergency_contact && (
              <li>
                <Phone size={18} className="me-2 text-danger" />
                Emergency: {user.emergency_contact}
              </li>
            )}
          </ul>
        </aside>

        {/* Page Content */}
        <main className="page-content flex-grow-1 p-4">{children}</main>
      </div>
    </div>
  );
}

export default Layout;
