// One-time migration: allow the 'Cancelled' booking status.
//   node config/migrate_cancelled.js
const db = require("./db");

(async () => {
  const [[col]] = await db.query("SHOW COLUMNS FROM bookings WHERE Field = 'status'");
  console.log("Current type:", col.Type);
  if (!col.Type.includes("Cancelled")) {
    await db.query(
      "ALTER TABLE bookings MODIFY status ENUM('Pending','In Progress','Completed','Cancelled') NOT NULL DEFAULT 'Pending'"
    );
    console.log("✅ Added 'Cancelled' status");
  } else {
    console.log("Already migrated.");
  }
  process.exit(0);
})().catch((e) => { console.error(e.message); process.exit(1); });
