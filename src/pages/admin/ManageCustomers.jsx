import React, { useEffect, useState } from "react";
import { api, dateOnly } from "../../api";
import { useToast } from "../../context/Toast";
import { PageHeader, ErrorAlert, Loading, EmptyState, ConfirmDialog } from "../../components/ui";

export default function ManageCustomers() {
  const toast = useToast();
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [toDelete, setToDelete] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getCustomers().then(setCustomers).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);

  const remove = async (c) => {
    try {
      await api.deleteCustomer(c.id);
      setCustomers((list) => list.filter((x) => x.id !== c.id));
      toast("Customer removed");
    } catch (e) { toast(e.message, "err"); }
  };

  const q = search.trim().toLowerCase();
  const shown = customers.filter((c) => !q || [c.name, c.email, c.phone].some((x) => String(x || "").toLowerCase().includes(q)));

  return (
    <>
      <PageHeader title="Customers" subtitle={`${customers.length} registered customer${customers.length === 1 ? "" : "s"}`} />
      <ErrorAlert>{error}</ErrorAlert>
      <div className="toolbar">
        <input className="input search" placeholder="🔍 Search name, email or phone…" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {loading ? <Loading /> : (
        <div className="table-wrap">
          {shown.length === 0 ? <EmptyState icon="👥" title="No customers found" /> : (
            <table className="table">
              <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Joined</th><th></th></tr></thead>
              <tbody>
                {shown.map((c) => (
                  <tr key={c.id}>
                    <td><strong>{c.name}</strong></td>
                    <td>{c.email}</td>
                    <td>{c.phone}</td>
                    <td>{dateOnly(c.created_at)}</td>
                    <td style={{ textAlign: "right" }}><button className="btn btn-sm btn-danger" onClick={() => setToDelete(c)}>Remove</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {toDelete && (
        <ConfirmDialog title="Remove this customer?" message={`${toDelete.name} and all their vehicles and bookings will be permanently deleted.`}
          onConfirm={() => remove(toDelete)} onClose={() => setToDelete(null)} />
      )}
    </>
  );
}
