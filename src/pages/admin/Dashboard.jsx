import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, bookingRef, dateOnly } from "../../api";
import { useAuth } from "../../context/AuthContext";
import { PageHeader, StatusBadge, ErrorAlert, Loading, EmptyState } from "../../components/ui";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.adminStats(), api.getBookings()])
      .then(([s, b]) => { setStats(s); setBookings(b); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const needsAction = bookings.filter((b) => !["Completed", "Cancelled"].includes(b.status)).slice(0, 6);

  const cards = stats && [
    { label: "Pending – needs action", value: stats.pending, icon: "⏳", c: "#f59e0b", to: "/admin/bookings" },
    { label: "In progress", value: stats.inprogress, icon: "🔧", c: "#0ea5e9", to: "/admin/bookings" },
    { label: "Total bookings", value: stats.totalBookings, icon: "📋", c: "#4361ee", to: "/admin/bookings" },
    { label: "Completed today", value: stats.completedToday, icon: "✅", c: "#10b981", to: "/admin/bookings" },
    { label: "Customers", value: stats.totalCustomers, icon: "👥", c: "#8b5cf6", to: "/admin/customers" },
    { label: "Vehicles", value: stats.totalVehicles, icon: "🚗", c: "#e94560", to: "/admin/customers" },
  ];

  return (
    <>
      <PageHeader title={`Welcome, ${user?.name}`} subtitle="Here's what needs your attention." />
      <ErrorAlert>{error}</ErrorAlert>
      {loading ? <Loading rows={3} /> : !error && (
        <>
          <div className="stats">
            {cards.map((s) => (
              <Link key={s.label} to={s.to} className="stat" style={{ "--c": s.c }}>
                <span className="ico">{s.icon}</span>
                <div><div className="val">{s.value}</div><div className="lbl">{s.label}</div></div>
              </Link>
            ))}
          </div>

          <div className="section-title">Open bookings <Link to="/admin/bookings">Manage all →</Link></div>
          <div className="table-wrap">
            {needsAction.length === 0 ? <EmptyState icon="🎉" title="All caught up" text="No pending or in-progress bookings." /> : (
              <table className="table">
                <thead><tr><th>Booking</th><th>Customer</th><th>Service</th><th>When</th><th>Technician</th><th>Status</th></tr></thead>
                <tbody>
                  {needsAction.map((b) => (
                    <tr key={b.id}>
                      <td><strong>{bookingRef(b.id)}</strong></td>
                      <td>{b.customer_name}<span className="cell-sub">{b.make} {b.model}</span></td>
                      <td>{b.service_type}</td>
                      <td>{dateOnly(b.booking_date)}<span className="cell-sub">{b.time_slot}</span></td>
                      <td>{b.technician_name || <span className="muted">Unassigned</span>}</td>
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
