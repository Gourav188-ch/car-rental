const express = require("express");
const router = express.Router();
const { createReview, getCarReviews, deleteReview } = require("../controllers/reviewController");
const { protect } = require("../middleware/auth");

// Get reviews for a car (public)
router.get("/:carId", getCarReviews);

// Create review (login zaroori)
router.post("/", protect, createReview);

// Delete review (login zaroori)
router.delete("/:id", protect, deleteReview);

module.exports = router;