const db     = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt    = require("jsonwebtoken");

// POST /api/auth/register
async function register(req, res) {
  const { name, email, phone, password } = req.body;

  if (!name || !email || !phone || !password) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    // Check duplicate email
    const [existing] = await db.query(
      "SELECT id FROM users WHERE email = ?", [email]
    );
    if (existing.length > 0) {
      return res.status(400).json({ message: "Email is already registered." });
    }

    const hashed = await bcrypt.hash(password, 10);
    await db.query(
      "INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)",
      [name, email, phone, hashed]
    );

    res.status(201).json({ message: "Registration successful. Please login." });
  } catch (err) {
    res.status(500).json({ message: "Server error.", error: err.message });
  }
}

// POST /api/auth/login
async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  try {
    const [rows] = await db.query(
      "SELECT * FROM users WHERE email = ?", [email]
    );
    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const user  = rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = jwt.sign(
      { id: user.id, name: user.name, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error.", error: err.message });
  }
}

// ------------------------------------------------------------
// POST /api/auth/reset-password
// Forgot password: the user proves who they are with the email AND
// the phone number registered on the account, then sets a new password.
// (No email server is needed. Wrong attempts are limited.)
// ------------------------------------------------------------
const attempts = new Map(); // email -> { count, first }
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

async function resetPassword(req, res) {
  const email = (req.body.email || "").trim().toLowerCase();
  const phone = (req.body.phone || "").trim();
  const { new_password } = req.body;

  if (!email || !phone || !new_password) {
    return res.status(400).json({ message: "Email, phone number and new password are required." });
  }
  if (new_password.length < 6) {
    return res.status(400).json({ message: "New password must be at least 6 characters." });
  }

  const now = Date.now();
  const rec = attempts.get(email);
  if (rec && now - rec.first < WINDOW_MS && rec.count >= MAX_ATTEMPTS) {
    return res.status(429).json({ message: "Too many attempts. Please try again in 15 minutes." });
  }

  try {
    const [rows] = await db.query(
      "SELECT id FROM users WHERE LOWER(email) = ? AND phone = ?", [email, phone]
    );

    if (rows.length === 0) {
      const fresh = !rec || now - rec.first >= WINDOW_MS;
      attempts.set(email, { count: fresh ? 1 : rec.count + 1, first: fresh ? now : rec.first });
      return res.status(400).json({ message: "Email and phone number do not match any account." });
    }

    attempts.delete(email);
    const hashed = await bcrypt.hash(new_password, 10);
    await db.query("UPDATE users SET password = ? WHERE id = ?", [hashed, rows[0].id]);
    res.json({ message: "Password reset successful. Please login." });
  } catch (err) {
    res.status(500).json({ message: "Server error.", error: err.message });
  }
}

module.exports = { register, login, resetPassword };