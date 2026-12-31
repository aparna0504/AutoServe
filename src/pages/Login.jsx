import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";
import { ErrorAlert, PasswordInput } from "../components/ui";
import ThemeToggle from "../components/ThemeToggle";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setError(""); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await api.login(form);
      login(data.user, data.token);
      navigate(data.user.role === "admin" ? "/admin" : "/customer");
    } catch (err) {
      setError(err.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth">
      <ThemeToggle floating />
      <div className="auth-card">
        <div className="logo">🔧</div>
        <h1>Welcome to AutoServe</h1>
        <p className="sub">Sign in to book and track your vehicle services</p>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Email</label>
            <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required autoFocus autoComplete="email" />
          </div>
          <PasswordInput name="password" placeholder="Enter your password" value={form.password} onChange={handleChange} required autoComplete="current-password" />
          <div style={{ textAlign: "right", marginTop: -6 }}><Link to="/forgot-password" className="small">Forgot password?</Link></div>
          <ErrorAlert>{error}</ErrorAlert>
          <button className="btn btn-primary btn-block" disabled={loading}>{loading ? "Signing in…" : "Sign in"}</button>
        </form>
        <p className="switch">New here? <Link to="/register">Create an account</Link></p>
      </div>
    </div>
  );
}
