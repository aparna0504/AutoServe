import React, { useEffect, useState } from "react";
import { api } from "../../api";
import { useToast } from "../../context/Toast";
import { PageHeader, ErrorAlert, Loading, EmptyState, ConfirmDialog, PasswordInput } from "../../components/ui";

const SPECIALIZATIONS = ["General Mechanic", "Engine Specialist", "AC Technician", "Brake Specialist", "Electrical Technician", "Tyre Specialist", "Body & Paint", "Transmission Specialist"];
const EMPTY = { name: "", email: "", phone: "", password: "", specialization: "" };

export default function ManageTechnicians() {
  const toast = useToast();
  const [technicians, setTechnicians] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [showForm, setShowForm] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    try { setTechnicians(await api.getTechnicians()); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const set = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value });
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!/^[6-9]\d{9}$/.test(form.phone)) return setError("Enter a valid 10-digit mobile number starting with 6-9.");
    setSaving(true);
    try {
      await api.createTechnician(form);
      toast("Technician added");
      setForm(EMPTY);
      setShowForm(false);
      await load();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };

  const remove = async (t) => {
    try { await api.deleteTechnician(t.id); toast("Technician removed"); await load(); }
    catch (e) { toast(e.message, "err"); }
  };

  return (
    <>
      <PageHeader title="Technicians" subtitle={`${technicians.length} technician${technicians.length === 1 ? "" : "s"} available for booking`}>
        {!showForm && <button className="btn btn-primary" onClick={() => setShowForm(true)}>+ Add technician</button>}
      </PageHeader>
      <ErrorAlert>{error}</ErrorAlert>

      {showForm && (
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 16 }}>New technician</h3>
          <form onSubmit={submit}>
            <div className="form-grid">
              <div className="field"><label>Full name <span className="req">*</span></label>
                <input name="name" value={form.name} onChange={set} placeholder="Technician name" required autoFocus /></div>
              <div className="field"><label>Email <span className="req">*</span></label>
                <input name="email" type="email" value={form.email} onChange={set} placeholder="technician@example.com" required /></div>
              <div className="field"><label>Mobile number <span className="req">*</span></label>
                <input name="phone" value={form.phone} onChange={set} placeholder="9876543210" inputMode="numeric" required /></div>
              <PasswordInput name="password" value={form.password} onChange={set} placeholder="At least 6 characters" minLength={6} required autoComplete="new-password" />
              <div className="field full"><label>Specialization <span className="req">*</span></label>
                <select name="specialization" value={form.specialization} onChange={set} required>
                  <option value="">Select specialization…</option>
                  {SPECIALIZATIONS.map((s) => <option key={s}>{s}</option>)}
                </select></div>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-ghost" onClick={() => { setShowForm(false); setForm(EMPTY); setError(""); }}>Cancel</button>
              <button className="btn btn-primary" disabled={saving}>{saving ? "Saving…" : "Add technician"}</button>
            </div>
          </form>
        </div>
      )}

      {loading ? <Loading /> : (
        <div className="table-wrap">
          {technicians.length === 0 ? (
            <EmptyState icon="🔧" title="No technicians yet" text="Customers need at least one technician to book a service."
              action={!showForm && <button className="btn btn-primary" onClick={() => setShowForm(true)}>+ Add technician</button>} />
          ) : (
            <table className="table">
              <thead><tr><th>Technician</th><th>Contact</th><th>Specialization</th><th></th></tr></thead>
              <tbody>
                {technicians.map((t) => (
                  <tr key={t.id}>
                    <td><strong>{t.name}</strong></td>
                    <td>{t.phone}<span className="cell-sub">{t.email}</span></td>
                    <td><span className="badge badge-tag">{t.specialization}</span></td>
                    <td style={{ textAlign: "right" }}><button className="btn btn-sm btn-danger" onClick={() => setToDelete(t)}>Remove</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {toDelete && (
        <ConfirmDialog title="Remove this technician?" message={`${toDelete.name} will no longer be available for new bookings.`}
          onConfirm={() => remove(toDelete)} onClose={() => setToDelete(null)} />
      )}
    </>
  );
}
