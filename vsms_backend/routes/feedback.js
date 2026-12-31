const express = require("express");
const router = express.Router();

const {
  verifyToken,
  adminOnly
} = require("../middleware/auth");

const {
  createFeedback,
  getMyFeedback,
  getAllFeedback
} = require("../controllers/feedbackController");


// Customer submits feedback
router.post(
  "/",
  verifyToken,
  createFeedback
);


// Customer views own feedback
router.get(
  "/my",
  verifyToken,
  getMyFeedback
);


// Admin views all feedback
router.get(
  "/",
  verifyToken,
  adminOnly,
  getAllFeedback
);


module.exports = router;