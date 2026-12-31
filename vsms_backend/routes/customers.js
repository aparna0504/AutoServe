const express = require("express");
const router  = express.Router();
const db      = require("../config/db");
const { verifyToken, adminOnly } = require("../middleware/auth");

// GET /api/customers  — list all customers (admin only)
router.get("/", verifyToken, adminOnly, async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, name, email, phone, created_at FROM users WHERE role='customer' ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Server error.", error: err.message });
  }
});

// DELETE /api/customers/:id  — remove a customer (admin only)
router.delete("/:id", verifyToken, adminOnly, async (req, res) => {
  try {
    await db.query(
      "DELETE FROM users WHERE id=? AND role='customer'",
      [req.params.id]
    );
    res.json({ message: "Customer removed successfully." });
  } catch (err) {
    res.status(500).json({ message: "Server error.", error: err.message });
  }
});

module.exports = router;