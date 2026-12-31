import React, { useEffect, useState } from "react";
import { api } from "../../api";
import "../Shared.css";

export default function ManageFeedback() {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getAllFeedback()
      .then(setFeedback)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container">

      <div className="page-header">
        <div>
          <h1>Customer Feedback ⭐</h1>
          <p>View customer ratings and feedback.</p>
        </div>
      </div>

      {error && (
        <div className="error-banner">
          ⚠️ {error}
        </div>
      )}

      {loading ? (
        <div className="loading-msg">
          Loading feedback...
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">

            <thead>
              <tr>
                <th>Customer</th>
                <th>Booking</th>
                <th>Service</th>
                <th>Rating</th>
                <th>Feedback</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>

              {feedback.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-msg">
                    No feedback submitted yet.
                  </td>
                </tr>
              ) : (
                feedback.map((f) => (
                  <tr key={f.id}>

                    <td>
                      <strong>{f.customer_name}</strong>
                      <br />
                      <small>{f.customer_email}</small>
                    </td>

                    <td>
                      BK{String(f.booking_id).padStart(3, "0")}
                    </td>

                    <td>
                      {f.service_type}
                    </td>

                    <td>
                      <span style={{ color: "#f4b400", fontSize: "20px" }}>
                        {"★".repeat(f.rating)}
                      </span>
                    </td>

                    <td>
                      {f.comment || "No comment"}
                    </td>

                    <td>
                      {f.created_at?.slice(0, 10)}
                    </td>

                  </tr>
                ))
              )}

            </tbody>

          </table>
        </div>
      )}

    </div>
  );
}