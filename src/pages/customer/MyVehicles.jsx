import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { api, bookingRef, dateOnly, money, imageUrl } from "../../api";
import { resizeImage } from "../../utils/image";
import { useToast } from "../../context/Toast";
import { PageHeader, ErrorAlert, Loading, EmptyState, ConfirmDialog } from "../../components/ui";

const EMPTY = { reg_no: "", make: "", model: "", year: "", fuel_type: "Petrol", color: "" };
const FUEL_ICON = { Petrol: "⛽", Diesel: "🛢️", Electric: "🔋", CNG: "💨" };

export default function MyVehicles() {
  const toast = useToast();
  const formRef = useRef(null);
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [openTimeline, setOpenTimeline] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [photo, setPhoto] = useState(null);        // new photo chosen (data URL)
  const [photoUrl, setPhotoUrl] = useState(null);   // photo already saved on the vehicle
  const [removePhoto, setRemovePhoto] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const [v, b] = await Promise.all([api.getVehicles(), api.getBookings()]);
      setVehicles(v);
      setBookings(b);
    }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const openForm = (v) => {
    setError("");
    setEditId(v ? v.id : null);
    setPhoto(null);
    setPhotoUrl(v ? v.image_url : null);
    setRemovePhoto(false);
    setForm(v ? { reg_no: v.reg_no, make: v.make, model: v.model, year: v.year, fuel_type: v.fuel_type, color: v.color } : EMPTY);
    setShowForm(true);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };
  const closeForm = () => { setShowForm(false); setEditId(null); setForm(EMPTY); setPhoto(null); setPhotoUrl(null); setRemovePhoto(false); };

  const choosePhoto = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      setPhoto(await resizeImage(file));
      setRemovePhoto(false);
      setError("");
    } catch (err) { setError(err.message); }
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = { ...form, ...(photo ? { image: photo } : {}), ...(removePhoto ? { remove_image: true } : {}) };
      if (editId) await api.updateVehicle(editId, payload); else await api.addVehicle(payload);
      toast(editId ? "Vehicle updated" : "Vehicle added");
      await load();
      closeForm();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };

  const remove = async (v) => {
    try {
      await api.deleteVehicle(v.id);
      setVehicles((list) => list.filter((x) => x.id !== v.id));
      toast("Vehicle removed");
    } catch (err) { toast(err.message, "err"); }
  };

  return (
    <>
      <PageHeader title="My Vehicles" subtitle="Add the vehicles you want to get serviced.">
        {!showForm && <button className="btn btn-primary" onClick={() => openForm()}>+ Add vehicle</button>}
      </PageHeader>
      <ErrorAlert>{error}</ErrorAlert>

      {showForm && (
        <div className="card" ref={formRef} style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 16 }}>{editId ? "Edit vehicle" : "Add a new vehicle"}</h3>
          <form onSubmit={submit}>
            <div className="photo-field">
              <div className="photo-preview">
                {photo || (photoUrl && !removePhoto)
                  ? <img src={photo || imageUrl(photoUrl)} alt="Vehicle preview" />
                  : <span aria-hidden>🚗</span>}
              </div>
              <div>
                <label className="btn btn-ghost btn-sm" style={{ cursor: "pointer" }}>
                  📷 {photo || (photoUrl && !removePhoto) ? "Change photo" : "Upload photo"}
                  <input type="file" accept="image/jpeg,image/png,image/webp" onChange={choosePhoto} hidden />
                </label>
                {(photo || (photoUrl && !removePhoto)) && (
                  <button type="button" className="btn btn-sm btn-danger" style={{ marginLeft: 8 }}
                    onClick={() => { setPhoto(null); setRemovePhoto(true); }}>Remove</button>
                )}
                <div className="muted small" style={{ marginTop: 6 }}>Optional. A clear photo of your vehicle (JPG, PNG or WEBP).</div>
              </div>
            </div>

            <div className="form-grid">
              <div className="field">
                <label>Registration number <span className="req">*</span></label>
                <input name="reg_no" value={form.reg_no} onChange={set} placeholder="KL 01 AB 1234" required disabled={!!editId} autoFocus={!editId} />
                {editId && <span className="hint">Registration number can't be changed.</span>}
              </div>
              <div className="field">
                <label>Fuel type</label>
                <select name="fuel_type" value={form.fuel_type} onChange={set}>
                  {Object.keys(FUEL_ICON).map((f) => <option key={f}>{f}</option>)}
                </select>
              </div>
              <div className="field">
                <label>Brand <span className="req">*</span></label>
                <input name="make" value={form.make} onChange={set} placeholder="Honda" required />
              </div>
              <div className="field">
                <label>Model <span className="req">*</span></label>
                <input name="model" value={form.model} onChange={set} placeholder="City" required />
              </div>
              <div className="field">
                <label>Year <span className="req">*</span></label>
                <input name="year" type="number" value={form.year} onChange={set} placeholder="2022" min="1990" max={new Date().getFullYear() + 1} required />
              </div>
              <div className="field">
                <label>Colour <span className="req">*</span></label>
                <input name="color" value={form.color} onChange={set} placeholder="White" required />
              </div>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-ghost" onClick={closeForm}>Cancel</button>
              <button className="btn btn-primary" disabled={saving}>{saving ? "Saving…" : editId ? "Save changes" : "Add vehicle"}</button>
            </div>
          </form>
        </div>
      )}

      {loading ? <Loading rows={3} /> : vehicles.length === 0 && !showForm ? (
        <div className="card"><EmptyState icon="🚗" title="No vehicles yet" text="Add your first vehicle to start booking services."
          action={<button className="btn btn-primary" onClick={() => openForm()}>+ Add vehicle</button>} /></div>
      ) : (
        <div className="grid-cards">
          {vehicles.map((v) => {
            const history = bookings.filter((b) => b.vehicle_id === v.id);
            const isOpen = openTimeline === v.id;
            return (
            <div className="vcard" key={v.id}>
              <div className="vphoto">
                {v.image_url ? <img src={imageUrl(v.image_url)} alt={`${v.make} ${v.model}`} loading="lazy" /> : <span aria-hidden>🚗</span>}
              </div>
              <div>
                <h3>{v.make} {v.model}</h3>
                <div style={{ marginTop: 8 }}><span className="plate">{v.reg_no}</span></div>
              </div>
              <div className="vmeta">
                <span className="chip">📅 {v.year}</span>
                <span className="chip">{FUEL_ICON[v.fuel_type]} {v.fuel_type}</span>
                <span className="chip">🎨 {v.color}</span>
              </div>

              <div className="row">
                <Link to="/customer/book" state={{ vehicleId: v.id }} className="btn btn-sm btn-primary">Book service</Link>
                <button className="btn btn-sm btn-ghost" onClick={() => openForm(v)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => setToDelete(v)}>Remove</button>
              </div>

              <div>
                <button className="link-btn" onClick={() => setOpenTimeline(isOpen ? null : v.id)}>
                  {isOpen ? "▾ Hide" : "▸ Show"} service history ({history.length})
                </button>
                {isOpen && (history.length === 0 ? (
                  <p className="muted small" style={{ marginTop: 8 }}>No services booked for this vehicle yet.</p>
                ) : (
                  <ul className="timeline" style={{ marginTop: 12 }}>
                    {history.map((b) => (
                      <li key={b.id} className={`s-${b.status.replace(/\s/g, "")}`}>
                        <div className="t-title">{b.service_type}</div>
                        <div className="t-sub">
                          {dateOnly(b.booking_date)} · {b.time_slot} · {b.status}
                          {b.status === "Completed" && ` · ${money(b.total_amount)}`}
                        </div>
                        <div className="t-sub">{bookingRef(b.id)}{b.technician_name && ` · 🔧 ${b.technician_name}`}</div>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
            );
          })}
        </div>
      )}

      {toDelete && (
        <ConfirmDialog title="Remove this vehicle?" message={`${toDelete.make} ${toDelete.model} (${toDelete.reg_no}) and its bookings will be deleted.`}
          onConfirm={() => remove(toDelete)} onClose={() => setToDelete(null)} />
      )}
    </>
  );
}
