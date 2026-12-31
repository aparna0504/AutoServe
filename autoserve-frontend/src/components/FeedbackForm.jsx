import React, { useState } from "react";
import { api } from "../api";
import { Modal, ErrorAlert } from "./ui";
import { useToast } from "../context/Toast";

const LABELS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

export default function FeedbackForm({ booking, onSubmitted, onClose }) {
  const toast = useToast();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    if (!rating) return setError("Please tap a star to rate the service.");
    setSaving(true);
    setError("");
    try {
      await api.submitFeedback({ booking_id: booking.id, rating, comment });
      toast("Thanks for your feedback!");
      onSubmitted({ my_rating: rating, my_comment: comment });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal title="Rate your service" onClose={onClose}>
      <h3>How was your service?</h3>
      <p>{booking.service_type} · {booking.make} {booking.model}</p>
      <div className="star-input" role="radiogroup" aria-label="Rating">
        {[1, 2, 3, 4, 5].map((s) => (
          <button key={s} type="button" className={s <= rating ? "on" : ""} aria-label={`${s} star`} onClick={() => { setRating(s); setError(""); }}>★</button>
        ))}
      </div>
      <div className="small muted" style={{ minHeight: 20, marginBottom: 12 }}>{LABELS[rating]}</div>
      <div className="field">
        <label>Comments <span className="muted">(optional)</span></label>
        <textarea rows={3} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Tell us what went well or what we can improve" />
      </div>
      <div style={{ marginTop: 12 }}><ErrorAlert>{error}</ErrorAlert></div>
      <div className="row">
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={submit} disabled={saving}>{saving ? "Submitting…" : "Submit"}</button>
      </div>
    </Modal>
  );
}
