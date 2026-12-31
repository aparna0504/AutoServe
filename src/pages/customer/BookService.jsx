import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { api, bookingRef, SLOTS, today, imageUrl } from "../../api";
import { PageHeader, ErrorAlert, Loading } from "../../components/ui";

const SERVICES = [
  ["General Service", "🛠️"], ["Engine Service", "⚙️"], ["Oil & Filter Change", "🛢️"], ["Tyre Rotation", "🛞"],
  ["Brake Inspection", "🛑"], ["AC Service", "❄️"], ["Battery Check", "🔋"], ["Full Checkup", "✅"],
  ["Electrical Service", "⚡"], ["Body & Paint", "🎨"],
];

export default function BookService() {
  const location = useLocation();
  const empty = { vehicle_id: location.state?.vehicleId || "", service_type: "", booking_date: "", time_slot: "", technician_id: "", notes: "" };

  const [vehicles, setVehicles] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [form, setForm] = useState(empty);
  const [done, setDone] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.getVehicles(), api.getTechnicians()])
      .then(([v, t]) => {
        setVehicles(v);
        setTechnicians(t);
        // Only one vehicle? Select it for the user.
        setForm((f) => (f.vehicle_id || v.length !== 1 ? f : { ...f, vehicle_id: v[0].id }));
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const set = (name, value) => { setForm((f) => ({ ...f, [name]: value })); setError(""); };

  const vehicle = vehicles.find((v) => v.id === Number(form.vehicle_id));
  const tech = technicians.find((t) => t.id === Number(form.technician_id));
  const complete = form.vehicle_id && form.service_type && form.booking_date && form.time_slot && form.technician_id;

  const submit = async (e) => {
    e.preventDefault();
    if (!complete) return setError("Please complete all the steps.");
    setSaving(true);
    try {
      const data = await api.createBooking(form);
      setDone({ ref: bookingRef(data.id), form, vehicle, tech });
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };

  if (done) {
    return (
      <div className="card success">
        <div className="ico">🎉</div>
        <h2>Booking confirmed!</h2>
        <p className="muted">We'll see you soon. You can track this booking in your history.</p>
        <dl>
          <dt>Booking ID</dt><dd><strong>{done.ref}</strong></dd>
          <dt>Service</dt><dd>{done.form.service_type}</dd>
          {done.vehicle && (<><dt>Vehicle</dt><dd>{done.vehicle.make} {done.vehicle.model} ({done.vehicle.reg_no})</dd></>)}
          {done.tech && (<><dt>Technician</dt><dd>{done.tech.name}</dd></>)}
          <dt>When</dt><dd>{done.form.booking_date} at {done.form.time_slot}</dd>
        </dl>
        <div className="row" style={{ justifyContent: "center" }}>
          <Link className="btn btn-primary" to="/customer/history">View my bookings</Link>
          <button className="btn btn-ghost" onClick={() => { setDone(null); setForm({ ...empty, vehicle_id: "" }); }}>Book another</button>
        </div>
      </div>
    );
  }

  const noVehicles = !loading && vehicles.length === 0;

  return (
    <>
      <PageHeader title="Book a Service" subtitle="Four quick steps — your summary updates as you go." />
      <ErrorAlert>{error}</ErrorAlert>

      {loading ? <Loading rows={4} /> : noVehicles ? (
        <div className="alert alert-info">🚗 <span>You need a vehicle before booking. <Link to="/customer/vehicles">Add a vehicle</Link> first.</span></div>
      ) : (
        <form className="book-layout" onSubmit={submit}>
          <div className="card">
            <div className="step-title"><span className="num">1</span> Choose your vehicle</div>
            <div className="field">
              <select value={form.vehicle_id} onChange={(e) => set("vehicle_id", e.target.value)} aria-label="Vehicle">
                <option value="">Select a vehicle…</option>
                {vehicles.map((v) => <option key={v.id} value={v.id}>{v.make} {v.model} – {v.reg_no}</option>)}
              </select>
            </div>

            <div className="step-title"><span className="num">2</span> What does it need?</div>
            <div className="service-grid">
              {SERVICES.map(([name, icon]) => (
                <button type="button" key={name} className={`opt ${form.service_type === name ? "sel" : ""}`} onClick={() => set("service_type", name)}>
                  <span className="e">{icon}</span>{name}
                </button>
              ))}
            </div>

            <div className="step-title"><span className="num">3</span> Pick a date &amp; time</div>
            <div className="field" style={{ maxWidth: 240, marginBottom: 12 }}>
              <input type="date" value={form.booking_date} min={today()} onChange={(e) => set("booking_date", e.target.value)} aria-label="Date" />
            </div>
            <div className="slot-grid">
              {SLOTS.map((s) => (
                <button type="button" key={s} className={`opt ${form.time_slot === s ? "sel" : ""}`} onClick={() => set("time_slot", s)}>{s}</button>
              ))}
            </div>

            <div className="step-title"><span className="num">4</span> Choose a technician</div>
            <div className="field">
              <select value={form.technician_id} onChange={(e) => set("technician_id", e.target.value)} aria-label="Technician">
                <option value="">Select a technician…</option>
                {technicians.map((t) => <option key={t.id} value={t.id}>{t.name} — {t.specialization}</option>)}
              </select>
              <span className="hint">Pick the specialist that matches your service. A technician can only take one booking per time slot.</span>
            </div>

            <div className="field" style={{ marginTop: 22 }}>
              <label>Notes <span className="muted">(optional)</span></label>
              <textarea rows={3} value={form.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Describe any issue — e.g. strange noise when braking" />
            </div>
          </div>

          <aside className="card summary">
            <h3>Your booking</h3>
            {vehicle?.image_url && <img className="summary-photo" src={imageUrl(vehicle.image_url)} alt={`${vehicle.make} ${vehicle.model}`} />}
            <dl>
              <dt>Vehicle</dt><dd className={vehicle ? "" : "todo"}>{vehicle ? `${vehicle.make} ${vehicle.model}` : "Not selected"}</dd>
              <dt>Service</dt><dd className={form.service_type ? "" : "todo"}>{form.service_type || "Not selected"}</dd>
              <dt>Date</dt><dd className={form.booking_date ? "" : "todo"}>{form.booking_date || "Not selected"}</dd>
              <dt>Time</dt><dd className={form.time_slot ? "" : "todo"}>{form.time_slot || "Not selected"}</dd>
              <dt>Technician</dt><dd className={tech ? "" : "todo"}>{tech ? tech.name : "Not selected"}</dd>
            </dl>
            <button className="btn btn-primary btn-block" style={{ marginTop: 18 }} disabled={saving || technicians.length === 0}>
              {saving ? "Confirming…" : "Confirm booking"}
            </button>
            {!complete && <p className="small muted" style={{ marginTop: 8 }}>Complete all four steps to continue.</p>}
            {technicians.length === 0 && <p className="small muted" style={{ marginTop: 8 }}>No technicians are available yet.</p>}
          </aside>
        </form>
      )}
    </>
  );
}
