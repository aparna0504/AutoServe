import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import { ErrorAlert, PasswordInput } from "../components/ui";
import ThemeToggle from "../components/ThemeToggle";

export default function ForgotPassword() {
  const [form, setForm] = useState({ email: "", phone: "", new_password: "", confirm: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const set = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value });
    setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (form.new_password !== form.confirm) return setError("Passwords do not match.");
    setLoading(true);
    try {
      await api.resetPassword({ email: form.email, phone: form.phone, new_password: form.new_password });
      setSuccess(true);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="auth">
      <ThemeToggle floating />
      <div className="auth-card">
        <div className="logo">🔑</div>
        <h1>Reset your password</h1>
        <p className="sub">Confirm your email and registered mobile number, then choose a new password.</p>

        {success ? (
          <div className="alert alert-ok">✅ Password updated! Taking you to sign in…</div>
        ) : (
          <form onSubmit={submit}>
            <div className="field">
              <label>Email</label>
              <input name="email" type="email" value={form.email} onChange={set} placeholder="you@example.com" required autoFocus />
            </div>
            <div className="field">
              <label>Registered mobile number</label>
              <input name="phone" value={form.phone} onChange={set} placeholder="9876543210" required inputMode="numeric" pattern="[0-9]{10}" title="10-digit mobile number" />
            </div>
            <PasswordInput label="New password" name="new_password" value={form.new_password} onChange={set} placeholder="At least 6 characters" required minLength={6} autoComplete="new-password" />
            <PasswordInput label="Confirm new password" name="confirm" value={form.confirm} onChange={set} placeholder="Re-enter password" required autoComplete="new-password" />
            <ErrorAlert>{error}</ErrorAlert>
            <button className="btn btn-primary btn-block" disabled={loading}>{loading ? "Resetting…" : "Reset password"}</button>
          </form>
        )}
        <p className="switch"><Link to="/login">← Back to sign in</Link></p>
      </div>
    </div>
  );
}
