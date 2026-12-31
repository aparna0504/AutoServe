import React, { useEffect, useState } from "react";
import { api } from "../../api";
import "../Shared.css";

const STATUS_STYLE = {
  "Completed":   { background: "#d1fae5", color: "#065f46" },
  "In Progress": { background: "#dbeafe", color: "#1e40af" },
  "Pending":     { background: "#fef9c3", color: "#92400e" },
};

export default function ServiceHistory() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter]     = useState("All");
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");

  useEffect(() => {
    api.getBookings()
      .then(setBookings)
      .catch(() => setError("Could not load service history."))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === "All" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Service History 📄</h1>
          <p>All your past and current service bookings.</p>
        </div>
      </div>

      {error && <div className="error-banner">⚠️ {error}</div>}

      <div className="filter-tabs">
        {["All", "Pending", "In Progress", "Completed"].map((f) => (
          <button key={f} className={`filter-tab ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}>
            {f} ({f === "All" ? bookings.length : bookings.filter(b => b.status === f).length})
          </button>
        ))}
      </div>

      {loading ? <div className="loading-msg">Loading history…</div> : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Booking ID</th><th>Vehicle</th><th>Service</th>
                <th>Date</th><th>Time Slot</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id}>
                  <td><strong>BK{String(b.id).padStart(3,"0")}</strong></td>
                  <td>{b.reg_no} – {b.make} {b.model}</td>
                  <td>{b.service_type}</td>
                  <td>{b.booking_date?.slice(0,10)}</td>
                  <td>{b.time_slot}</td>
                  <td><span className="status-badge" style={STATUS_STYLE[b.status]}>{b.status}</span></td>
                </tr>
              ))}
              {filtered.length === 0 &&
                <tr><td colSpan={6} className="empty-msg">No records found.</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}