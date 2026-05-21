const express = require("express");
const router = express.Router();

const upload = require("../config/multer");
const { predictDisease, getHistory } = require("../controllers/predictController");
const { protect, requireAuth } = require("../middleware/authMiddleware");

/* =========================
   Predict Route
========================= */

router.post(
  "/",
  protect, // Optional auth
  upload.single("image"),
  predictDisease
);

/* =========================
   History Route
========================= */

router.get(
  "/history",
  requireAuth, // Must be logged in
  getHistory
);

module.exports = router;