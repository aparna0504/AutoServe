import React, { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ThemeToggle from "./ThemeToggle";

const LINKS = {
  customer: [
    ["/customer", "🏠", "Home", true],
    ["/customer/vehicles", "🚗", "My Vehicles"],
    ["/customer/book", "📅", "Book Service"],
    ["/customer/history", "📄", "History"],
  ],
  admin: [
    ["/admin", "🏠", "Dashboard", true],
    ["/admin/bookings", "📋", "Bookings"],
    ["/admin/customers", "👥", "Customers"],
    ["/admin/technicians", "🔧", "Technicians"],
    ["/admin/feedback", "⭐", "Feedback"],
  ],
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <nav className={`navbar ${open ? "open" : ""}`}>
      <div className="navbar-inner">
        <Link to={user?.role === "admin" ? "/admin" : "/customer"} className="brand"><span>🔧 Auto<b>Serve</b></span></Link>

        <ul className="nav-links" onClick={() => setOpen(false)}>
          {(LINKS[user?.role] || []).map(([to, icon, label, end]) => (
            <li key={to}>
              <NavLink to={to} end={end} className={({ isActive }) => (isActive ? "active" : "")}>
                <span aria-hidden>{icon}</span> {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-user">
          <ThemeToggle />
          <Link to={user?.role === "customer" ? "/customer/profile" : "/admin/profile"} className="nav-profile" title="Edit profile">👤 {user?.name}</Link>
          <button className="btn btn-sm btn-logout" onClick={handleLogout}>Logout</button>
        </div>

        <button className="nav-toggle" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
      </div>
    </nav>
  );
}
