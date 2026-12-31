import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useAuth } from "../context/Authcontext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">🔧</span>
        <span className="brand-name">AutoServe</span>
      </div>

      <ul className="navbar-links">
        {user?.role === "customer" && (
          <>
            <li><Link to="/customer">Dashboard</Link></li>
            <li><Link to="/customer/vehicles">My Vehicles</Link></li>
            <li><Link to="/customer/book">Book Service</Link></li>
            <li><Link to="/customer/history">Service History</Link></li>
          </>
        )}
        {user?.role === "admin" && (
          <>
            <li><Link to="/admin">Dashboard</Link></li>
            <li><Link to="/admin/bookings">Bookings</Link></li>
            <li><Link to="/admin/customers">Customers</Link></li>
            <li><Link to="/admin/technicians"> Technicians</Link></li>
          </>
        )}
      </ul>

      <div className="navbar-user">
        <span className="user-name">👤 {user?.name}</span>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

