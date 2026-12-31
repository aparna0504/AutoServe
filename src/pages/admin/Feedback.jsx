import React, { useEffect, useMemo, useState } from "react";
import { api, bookingRef, dateOnly } from "../../api";
import { PageHeader, ErrorAlert, Loading, EmptyState, Stars } from "../../components/ui";

export default function Feedback() {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getAllFeedback().then(setFeedback).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);

  // Computed from the list, so no extra API endpoint is needed.
  const { avg, dist, max } = useMemo(() => {
    const dist = [5, 4, 3, 2, 1].map((s) => ({ star: s, n: feedback.filter((f) => f.rating === s).length }));
    const avg = feedback.length ? (feedback.reduce((a, f) => a + f.rating, 0) / feedback.length).toFixed(1) : "–";
    return { avg, dist, max: Math.max(1, ...dist.map((d) => d.n)) };
  }, [feedback]);

  return (
    <>
      <PageHeader title="Customer Feedback" subtitle="Ratings and comments from completed services." />
      <ErrorAlert>{error}</ErrorAlert>
      {loading ? <Loading /> : feedback.length === 0 ? (
        <div className="card"><EmptyState icon="⭐" title="No feedback yet" text="Ratings appear here once customers review completed services." /></div>
      ) : (
        <>
          <div className="book-layout" style={{ gridTemplateColumns: "240px 1fr" }}>
            <div className="card" style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2.6rem", fontWeight: 700, color: "var(--ink)" }}>{avg}</div>
              <Stars value={Math.round(avg) || 0} />
              <div className="muted small">{feedback.length} review{feedback.length === 1 ? "" : "s"}</div>
            </div>
            <div className="card dist">
              {dist.map((d) => (
                <div className="dist-row" key={d.star}>
                  <span>{d.star}★</span>
                  <div className="dist-track"><div className="dist-fill" style={{ width: `${(d.n / max) * 100}%` }} /></div>
                  <span className="muted">{d.n}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="section-title">All reviews</div>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Customer</th><th>Booking</th><th>Rating</th><th>Comment</th><th>Date</th></tr></thead>
              <tbody>
                {feedback.map((f) => (
                  <tr key={f.id}>
                    <td><strong>{f.customer_name}</strong><span className="cell-sub">{f.customer_email}</span></td>
                    <td>{bookingRef(f.booking_id)}<span className="cell-sub">{f.service_type}</span></td>
                    <td><Stars value={f.rating} /></td>
                    <td>{f.comment || <span className="muted">No comment</span>}</td>
                    <td>{dateOnly(f.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}
