const express = require("express");
const router = express.Router();
const { getStats, getAllUsers } = require("../controllers/adminController");
const { protect, admin } = require("../middleware/auth");

router.get("/stats", protect, admin, getStats);
router.get("/users", protect, admin, getAllUsers);

module.exports = router;