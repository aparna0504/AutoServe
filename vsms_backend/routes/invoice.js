const express = require("express");

const router = express.Router();

const {
  verifyToken,
  adminOnly
} = require("../middleware/auth");

const {
  createInvoice,
  getInvoice,
  downloadInvoice
} = require("../controllers/invoiceController");


// Create invoice
// Admin only
router.post(
  "/",
  verifyToken,
  adminOnly,
  createInvoice
);


// Get invoice
router.get(
  "/:bookingId",
  verifyToken,
  getInvoice
);


// Download PDF
router.get(
  "/:bookingId/pdf",
  verifyToken,
  downloadInvoice
);


module.exports = router;