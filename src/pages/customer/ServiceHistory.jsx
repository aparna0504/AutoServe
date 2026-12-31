import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, bookingRef, dateOnly, money, SLOTS, today } from "../../api";
import { useToast } from "../../context/Toast";
import FeedbackForm from "../../components/FeedbackForm";
import { PageHeader, StatusBadge, ErrorAlert, Loading, EmptyState, Stars, Modal, ConfirmDialog } from "../../components/ui";

const FILTERS = ["All", "Pending", "In Progress", "Completed", "Cancelled"];

export default function ServiceHistory() {
  const toast = useToast();
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [rating, setRating] = useState(null);
  const [downloading, setDownloading] = useState(null);
  const [cancelling, setCancelling] = useState(null);
  const [rescheduling, setRescheduling] = useState(null);
  const [newDate, setNewDate] = useState("");
  const [newSlot, setNewSlot] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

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

  const patch = (id, changes) => setBookings((list) => list.map((b) => (b.id === id ? { ...b, ...changes } : b)));

  const cancel = async (b) => {
    try {
      await api.cancelBooking(b.id);
      patch(b.id, { status: "Cancelled" });
      toast(`${bookingRef(b.id)} cancelled`);
    } catch (e) { toast(e.message, "err"); }
  };

  const openReschedule = (b) => {
    setRescheduling(b);
    setNewDate(dateOnly(b.booking_date));
    setNewSlot(b.time_slot);
    setFormError("");
  };

  const reschedule = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError("");
    try {
      await api.rescheduleBooking(rescheduling.id, { booking_date: newDate, time_slot: newSlot });
      patch(rescheduling.id, { booking_date: newDate, time_slot: newSlot });
      toast(`${bookingRef(rescheduling.id)} rescheduled`);
      setRescheduling(null);
    } catch (err) { setFormError(err.message); }
    finally { setSaving(false); }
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
                      {b.status === "Pending" ? (
                        <div className="row" style={{ gap: 8 }}>
                          <button className="btn btn-sm btn-ghost" onClick={() => openReschedule(b)}>📅 Reschedule</button>
                          <button className="btn btn-sm btn-danger" onClick={() => setCancelling(b)}>Cancel</button>
                        </div>
                      ) : b.status === "In Progress" ? <span className="muted small">Work in progress</span>
                      : b.status === "Cancelled" ? <span className="muted small">Cancelled</span> : (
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

      {cancelling && (
        <ConfirmDialog title="Cancel this booking?" confirmText="Yes, cancel booking"
          message={`${bookingRef(cancelling.id)} · ${cancelling.service_type} on ${dateOnly(cancelling.booking_date)} at ${cancelling.time_slot} will be cancelled.`}
          onConfirm={() => cancel(cancelling)} onClose={() => setCancelling(null)} />
      )}

      {rescheduling && (
        <Modal title="Reschedule booking" onClose={() => setRescheduling(null)}>
          <form onSubmit={reschedule}>
            <h3>Reschedule {bookingRef(rescheduling.id)}</h3>
            <p>{rescheduling.service_type} · {rescheduling.make} {rescheduling.model}. Choose a new date and time.</p>
            <div className="field" style={{ marginBottom: 14 }}>
              <label>New date</label>
              <input type="date" value={newDate} min={today()} onChange={(e) => setNewDate(e.target.value)} required />
            </div>
            <div className="field">
              <label>New time</label>
              <div className="slot-grid">
                {SLOTS.map((s) => (
                  <button type="button" key={s} className={`opt ${newSlot === s ? "sel" : ""}`} onClick={() => setNewSlot(s)}>{s}</button>
                ))}
              </div>
            </div>
            <div style={{ marginTop: 12 }}><ErrorAlert>{formError}</ErrorAlert></div>
            <div className="row">
              <button type="button" className="btn btn-ghost" onClick={() => setRescheduling(null)}>Keep current time</button>
              <button className="btn btn-primary" disabled={saving || !newDate || !newSlot}>{saving ? "Saving…" : "Save new time"}</button>
            </div>
          </form>
        </Modal>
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
