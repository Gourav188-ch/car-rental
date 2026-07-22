const express = require("express");
const router = express.Router();
const { createReview, getCarReviews, deleteReview } = require("../controllers/reviewController");
const { protect } = require("../middleware/auth");

router.get("/:carId", getCarReviews);
router.post("/", protect, createReview);
router.delete("/:id", protect, deleteReview);

module.exports = router;