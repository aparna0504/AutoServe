const express = require("express");
const router  = express.Router();
const db      = require("../config/db");
const { verifyToken, adminOnly } = require("../middleware/auth");

// GET /api/stats/customer  — counts for the logged-in customer
router.get("/customer", verifyToken, async (req, res) => {
  try {
    const uid = req.user.id;

    const [[{ total }]]      = await db.query(
      "SELECT COUNT(*) AS total FROM bookings WHERE user_id=?", [uid]);
    const [[{ pending }]]    = await db.query(
      "SELECT COUNT(*) AS pending FROM bookings WHERE user_id=? AND status='Pending'", [uid]);
    const [[{ inprogress }]] = await db.query(
      "SELECT COUNT(*) AS inprogress FROM bookings WHERE user_id=? AND status='In Progress'", [uid]);
    const [[{ completed }]]  = await db.query(
      "SELECT COUNT(*) AS completed FROM bookings WHERE user_id=? AND status='Completed'", [uid]);
    const [[{ vehicles }]]   = await db.query(
      "SELECT COUNT(*) AS vehicles FROM vehicles WHERE user_id=?", [uid]);

    res.json({ total, pending, inprogress, completed, vehicles });
  } catch (err) {
    res.status(500).json({ message: "Server error.", error: err.message });
  }
});

// GET /api/stats/admin  — site-wide counts for admin dashboard
router.get("/admin", verifyToken, adminOnly, async (req, res) => {
  try {
    const [[{ totalBookings }]]  = await db.query(
      "SELECT COUNT(*) AS totalBookings FROM bookings");
    const [[{ pending }]]        = await db.query(
      "SELECT COUNT(*) AS pending FROM bookings WHERE status='Pending'");
    const [[{ inprogress }]]     = await db.query(
      "SELECT COUNT(*) AS inprogress FROM bookings WHERE status='In Progress'");
    const [[{ completedToday }]] = await db.query(
      "SELECT COUNT(*) AS completedToday FROM bookings WHERE status='Completed' AND DATE(created_at)=CURDATE()");
    const [[{ totalCustomers }]] = await db.query(
      "SELECT COUNT(*) AS totalCustomers FROM users WHERE role='customer'");
    const [[{ totalVehicles }]]  = await db.query(
      "SELECT COUNT(*) AS totalVehicles FROM vehicles");

    res.json({ totalBookings, pending, inprogress, completedToday, totalCustomers, totalVehicles });
  } catch (err) {
    res.status(500).json({ message: "Server error.", error: err.message });
  }
});

module.exports = router;