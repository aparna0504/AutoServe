import React, { useEffect, useState } from "react";
import { api, bookingRef, dateOnly, money } from "../../api";
import { useToast } from "../../context/Toast";
import { PageHeader, StatusBadge, ErrorAlert, Loading, EmptyState, Modal } from "../../components/ui";

const FILTERS = ["All", "Pending", "In Progress", "Completed", "Cancelled"];
const STATUS_OPTIONS = ["Pending", "In Progress", "Completed"];

export default function ManageBookings() {
  const toast = useToast();
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("Pending");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [completing, setCompleting] = useState(null);
  const [amount, setAmount] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.getBookings().then(setBookings).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);

  const patch = (id, changes) => setBookings((list) => list.map((b) => (b.id === id ? { ...b, ...changes } : b)));

  const changeStatus = async (b, next) => {
    if (next === b.status) return;
    if (next === "Completed") { setAmount(b.total_amount || ""); setCompleting(b); return; }
    try {
      await api.updateStatus(b.id, next);
      patch(b.id, { status: next });
      toast(`${bookingRef(b.id)} is now ${next}`);
    } catch (e) { toast(e.message, "err"); }
  };

  const complete = async (e) => {
    e.preventDefault();
    const total = Number(amount);
    if (!total || total <= 0) return;
    setSaving(true);
    try {
      await api.updateStatus(completing.id, "Completed", total);
      patch(completing.id, { status: "Completed", total_amount: total });
      toast(`${bookingRef(completing.id)} completed`);
      setCompleting(null);
    } catch (err) { toast(err.message, "err"); }
    finally { setSaving(false); }
  };

  const count = (f) => (f === "All" ? bookings.length : bookings.filter((b) => b.status === f).length);
  const q = search.trim().toLowerCase();
  const shown = bookings
    .filter((b) => filter === "All" || b.status === filter)
    .filter((b) => !q || [bookingRef(b.id), b.customer_name, b.reg_no, b.service_type, b.technician_name].some((x) => String(x || "").toLowerCase().includes(q)));

  return (
    <>
      <PageHeader title="Bookings" subtitle="Start work, then complete the booking with the final amount." />
      <ErrorAlert>{error}</ErrorAlert>

      <div className="toolbar">
        <input className="input search" placeholder="🔍 Search customer, vehicle, service…" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <div className="tabs">
        {FILTERS.map((f) => (
          <button key={f} className={`tab ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>{f}<span className="n">{count(f)}</span></button>
        ))}
      </div>

      {loading ? <Loading /> : (
        <div className="table-wrap">
          {shown.length === 0 ? <EmptyState icon="📋" title="No bookings found" text="Try a different filter or search." /> : (
            <table className="table">
              <thead><tr><th>Booking</th><th>Customer</th><th>Vehicle</th><th>Service</th><th>When</th><th>Technician</th><th>Status</th><th>Amount</th><th>Change status</th></tr></thead>
              <tbody>
                {shown.map((b) => (
                  <tr key={b.id}>
                    <td><strong>{bookingRef(b.id)}</strong></td>
                    <td>{b.customer_name}</td>
                    <td>{b.make} {b.model}<span className="cell-sub">{b.reg_no}</span></td>
                    <td>{b.service_type}</td>
                    <td>{dateOnly(b.booking_date)}<span className="cell-sub">{b.time_slot}</span></td>
                    <td>{b.technician_name || <span className="muted">—</span>}</td>
                    <td><StatusBadge status={b.status} /></td>
                    <td>{b.status === "Completed" ? <strong>{money(b.total_amount)}</strong> : <span className="muted">—</span>}</td>
                    <td>
                      {b.status === "Completed" || b.status === "Cancelled" ? (
                        <span className="muted small">Closed</span>
                      ) : (
                        <select className="input status-select" value={b.status} aria-label={`Change status of ${bookingRef(b.id)}`}
                          onChange={(e) => changeStatus(b, e.target.value)}>
                          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {completing && (
        <Modal title="Complete booking" onClose={() => setCompleting(null)}>
          <form onSubmit={complete}>
            <h3>Complete {bookingRef(completing.id)}</h3>
            <p>{completing.service_type} · {completing.customer_name}. Enter the final amount to bill — the customer can then download the invoice.</p>
            <div className="field">
              <label>Total amount (₹) <span className="req">*</span></label>
              <input type="number" min="1" step="0.01" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 2500" required autoFocus />
            </div>
            <div className="row">
              <button type="button" className="btn btn-ghost" onClick={() => setCompleting(null)}>Cancel</button>
              <button className="btn btn-primary" disabled={saving}>{saving ? "Saving…" : "Mark completed"}</button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
