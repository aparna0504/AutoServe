// Saves a vehicle photo sent from the browser as a base64 data URL.
// Files go to  vsms_backend/uploads/vehicles/  and are served at  /uploads/vehicles/<name>.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const DIR = path.join(__dirname, "..", "uploads", "vehicles");
const MAX_BYTES = 3 * 1024 * 1024; // 3 MB after decoding
const TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

fs.mkdirSync(DIR, { recursive: true });

// Returns the public URL path, or throws an Error with a user-friendly message.
function saveVehicleImage(dataUrl) {
  const match = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl || "");
  if (!match) throw new Error("Photo must be a JPG, PNG or WEBP image.");

  const buffer = Buffer.from(match[2], "base64");
  if (buffer.length > MAX_BYTES) throw new Error("Photo is too large (max 3 MB).");

  const name = crypto.randomBytes(12).toString("hex") + "." + TYPES[match[1]];
  fs.writeFileSync(path.join(DIR, name), buffer);
  return "/uploads/vehicles/" + name;
}

// Deletes a previously saved photo. Only touches files inside the uploads folder.
function deleteVehicleImage(urlPath) {
  if (!urlPath || !urlPath.startsWith("/uploads/vehicles/")) return;
  const file = path.join(DIR, path.basename(urlPath));
  fs.unlink(file, () => {});
}

module.exports = { saveVehicleImage, deleteVehicleImage };
