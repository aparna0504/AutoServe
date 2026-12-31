import React, { useEffect, useState } from "react";
import { api } from "../../api";
import "../Shared.css";

export default function ManageCustomers() {
  const [customers, setCustomers] = useState([]);
  const [search,    setSearch]    = useState("");
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState("");

  useEffect(() => {
    api.getCustomers()
      .then(setCustomers)
      .catch(() => setError("Could not load customers."))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this customer and all their data?")) return;
    try {
      await api.deleteCustomer(id);
      setCustomers(customers.filter((c) => c.id !== id));
    } catch (err) { setError("Failed to remove: " + err.message); }
  };

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Manage Customers 👥</h1>
          <p>{customers.length} registered customer{customers.length !== 1 ? "s" : ""}.</p>
        </div>
        <input className="search-input" placeholder="🔍 Search name, email or phone…"
          value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {error && <div className="error-banner">⚠️ {error}</div>}

      {loading ? <div className="loading-msg">Loading customers…</div> : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th><th>Name</th><th>Email</th>
                <th>Phone</th><th>Joined</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <tr key={c.id}>
                  <td>{i + 1}</td>
                  <td><strong>{c.name}</strong></td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                  <td>{c.created_at?.slice(0,10)}</td>
                  <td>
                    <button className="btn-sm btn-delete" onClick={() => handleDelete(c.id)}>
                      🗑️ Remove
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 &&
                <tr><td colSpan={6} className="empty-msg">No customers found.</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}