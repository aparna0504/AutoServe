// One-time migration: add a photo column to vehicles.
//   node config/migrate_vehicle_image.js
const db = require("./db");

(async () => {
  const [cols] = await db.query("SHOW COLUMNS FROM vehicles LIKE 'image_url'");
  if (cols.length === 0) {
    await db.query("ALTER TABLE vehicles ADD COLUMN image_url VARCHAR(255) NULL");
    console.log("✅ Added vehicles.image_url");
  } else {
    console.log("Already migrated.");
  }
  process.exit(0);
})().catch((e) => { console.error(e.message); process.exit(1); });
