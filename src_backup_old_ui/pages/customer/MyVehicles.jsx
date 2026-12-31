import React, { useEffect, useState } from "react";
import { api } from "../../api";
import "../Shared.css";

const EMPTY = { reg_no: "", make: "", model: "", year: "", fuel_type: "Petrol", color: "" };

export default function MyVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm]         = useState(EMPTY);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId]     = useState(null);
  const [loading, setLoading]   = useState(true);
  const [saving, setSaving]     = useState(false);
  const [error, setError]       = useState("");

  useEffect(() => { load(); }, []);

  async function load() {
    try {
      setVehicles(await api.getVehicles());
    } catch { setError("Could not load vehicles."); }
    finally  { setLoading(false); }
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (editId) await api.updateVehicle(editId, form);
      else        await api.addVehicle(form);
      await load();
      setForm(EMPTY); setShowForm(false); setEditId(null);
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };

  const handleEdit = (v) => {
    setForm({ reg_no: v.reg_no, make: v.make, model: v.model, year: v.year, fuel_type: v.fuel_type, color: v.color });
    setEditId(v.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this vehicle?")) return;
    try {
      await api.deleteVehicle(id);
      setVehicles(vehicles.filter((v) => v.id !== id));
    } catch (err) { setError(err.message); }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>My Vehicles 🚗</h1>
          <p>Manage your registered vehicles.</p>
        </div>
        <button className="btn-primary" onClick={() => { setShowForm(!showForm); setEditId(null); setForm(EMPTY); }}>
          {showForm ? "✕ Cancel" : "+ Add Vehicle"}
        </button>
      </div>

      {error && <div className="error-banner">⚠️ {error}</div>}

      {showForm && (
        <div className="form-card">
          <h3>{editId ? "Edit Vehicle" : "Add New Vehicle"}</h3>
          <form onSubmit={handleSubmit} className="grid-form">
            <div className="form-group">
              <label>Registration Number</label>
              <input name="reg_no" value={form.reg_no} onChange={handleChange} placeholder="KL 01 AB 1234" required disabled={!!editId} />
            </div>
            <div className="form-group">
              <label>Make (Brand)</label>
              <input name="make" value={form.make} onChange={handleChange} placeholder="Honda" required />
            </div>
            <div className="form-group">
              <label>Model</label>
              <input name="model" value={form.model} onChange={handleChange} placeholder="City" required />
            </div>
            <div className="form-group">
              <label>Year</label>
              <input name="year" type="number" value={form.year} onChange={handleChange} placeholder="2022" min="1990" max="2030" required />
            </div>
            <div className="form-group">
              <label>Fuel Type</label>
              <select name="fuel_type" value={form.fuel_type} onChange={handleChange}>
                <option>Petrol</option><option>Diesel</option>
                <option>Electric</option><option>CNG</option>
              </select>
            </div>
            <div className="form-group">
              <label>Color</label>
              <input name="color" value={form.color} onChange={handleChange} placeholder="White" required />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary" disabled={saving}>
                {saving ? "Saving…" : (editId ? "Update Vehicle" : "Save Vehicle")}
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? <div className="loading-msg">Loading vehicles…</div> : (
        <div className="vehicle-grid">
          {vehicles.map((v) => (
            <div className="vehicle-card" key={v.id}>
              <div className="vehicle-icon">🚗</div>
              <div className="vehicle-details">
                <h3>{v.make} {v.model} ({v.year})</h3>
                <p><strong>Reg No:</strong> {v.reg_no}</p>
                <p><strong>Fuel:</strong> {v.fuel_type} &nbsp;|&nbsp; <strong>Color:</strong> {v.color}</p>
              </div>
              <div className="vehicle-actions">
                <button className="btn-sm btn-edit"   onClick={() => handleEdit(v)}>✏️ Edit</button>
                <button className="btn-sm btn-delete" onClick={() => handleDelete(v.id)}>🗑️ Remove</button>
              </div>
            </div>
          ))}
          {vehicles.length === 0 && <p className="empty-msg">No vehicles yet. Click "+ Add Vehicle" to get started.</p>}
        </div>
      )}
    </div>
  );
}