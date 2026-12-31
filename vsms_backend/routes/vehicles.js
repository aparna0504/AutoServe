const express = require("express");
const router  = express.Router();
const { verifyToken } = require("../middleware/auth");
const {
  getVehicles,
  addVehicle,
  updateVehicle,
  deleteVehicle,
} = require("../controllers/vehicleController");

// GET    /api/vehicles
router.get("/", verifyToken, getVehicles);

// POST   /api/vehicles
router.post("/", verifyToken, addVehicle);

// PUT    /api/vehicles/:id
router.put("/:id", verifyToken, updateVehicle);

// DELETE /api/vehicles/:id
router.delete("/:id", verifyToken, deleteVehicle);

module.exports = router;