import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../api";
import { useToast } from "../../context/Toast";
import { PageHeader, ErrorAlert, Loading, EmptyState, ConfirmDialog } from "../../components/ui";

const EMPTY = { reg_no: "", make: "", model: "", year: "", fuel_type: "Petrol", color: "" };
const FUEL_ICON = { Petrol: "⛽", Diesel: "🛢️", Electric: "🔋", CNG: "💨" };

export default function MyVehicles() {
  const toast = useToast();
  const formRef = useRef(null);
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    try { setVehicles(await api.getVehicles()); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const openForm = (v) => {
    setError("");
    setEditId(v ? v.id : null);
    setForm(v ? { reg_no: v.reg_no, make: v.make, model: v.model, year: v.year, fuel_type: v.fuel_type, color: v.color } : EMPTY);
    setShowForm(true);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };
  const closeForm = () => { setShowForm(false); setEditId(null); setForm(EMPTY); };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (editId) await api.updateVehicle(editId, form); else await api.addVehicle(form);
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
          {vehicles.map((v) => (
            <div className="vcard" key={v.id}>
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
            </div>
          ))}
        </div>
      )}

      {toDelete && (
        <ConfirmDialog title="Remove this vehicle?" message={`${toDelete.make} ${toDelete.model} (${toDelete.reg_no}) and its bookings will be deleted.`}
          onConfirm={() => remove(toDelete)} onClose={() => setToDelete(null)} />
      )}
    </>
  );
}
