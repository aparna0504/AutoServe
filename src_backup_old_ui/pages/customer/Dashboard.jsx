import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../api";
import "../Shared.css";
import { useAuth } from "../../context/Authcontext";

const STATUS_STYLE = {
  Completed: { background: "#d1fae5", color: "#065f46" },
  "In Progress": { background: "#dbeafe", color: "#1e40af" },
  Pending: { background: "#fef9c3", color: "#92400e" },
};

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.customerStats(), api.getBookings()])
      .then(([s, b]) => {
        setStats(s);
        setBookings(b.slice(0, 5));
      })
      .catch(() =>
        setError(
          "Could not load data. Make sure the backend is running on port 5000."
        )
      )
      .finally(() => setLoading(false));
  }, []);

  const statCards = stats
    ? [
        {
          label: "Total Bookings",
          value: stats.total,
          icon: "📋",
          color: "#4361ee",
        },
        {
          label: "Pending",
          value: stats.pending,
          icon: "⏳",
          color: "#f4a261",
        },
        {
          label: "In Progress",
          value: stats.inprogress,
          icon: "🔧",
          color: "#4cc9f0",
        },
        {
          label: "Completed",
          value: stats.completed,
          icon: "✅",
          color: "#2d9a4e",
        },
        {
          label: "My Vehicles",
          value: stats.vehicles,
          icon: "🚗",
          color: "#e94560",
        },
      ]
    : [];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Welcome back, {user?.name} 👋</h1>
          <p>Here's a summary of your service activity.</p>
        </div>
      </div>

      {error && <div className="error-banner">⚠️ {error}</div>}
      {loading && <div className="loading-msg">Loading your dashboard…</div>}

      {!loading && !error && (
        <>
          <div className="stats-grid">
            {statCards.map((s) => (
              <div
                className="stat-card"
                key={s.label}
                style={{ borderTop: `4px solid ${s.color}` }}
              >
                <span className="stat-icon">{s.icon}</span>
                <div>
                  <div className="stat-value" style={{ color: s.color }}>
                    {s.value}
                  </div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="section-title">Quick Actions</div>
          <div className="quick-actions">
            <Link to="/customer/book" className="action-card">
              📅 Book Service
            </Link>
            <Link to="/customer/vehicles" className="action-card">
              🚗 Add Vehicle
            </Link>
            <Link to="/customer/history" className="action-card">
              📄 View History
            </Link>
          </div>

          <div className="section-title">Recent Bookings</div>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Vehicle</th>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="empty-msg">
                      No bookings yet.
                    </td>
                  </tr>
                ) : (
                  bookings.map((b) => (
                    <tr key={b.id}>
                      <td>
                        <strong>BK{String(b.id).padStart(3, "0")}</strong>
                      </td>
                      <td>
                        {b.reg_no} – {b.make} {b.model}
                      </td>
                      <td>{b.service_type}</td>
                      <td>{b.booking_date?.slice(0, 10)}</td>
                      <td>
                        <span
                          className="status-badge"
                          style={STATUS_STYLE[b.status]}
                        >
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
