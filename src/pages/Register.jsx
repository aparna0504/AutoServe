import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api";
import { ErrorAlert, PasswordInput } from "../components/ui";
import ThemeToggle from "../components/ThemeToggle";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    setLoading(true);
    try {
      await api.register({ name: form.name, email: form.email, phone: form.phone, password: form.password });
      setSuccess(true);
      setTimeout(() => navigate("/login"), 1800);
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth">
      <ThemeToggle floating />
      <div className="auth-card">
        <div className="logo">🔧</div>
        <h1>Create your account</h1>
        <p className="sub">It takes less than a minute</p>

        {success ? (
          <div className="alert alert-ok">✅ Registered! Taking you to sign in…</div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label>Full name</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required autoFocus />
            </div>
            <div className="field">
              <label>Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
            </div>
            <div className="field">
              <label>Mobile number</label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="9876543210" required pattern="[6-9][0-9]{9}" inputMode="numeric" title="10-digit mobile number starting with 6-9" />
              <span className="hint">10 digits, no spaces</span>
            </div>
            <PasswordInput name="password" value={form.password} onChange={handleChange} placeholder="At least 6 characters" required minLength={6} autoComplete="new-password" />
            <PasswordInput label="Confirm password" name="confirm" value={form.confirm} onChange={handleChange} placeholder="Re-enter password" required autoComplete="new-password" />
            <ErrorAlert>{error}</ErrorAlert>
            <button className="btn btn-primary btn-block" disabled={loading}>{loading ? "Creating account…" : "Create account"}</button>
          </form>
        )}
        <p className="switch">Already registered? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
