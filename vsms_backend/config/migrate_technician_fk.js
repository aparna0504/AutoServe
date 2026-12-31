// One-time fix: bookings.technician_id must reference the technicians table
// (it was wrongly linked to users, so most bookings failed).
//   node config/migrate_technician_fk.js
const db = require("./db");

(async () => {
  await db.query("ALTER TABLE bookings DROP FOREIGN KEY fk_booking_technician");
  await db.query(
    "ALTER TABLE bookings ADD CONSTRAINT fk_booking_technician FOREIGN KEY (technician_id) REFERENCES technicians(id) ON DELETE SET NULL"
  );
  console.log("✅ bookings.technician_id now references technicians(id)");
  process.exit(0);
})().catch((e) => { console.error(e.message); process.exit(1); });
