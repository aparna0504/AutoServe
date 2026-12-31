// const express = require("express");

// const router = express.Router();

// const technicianController =
//   require("../controllers/technicianController");

// // Create technician
// router.post(
//   "/",
//   technicianController.createTechnician
// );

// // Get technicians
// router.get(
//   "/",
//   technicianController.getTechnicians
// );

// // Delete technician
// router.delete(
//   "/:id",
//   technicianController.deleteTechnician
// );

// module.exports = router;

const express = require("express");

const router = express.Router();

const technicianController =
  require("../controllers/technicianController");


router.get(
  "/",
  technicianController.getTechnicians
);


router.post(
  "/",
  technicianController.createTechnician
);


router.delete(
  "/:id",
  technicianController.deleteTechnician
);


module.exports = router;