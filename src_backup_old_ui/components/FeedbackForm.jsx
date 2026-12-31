import React, { useState } from "react";
import { api } from "../api";

export default function FeedbackForm({ booking, onSubmitted }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submitFeedback = async () => {
    if (rating === 0) {
      setError("Please select a rating.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      await api.submitFeedback({
        booking_id: booking.id,
        rating,
        comment
      });

      setMessage("Thank you for your feedback!");

      if (onSubmitted) {
        onSubmitted();
      }

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: "15px",
        marginTop: "10px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        background: "#fafafa"
      }}
    >
      <h4>Rate Your Service</h4>

      <div style={{ fontSize: "28px", marginBottom: "10px" }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            onClick={() => setRating(star)}
            style={{
              cursor: "pointer",
              color: star <= rating ? "#f4b400" : "#ccc",
              marginRight: "4px"
            }}
          >
            ★
          </span>
        ))}
      </div>

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Write your feedback..."
        rows="3"
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "10px",
          boxSizing: "border-box"
        }}
      />

      {error && (
        <div style={{ color: "red", marginBottom: "8px" }}>
          ⚠️ {error}
        </div>
      )}

      {message && (
        <div style={{ color: "green", marginBottom: "8px" }}>
          ✅ {message}
        </div>
      )}

      <button
        onClick={submitFeedback}
        disabled={loading}
        style={{
          padding: "8px 15px",
          cursor: loading ? "not-allowed" : "pointer"
        }}
      >
        {loading ? "Submitting..." : "Submit Feedback"}
      </button>
    </div>
  );
}