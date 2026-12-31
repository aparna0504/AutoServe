// const db = require("../config/db");
// const { saveVehicleImage, deleteVehicleImage } = require("../utils/vehicleImage");

// // GET /api/vehicles  — vehicles belonging to logged-in customer
// async function getVehicles(req, res) {
//   try {
//     const [rows] = await db.query(
//       "SELECT * FROM vehicles WHERE user_id = ? ORDER BY created_at DESC",
//       [req.user.id]
//     );
//     res.json(rows);
//   } catch (err) {
//     res.status(500).json({ message: "Server error.", error: err.message });
//   }
// }

// // POST /api/vehicles
// async function addVehicle(req, res) {
//   const { reg_no, make, model, year, fuel_type, color, image } = req.body;

//   if (!reg_no || !make || !model || !year || !fuel_type || !color) {
//     return res.status(400).json({ message: "All vehicle fields are required." });
//   }

//   // Optional photo uploaded by the customer
//   let image_url = null;
//   try {
//     if (image) image_url = saveVehicleImage(image);
//   } catch (err) {
//     return res.status(400).json({ message: err.message });
//   }

//   try {
//     const [result] = await db.query(
//       "INSERT INTO vehicles (user_id, reg_no, make, model, year, fuel_type, color, image_url) VALUES (?,?,?,?,?,?,?,?)",
//       [req.user.id, reg_no.toUpperCase(), make, model, year, fuel_type, color, image_url]
//     );
//     res.status(201).json({ message: "Vehicle added successfully.", id: result.insertId, image_url });
//   } catch (err) {
//     deleteVehicleImage(image_url); // don't keep a photo for a vehicle that wasn't saved
//     if (err.code === "ER_DUP_ENTRY") {
//       return res.status(400).json({ message: "This registration number already exists." });
//     }
//     res.status(500).json({ message: "Server error.", error: err.message });
//   }
// }

// // PUT /api/vehicles/:id
// // image: new photo (data URL)  |  remove_image: true to delete the current photo
// async function updateVehicle(req, res) {
//   const { make, model, year, fuel_type, color, image, remove_image } = req.body;
//   try {
//     const [rows] = await db.query(
//       "SELECT image_url FROM vehicles WHERE id=? AND user_id=?",
//       [req.params.id, req.user.id]
//     );
//     if (rows.length === 0) return res.status(404).json({ message: "Vehicle not found." });

//     const oldImage = rows[0].image_url;
//     let image_url = oldImage;


//     if (image) {
//       try { image_url = saveVehicleImage(image); }
//       catch (err) { return res.status(400).json({ message: err.message }); }
//     } else if (remove_image) {
//       image_url = null;
//     }

//     await db.query(
//       "UPDATE vehicles SET make=?, model=?, year=?, fuel_type=?, color=?, image_url=? WHERE id=? AND user_id=?",
//       [make, model, year, fuel_type, color, image_url, req.params.id, req.user.id]
//     );

//     if (image_url !== oldImage) deleteVehicleImage(oldImage);
//     res.json({ message: "Vehicle updated successfully.", image_url });
//   } catch (err) {
//     res.status(500).json({ message: "Server error.", error: err.message });
//   }
// }

// // DELETE /api/vehicles/:id
// async function deleteVehicle(req, res) {
//   try {
//     const [rows] = await db.query(
//       "SELECT image_url FROM vehicles WHERE id=? AND user_id=?",
//       [req.params.id, req.user.id]
//     );
//     await db.query(
//       "DELETE FROM vehicles WHERE id=? AND user_id=?",
//       [req.params.id, req.user.id]
//     );
//     if (rows.length) deleteVehicleImage(rows[0].image_url);
//     res.json({ message: "Vehicle removed successfully." });
//   } catch (err) {
//     res.status(500).json({ message: "Server error.", error: err.message });
//   }
// }

// module.exports = { getVehicles, addVehicle, updateVehicle, deleteVehicle };

const db = require("../config/db");
const { saveVehicleImage, deleteVehicleImage } = require("../utils/vehicleImage");

// Kerala only: KL + RTO (01-99) + 1-2 letters + 4 digits (not 0000)
function normalizeRegNo(raw) {
  const s = String(raw || "").trim().toUpperCase().replace(/[\s-]+/g, "");
  const m = /^KL(\d{1,2})([A-Z]{1,2})(\d{4})$/.exec(s);
  if (!m) return null;
  const rto = Number(m[1]);
  if (rto < 1 || m[3] === "0000") return null;
  return `KL ${String(rto).padStart(2, "0")} ${m[2]} ${m[3]}`;
}

const FUEL_TYPES = ["Petrol", "Diesel", "CNG", "Electric", "Hybrid"]; // adjust to match your frontend dropdown

// Validates make/model/year/fuel_type/color. Returns an error message or null.
function validateVehicleFields({ make, model, year, fuel_type, color }) {
  const text = (v) => String(v ?? "").trim();

  if (text(make).length < 2 || text(make).length > 50) {
    return "Make must be 2-50 characters.";
  }
  if (text(model).length < 1 || text(model).length > 50) {
    return "Model must be 1-50 characters.";
  }

  const y = Number(year);
  const maxYear = new Date().getFullYear() + 1;
  if (!Number.isInteger(y) || y < 1950 || y > maxYear) {
    return `Year must be between 1950 and ${maxYear}.`;
  }

  if (!FUEL_TYPES.some((f) => f.toLowerCase() === text(fuel_type).toLowerCase())) {
    return `Fuel type must be one of: ${FUEL_TYPES.join(", ")}.`;
  }

  if (!/^[A-Za-z ]{3,30}$/.test(text(color))) {
    return "Color must be 3-30 letters.";
  }

  return null;
}

// GET /api/vehicles  — vehicles belonging to logged-in customer
async function getVehicles(req, res) {
  try {
    const [rows] = await db.query(
      "SELECT * FROM vehicles WHERE user_id = ? ORDER BY created_at DESC",
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Server error.", error: err.message });
  }
}

// POST /api/vehicles
async function addVehicle(req, res) {
  const { reg_no, make, model, year, fuel_type, color, image } = req.body;

  if (!reg_no || !make || !model || !year || !fuel_type || !color) {
    return res.status(400).json({ message: "All vehicle fields are required." });
  }

  const regNo = normalizeRegNo(reg_no);
  if (!regNo) {
    return res.status(400).json({
      message: "Invalid registration number. Use Kerala format, e.g. KL 07 AB 1234.",
    });
  }

  const fieldError = validateVehicleFields({ make, model, year, fuel_type, color });
  if (fieldError) return res.status(400).json({ message: fieldError });

  // Optional photo uploaded by the customer
  let image_url = null;
  try {
    if (image) image_url = saveVehicleImage(image);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }

  try {
    const [result] = await db.query(
      "INSERT INTO vehicles (user_id, reg_no, make, model, year, fuel_type, color, image_url) VALUES (?,?,?,?,?,?,?,?)",
      [
        req.user.id,
        regNo,
        String(make).trim(),
        String(model).trim(),
        Number(year),
        fuel_type,
        String(color).trim(),
        image_url,
      ]
    );
    res.status(201).json({ message: "Vehicle added successfully.", id: result.insertId, image_url });
  } catch (err) {
    deleteVehicleImage(image_url); // don't keep a photo for a vehicle that wasn't saved
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ message: "This registration number already exists." });
    }
    res.status(500).json({ message: "Server error.", error: err.message });
  }
}

// PUT /api/vehicles/:id
// image: new photo (data URL)  |  remove_image: true to delete the current photo
async function updateVehicle(req, res) {
  const { make, model, year, fuel_type, color, image, remove_image } = req.body;

  if (!make || !model || !year || !fuel_type || !color) {
    return res.status(400).json({ message: "All vehicle fields are required." });
  }

  const fieldError = validateVehicleFields({ make, model, year, fuel_type, color });
  if (fieldError) return res.status(400).json({ message: fieldError });

  try {
    const [rows] = await db.query(
      "SELECT image_url FROM vehicles WHERE id=? AND user_id=?",
      [req.params.id, req.user.id]
    );
    if (rows.length === 0) return res.status(404).json({ message: "Vehicle not found." });

    const oldImage = rows[0].image_url;
    let image_url = oldImage;

    if (image) {
      try { image_url = saveVehicleImage(image); }
      catch (err) { return res.status(400).json({ message: err.message }); }
    } else if (remove_image) {
      image_url = null;
    }

    await db.query(
      "UPDATE vehicles SET make=?, model=?, year=?, fuel_type=?, color=?, image_url=? WHERE id=? AND user_id=?",
      [
        String(make).trim(),
        String(model).trim(),
        Number(year),
        fuel_type,
        String(color).trim(),
        image_url,
        req.params.id,
        req.user.id,
      ]
    );

    if (image_url !== oldImage) deleteVehicleImage(oldImage);
    res.json({ message: "Vehicle updated successfully.", image_url });
  } catch (err) {
    res.status(500).json({ message: "Server error.", error: err.message });
  }
}

// DELETE /api/vehicles/:id
async function deleteVehicle(req, res) {
  try {
    const [rows] = await db.query(
      "SELECT image_url FROM vehicles WHERE id=? AND user_id=?",
      [req.params.id, req.user.id]
    );
    await db.query(
      "DELETE FROM vehicles WHERE id=? AND user_id=?",
      [req.params.id, req.user.id]
    );
    if (rows.length) deleteVehicleImage(rows[0].image_url);
    res.json({ message: "Vehicle removed successfully." });
  } catch (err) {
    res.status(500).json({ message: "Server error.", error: err.message });
  }
}

module.exports = { getVehicles, addVehicle, updateVehicle, deleteVehicle };