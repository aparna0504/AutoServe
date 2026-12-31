import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, bookingRef, dateOnly } from "../../api";
import { useAuth } from "../../context/AuthContext";
import { PageHeader, StatusBadge, ErrorAlert, Loading, EmptyState } from "../../components/ui";

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.customerStats(), api.getBookings()])
      .then(([s, b]) => { setStats(s); setBookings(b.slice(0, 5)); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const cards = stats && [
    { label: "Total bookings", value: stats.total, icon: "📋", c: "#4361ee", to: "/customer/history" },
    { label: "Pending", value: stats.pending, icon: "⏳", c: "#f59e0b", to: "/customer/history" },
    { label: "In progress", value: stats.inprogress, icon: "🔧", c: "#0ea5e9", to: "/customer/history" },
    { label: "Completed", value: stats.completed, icon: "✅", c: "#10b981", to: "/customer/history" },
    { label: "My vehicles", value: stats.vehicles, icon: "🚗", c: "#e94560", to: "/customer/vehicles" },
  ];

  return (
    <>
      <PageHeader title={`Hello, ${user?.name} 👋`} subtitle="What would you like to do today?" />
      <ErrorAlert>{error}</ErrorAlert>

      <div className="actions">
        <Link to="/customer/book" className="action"><span className="ico">📅</span><div><strong>Book a service</strong><span className="d">Pick a date and technician</span></div></Link>
        <Link to="/customer/vehicles" className="action"><span className="ico">🚗</span><div><strong>My vehicles</strong><span className="d">Add or edit your vehicles</span></div></Link>
        <Link to="/customer/history" className="action"><span className="ico">📄</span><div><strong>Service history</strong><span className="d">Invoices and ratings</span></div></Link>
      </div>

      {loading ? <div style={{ marginTop: 28 }}><Loading rows={3} /></div> : !error && (
        <>
          <div className="section-title">Your summary</div>
          <div className="stats">
            {cards.map((s) => (
              <Link key={s.label} to={s.to} className="stat" style={{ "--c": s.c }}>
                <span className="ico">{s.icon}</span>
                <div><div className="val">{s.value}</div><div className="lbl">{s.label}</div></div>
              </Link>
            ))}
          </div>

          <div className="section-title">Recent bookings <Link to="/customer/history">View all →</Link></div>
          <div className="table-wrap">
            {bookings.length === 0 ? (
              <EmptyState icon="📅" title="No bookings yet" text="Book your first service in a few clicks."
                action={<Link className="btn btn-primary" to="/customer/book">Book a service</Link>} />
            ) : (
              <table className="table">
                <thead><tr><th>Booking</th><th>Vehicle</th><th>Service</th><th>Date</th><th>Status</th></tr></thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id}>
                      <td><strong>{bookingRef(b.id)}</strong></td>
                      <td>{b.make} {b.model}<span className="cell-sub">{b.reg_no}</span></td>
                      <td>{b.service_type}</td>
                      <td>{dateOnly(b.booking_date)}</td>
                      <td><StatusBadge status={b.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </>
  );
}
