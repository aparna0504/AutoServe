const db = require("../config/db");

// ============================================================
// POST /api/feedback
// Customer submits feedback for a completed booking
// ============================================================
async function createFeedback(req, res) {
  const { booking_id, rating, comment } = req.body;

  if (!booking_id || !rating) {
    return res.status(400).json({
      message: "Booking ID and rating are required."
    });
  }

  if (rating < 1 || rating > 5) {
    return res.status(400).json({
      message: "Rating must be between 1 and 5."
    });
  }

  try {
    // Check whether booking belongs to logged-in customer
    const [bookings] = await db.query(
      `SELECT id, status
       FROM bookings
       WHERE id = ? AND user_id = ?`,
      [booking_id, req.user.id]
    );

    if (bookings.length === 0) {
      return res.status(404).json({
        message: "Booking not found."
      });
    }

    // Feedback allowed only for completed services
    if (bookings[0].status !== "Completed") {
      return res.status(400).json({
        message: "Feedback can only be given for completed services."
      });
    }

    // Prevent duplicate feedback
    const [existing] = await db.query(
      "SELECT id FROM feedback WHERE booking_id = ?",
      [booking_id]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        message: "Feedback has already been submitted for this booking."
      });
    }

    await db.query(
      `INSERT INTO feedback
       (booking_id, user_id, rating, comment)
       VALUES (?, ?, ?, ?)`,
      [
        booking_id,
        req.user.id,
        rating,
        comment || ""
      ]
    );

    res.status(201).json({
      message: "Feedback submitted successfully."
    });

  } catch (err) {
    res.status(500).json({
      message: "Server error.",
      error: err.message
    });
  }
}


// ============================================================
// GET /api/feedback/my
// Customer gets their own feedback
// ============================================================
async function getMyFeedback(req, res) {
  try {
    const [rows] = await db.query(
      `SELECT
        f.*,
        b.service_type,
        b.total_amount,
        b.booking_date,
        b.status
       FROM feedback f
       JOIN bookings b ON f.booking_id = b.id
       WHERE f.user_id = ?
       ORDER BY f.created_at DESC`,
      [req.user.id]
    );

    res.json(rows);

  } catch (err) {
    res.status(500).json({
      message: "Server error.",
      error: err.message
    });
  }
}


// ============================================================
// GET /api/feedback
// Admin gets all customer feedback
// ============================================================
async function getAllFeedback(req, res) {
  try {
    const [rows] = await db.query(
      `SELECT
        f.id,
        f.booking_id,
        f.rating,
        f.comment,
        f.created_at,
        u.name AS customer_name,
        u.email AS customer_email,
        b.service_type,
        b.total_amount,
        b.booking_date
       FROM feedback f
       JOIN users u ON f.user_id = u.id
       JOIN bookings b ON f.booking_id = b.id
       ORDER BY f.created_at DESC`
    );

    res.json(rows);

  } catch (err) {
    res.status(500).json({
      message: "Server error.",
      error: err.message
    });
  }
}


module.exports = {
  createFeedback,
  getMyFeedback,
  getAllFeedback
};