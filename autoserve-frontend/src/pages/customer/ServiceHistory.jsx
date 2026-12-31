import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, bookingRef, dateOnly, money } from "../../api";
import { useToast } from "../../context/Toast";
import FeedbackForm from "../../components/FeedbackForm";
import { PageHeader, StatusBadge, ErrorAlert, Loading, EmptyState, Stars } from "../../components/ui";

const FILTERS = ["All", "Pending", "In Progress", "Completed"];

export default function ServiceHistory() {
  const toast = useToast();
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [rating, setRating] = useState(null);
  const [downloading, setDownloading] = useState(null);

  useEffect(() => {
    api.getBookings().then(setBookings).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);

  const count = (f) => (f === "All" ? bookings.length : bookings.filter((b) => b.status === f).length);
  const shown = filter === "All" ? bookings : bookings.filter((b) => b.status === filter);

  const invoice = async (id) => {
    setDownloading(id);
    try { await api.downloadInvoice(id); }
    catch (e) { toast(e.message, "err"); }
    finally { setDownloading(null); }
  };

  return (
    <>
      <PageHeader title="Service History" subtitle="Track your bookings, download invoices and rate completed services.">
        <Link className="btn btn-primary" to="/customer/book">+ New booking</Link>
      </PageHeader>
      <ErrorAlert>{error}</ErrorAlert>

      <div className="tabs">
        {FILTERS.map((f) => (
          <button key={f} className={`tab ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>{f}<span className="n">{count(f)}</span></button>
        ))}
      </div>

      {loading ? <Loading /> : (
        <div className="table-wrap">
          {shown.length === 0 ? (
            <EmptyState icon="📄" title={filter === "All" ? "No bookings yet" : `No ${filter.toLowerCase()} bookings`}
              action={filter === "All" && <Link className="btn btn-primary" to="/customer/book">Book a service</Link>} />
          ) : (
            <table className="table">
              <thead><tr><th>Booking</th><th>Vehicle</th><th>Service</th><th>When</th><th>Status</th><th>Amount</th><th>Actions</th></tr></thead>
              <tbody>
                {shown.map((b) => (
                  <tr key={b.id}>
                    <td><strong>{bookingRef(b.id)}</strong></td>
                    <td>{b.make} {b.model}<span className="cell-sub">{b.reg_no}</span></td>
                    <td>{b.service_type}{b.technician_name && <span className="cell-sub">🔧 {b.technician_name}</span>}</td>
                    <td>{dateOnly(b.booking_date)}<span className="cell-sub">{b.time_slot}</span></td>
                    <td><StatusBadge status={b.status} /></td>
                    <td>{b.status === "Completed" ? <strong>{money(b.total_amount)}</strong> : <span className="muted">—</span>}</td>
                    <td>
                      {b.status !== "Completed" ? <span className="muted small">After completion</span> : (
                        <div className="row" style={{ gap: 8 }}>
                          <button className="btn btn-sm btn-ghost" onClick={() => invoice(b.id)} disabled={downloading === b.id}>
                            {downloading === b.id ? "Downloading…" : "📄 Invoice"}
                          </button>
                          {b.my_rating ? <Stars value={b.my_rating} /> : (
                            <button className="btn btn-sm btn-primary" onClick={() => setRating(b)}>⭐ Rate</button>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {rating && (
        <FeedbackForm booking={rating} onClose={() => setRating(null)}
          onSubmitted={(result) => {
            setBookings((list) => list.map((b) => (b.id === rating.id ? { ...b, ...result } : b)));
            setRating(null);
          }} />
      )}
    </>
  );
}
