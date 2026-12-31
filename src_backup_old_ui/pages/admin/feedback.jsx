import React, { useEffect, useState } from "react";
import { api } from "../../api";
import "../Shared.css";

export default function Feedback() {
  const [feedback, setFeedback] = useState([]);
  const [report, setReport]     = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");

  useEffect(() => {
    Promise.all([api.getAllFeedback(), api.getFeedbackReport()])
      .then(([fb, rep]) => { setFeedback(fb); setReport(rep); })
      .catch(() => setError("Could not load feedback."))
      .finally(() => setLoading(false));
  }, []);

  const maxCount = report ? Math.max(1, ...report.distribution.map((d) => d.count)) : 1;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Customer Feedback ⭐</h1>
          <p>Ratings and comments left by customers after completed services.</p>
        </div>
      </div>

      {error && <div className="error-banner">⚠️ {error}</div>}

      {loading ? <div className="loading-msg">Loading feedback…</div> : (
        <>
          {report && (
            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-icon">⭐</span>
                <div>
                  <div className="stat-value">{report.average_rating}</div>
                  <div className="stat-label">Average Rating</div>
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon">📝</span>
                <div>
                  <div className="stat-value">{report.total_reviews}</div>
                  <div className="stat-label">Total Reviews</div>
                </div>
              </div>
            </div>
          )}

          {report && (
            <>
              <div className="section-title">Rating Distribution</div>
              <div className="distribution-chart">
                {[5, 4, 3, 2, 1].map((star) => {
                  const found = report.distribution.find((d) => d.rating === star);
                  const count = found ? found.count : 0;
                  return (
                    <div className="dist-row" key={star}>
                      <span className="dist-star">{star}★</span>
                      <div className="dist-bar-track">
                        <div className="dist-bar-fill" style={{ width: `${(count / maxCount) * 100}%` }} />
                      </div>
                      <span className="dist-count">{count}</span>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          <div className="section-title">All Reviews</div>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Customer</th><th>Service</th><th>Date</th><th>Rating</th><th>Comment</th>
                </tr>
              </thead>
              <tbody>
                {feedback.map((f) => (
                  <tr key={f.id}>
                    <td>{f.customer_name}</td>
                    <td>{f.service_type}</td>
                    <td>{f.booking_date?.slice(0,10)}</td>
                    <td className="star-display">
                      {"★".repeat(f.rating)}{"☆".repeat(5 - f.rating)}
                    </td>
                    <td>{f.comment || <span className="muted-text">—</span>}</td>
                  </tr>
                ))}
                {feedback.length === 0 &&
                  <tr><td colSpan={5} className="empty-msg">No feedback yet.</td></tr>}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
