import React, { useEffect, useState } from "react";
import { api, dateOnly } from "../../api";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/Toast";
import { PageHeader, ErrorAlert, Loading, PasswordInput } from "../../components/ui";

export default function Profile() {
  const { updateUser } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ name: "", phone: "" });
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getProfile()
      .then((p) => { setInfo(p); setForm({ name: p.name, phone: p.phone }); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const set = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value });
    setError("");
  };

  const dirty = info && (form.name.trim() !== info.name || form.phone !== info.phone);

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const data = await api.updateProfile(form);
      setInfo({ ...info, ...data.user });
      updateUser({ name: data.user.name });
      setForm({ name: data.user.name, phone: data.user.phone });
      toast("Profile updated");
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };

  // ── Change password ──
  const [pw, setPw] = useState({ current_password: "", new_password: "", confirm: "" });
  const [pwSaving, setPwSaving] = useState(false);
  const [pwError, setPwError] = useState("");

  const setPwField = (e) => { setPw({ ...pw, [e.target.name]: e.target.value }); setPwError(""); };

  const changePassword = async (e) => {
    e.preventDefault();
    if (pw.new_password !== pw.confirm) return setPwError("New passwords do not match.");
    if (pw.new_password === pw.current_password) return setPwError("New password must be different from the current one.");
    setPwSaving(true);
    try {
      await api.changePassword({ current_password: pw.current_password, new_password: pw.new_password });
      setPw({ current_password: "", new_password: "", confirm: "" });
      toast("Password changed");
    } catch (err) { setPwError(err.message); }
    finally { setPwSaving(false); }
  };

  return (
    <>
      <PageHeader title="My Profile" subtitle="Keep your contact details up to date." />
      {loading ? <Loading rows={3} /> : (
        <div className="card" style={{ maxWidth: 560 }}>
          <ErrorAlert>{error}</ErrorAlert>
          <form onSubmit={submit}>
            <div className="form-grid" style={{ gridTemplateColumns: "1fr" }}>
              <div className="field">
                <label>Full name <span className="req">*</span></label>
                <input name="name" value={form.name} onChange={set} required autoFocus />
              </div>
              <div className="field">
                <label>Mobile number <span className="req">*</span></label>
                <input name="phone" value={form.phone} onChange={set} required pattern="[6-9][0-9]{9}" inputMode="numeric" title="10-digit mobile number starting with 6-9" />
                <span className="hint">10 digits, no spaces</span>
              </div>
              <div className="field">
                <label>Email</label>
                <input value={info?.email || ""} disabled />
                <span className="hint">Email is your login and can't be changed here.</span>
              </div>
            </div>
            <div className="form-actions">
              <span className="muted small spacer">{info && `Member since ${dateOnly(info.created_at)}`}</span>
              <button className="btn btn-primary" disabled={saving || !dirty}>{saving ? "Saving…" : "Save changes"}</button>
            </div>
          </form>
        </div>
      )}

      <div className="card" style={{ maxWidth: 560, marginTop: 24 }}>
        <h3 style={{ marginBottom: 4 }}>Change password</h3>
        <p className="muted small" style={{ marginBottom: 16 }}>Use at least 6 characters.</p>
        <ErrorAlert>{pwError}</ErrorAlert>
        <form onSubmit={changePassword} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <PasswordInput label="Current password" name="current_password" value={pw.current_password} onChange={setPwField} required autoComplete="current-password" />
          <PasswordInput label="New password" name="new_password" value={pw.new_password} onChange={setPwField} required minLength={6} autoComplete="new-password" />
          <PasswordInput label="Confirm new password" name="confirm" value={pw.confirm} onChange={setPwField} required autoComplete="new-password" />
          <div className="form-actions" style={{ marginTop: 6 }}>
            <button className="btn btn-primary" disabled={pwSaving}>{pwSaving ? "Updating…" : "Update password"}</button>
          </div>
        </form>
      </div>
    </>
  );
}
