const Review = require("../models/Review");
const Car = require("../models/Car");

// @desc    Create a review
// @route   POST /api/reviews
// @access  Private
const createReview = async (req, res) => {
  try {
    const { carId, rating, comment } = req.body;

    // 1. Check if already reviewed
    const alreadyReviewed = await Review.findOne({
      user: req.user._id,
      car: carId,
    });

    if (alreadyReviewed) {
      return res.status(400).json({ message: "You already reviewed this car" });
    }

    // 2. Create review
    const review = await Review.create({
      user: req.user._id,
      car: carId,
      rating: Number(rating),
      comment,
    });

    // 3. Update car's average rating
    const car = await Car.findById(carId);
    const reviews = await Review.find({ car: carId });
    car.ratings = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
    await car.save();

    const populatedReview = await Review.findById(review._id).populate("user", "name");
    res.status(201).json(populatedReview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get reviews for a car
// @route   GET /api/reviews/:carId
// @access  Public
const getCarReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ car: req.params.carId })
      .populate("user", "name")
      .sort({ createdAt: -1 });
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }
    if (
      review.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }
    await review.deleteOne();
    res.status(200).json({ message: "Review deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createReview, getCarReviews, deleteReview };