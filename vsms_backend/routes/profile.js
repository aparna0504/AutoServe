const express = require("express");
const router  = express.Router();
const db      = require("../config/db");
const bcrypt  = require("bcryptjs");
const { verifyToken } = require("../middleware/auth");

// GET /api/profile — logged-in user's details
router.get("/", verifyToken, async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, name, email, phone, role, created_at FROM users WHERE id = ?",
      [req.user.id]
    );
    if (rows.length === 0) return res.status(404).json({ message: "User not found." });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Server error.", error: err.message });
  }
});

// PUT /api/profile — update name and phone (email and role cannot be changed here)
router.put("/", verifyToken, async (req, res) => {
  const name  = (req.body.name  || "").trim();
  const phone = (req.body.phone || "").trim();

  if (!name || !phone) {
    return res.status(400).json({ message: "Name and phone are required." });
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    return res.status(400).json({ message: "Enter a valid 10-digit mobile number." });
  }

  try {
    await db.query("UPDATE users SET name = ?, phone = ? WHERE id = ?", [name, phone, req.user.id]);
    const [rows] = await db.query(
      "SELECT id, name, email, phone, role FROM users WHERE id = ?",
      [req.user.id]
    );
    res.json({ message: "Profile updated.", user: rows[0] });
  } catch (err) {
    res.status(500).json({ message: "Server error.", error: err.message });
  }
});

// PUT /api/profile/password — change password (needs the current password)
router.put("/password", verifyToken, async (req, res) => {
  const { current_password, new_password } = req.body;

  if (!current_password || !new_password) {
    return res.status(400).json({ message: "Current and new password are required." });
  }
  if (new_password.length < 6) {
    return res.status(400).json({ message: "New password must be at least 6 characters." });
  }

  try {
    const [rows] = await db.query("SELECT password FROM users WHERE id = ?", [req.user.id]);
    if (rows.length === 0) return res.status(404).json({ message: "User not found." });

    const ok = await bcrypt.compare(current_password, rows[0].password);
    if (!ok) return res.status(400).json({ message: "Current password is incorrect." });

    const hashed = await bcrypt.hash(new_password, 10);
    await db.query("UPDATE users SET password = ? WHERE id = ?", [hashed, req.user.id]);
    res.json({ message: "Password changed successfully." });
  } catch (err) {
    res.status(500).json({ message: "Server error.", error: err.message });
  }
});

module.exports = router;
