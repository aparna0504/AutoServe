// const express = require("express");
// const cors    = require("cors");
// require("dotenv").config();

// const app = express();

// // ── Middleware ──────────────────────────────────────────────
// app.use(cors({ origin: "http://localhost:3000" }));  // React dev server
// app.use(express.json());

// // ── Routes ──────────────────────────────────────────────────
// app.use("/api/auth",      require("./routes/auth"));
// app.use("/api/vehicles",  require("./routes/vehicles"));
// app.use("/api/bookings",  require("./routes/bookings"));
// app.use("/api/customers", require("./routes/customers"));
// app.use("/api/stats",     require("./routes/stats"));
// app.use("/api/feedback", require("./routes/feedback"));
// const technicianRoutes = require("./routes/technicians");
// app.use("/api/technicians", technicianRoutes);
// const invoiceRoutes = require("./routes/invoice");
// app.use("/api/invoices",invoiceRoutes);


// // ── Health check ────────────────────────────────────────────
// app.get("/", (req, res) => {
//   res.json({ message: "✅ VSMS API is running", version: "1.0.0" });
// });

// // ── 404 handler ─────────────────────────────────────────────
// app.use((req, res) => {
//   res.status(404).json({ message: "Route not found." });
// });

// // ── Start ───────────────────────────────────────────────────
// const PORT = process.env.PORT || 5001;
// app.listen(PORT, () => {
//   console.log(`\n🚀  VSMS Backend  →  http://localhost:${PORT}`);
//   console.log(`📋  API base URL  →  http://localhost:${PORT}/api\n`);
// });

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000"
  })
);

// Vehicle photos arrive as base64 text, so allow a larger request body
app.use(express.json({ limit: "6mb" }));

// Uploaded vehicle photos
app.use("/uploads", express.static(require("path").join(__dirname, "uploads")));


// ─────────────────────────────────────────────────────────────
// Routes
// ─────────────────────────────────────────────────────────────

app.use("/api/auth", require("./routes/auth"));
app.use("/api/vehicles", require("./routes/vehicles"));
app.use("/api/bookings", require("./routes/bookings"));
app.use("/api/customers", require("./routes/customers"));
app.use("/api/stats", require("./routes/stats"));
app.use("/api/profile", require("./routes/profile"));
app.use("/api/feedback", require("./routes/feedback"));

app.use(
  "/api/technicians",
  require("./routes/technicians")
);

app.use(
  "/api/invoices",
  require("./routes/invoice")
);

// ─────────────────────────────────────────────────────────────
// Health check
// ─────────────────────────────────────────────────────────────

app.get("/", (req, res) => {
  res.json({
    message: "✅ VSMS API is running",
    version: "1.0.0"
  });
});


// ─────────────────────────────────────────────────────────────
// 404
// ─────────────────────────────────────────────────────────────

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found."
  });
});


// ─────────────────────────────────────────────────────────────
// Start
// ─────────────────────────────────────────────────────────────

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(
    `🚀 VSMS Backend → http://localhost:${PORT}`
  );

  console.log(
    `📋 API base URL → http://localhost:${PORT}/api`
  );
});