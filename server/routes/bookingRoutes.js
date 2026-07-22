const express = require("express");
const router = express.Router();
const {
  checkCarAvailability,
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
} = require("../controllers/bookingController");
const { protect } = require("../middleware/auth");

// Check car availability (public - booking karne se pehle check)
router.get("/check/:carId", checkCarAvailability);

// Create new booking (login zaroori)
router.post("/", protect, createBooking);

// Get my bookings (login zaroori)
router.get("/my-bookings", protect, getMyBookings);

// Get single booking
router.get("/:id", protect, getBookingById);

// Cancel booking
router.put("/:id/cancel", protect, cancelBooking);

module.exports = router;