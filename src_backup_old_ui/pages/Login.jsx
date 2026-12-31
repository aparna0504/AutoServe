import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api";
import "./Auth.css";
import { useAuth } from "../context/Authcontext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await api.login(form);
      localStorage.setItem("vsms_token", data.token);
      login(data.user);
      navigate(data.user.role === "admin" ? "/admin" : "/customer");
    } catch (err) {
      setError(err.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">🔧</div>
        <h2 className="auth-title">AutoServe</h2>
        <p className="auth-subtitle">Vehicle Service Management System</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>Email</label>
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />
          <label>Password</label>
          <input
            name="password"
            type="password"
            placeholder="Enter password"
            value={form.password}
            onChange={handleChange}
            required
          />
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? "Logging in…" : "Login"}
          </button>
        </form>

        <p className="auth-switch">
          New customer? <Link to="/register">Register here</Link>
        </p>

        {/* <div className="demo-hint">
          <strong>Default admin account:</strong><br />
          Email: admin@vsms.com  /// admin    <br />
          Password: 123456
          email:amy@gmail.com  /// customer
          password: 123456
          email:thara@gmail.com  /// customer
          password: 123456
        </div> */}
      </div>
    </div>
  );
}
