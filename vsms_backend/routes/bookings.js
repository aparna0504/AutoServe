const express = require("express");
const router  = express.Router();
const { verifyToken, adminOnly } = require("../middleware/auth");
const {
  getBookings,
  createBooking,
  updateStatus,
  cancelBooking,
  rescheduleBooking,
} = require("../controllers/bookingController");

// GET  /api/bookings        — customer: own bookings | admin: all bookings
router.get("/", verifyToken, getBookings);

// POST /api/bookings        — create a booking (customer)
router.post("/", verifyToken, createBooking);

// PUT  /api/bookings/:id/status  — update status (admin only)
router.put("/:id/status", verifyToken, adminOnly, updateStatus);

// PUT  /api/bookings/:id/cancel      — customer cancels own pending booking
router.put("/:id/cancel", verifyToken, cancelBooking);

// PUT  /api/bookings/:id/reschedule  — customer changes date/time of own pending booking
router.put("/:id/reschedule", verifyToken, rescheduleBooking);

module.exports = router;