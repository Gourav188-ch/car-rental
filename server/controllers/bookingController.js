const Booking = require("../models/Booking");
const Car = require("../models/Car");

// 🔧 Helper: Days calculate karo (start date to end date)
const calculateDays = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays || 1; // minimum 1 day
};

// ⭐ HELPER: Car available hai ya nahi (date overlap check)
// Ye sabse important logic hai - interview me puchenge!
const checkAvailability = async (carId, startDate, endDate) => {
  // Un saare bookings dhundo jisme ye car book hai
  // aur dates OVERLAP karti hain
  const overlappingBookings = await Booking.find({
    car: carId,
    status: { $in: ["Confirmed", "Pending"] },
    // Date overlap logic:
    // Naya booking START hone se pehle purana booking END nahi hona chahiye
    // YA naya booking END hone ke baad purana booking START ho
    // Agar ye condition FALSE hai, to overlap hai!
    startDate: { $lt: endDate },
    endDate: { $gt: startDate },
  });

  // Agar koi overlapping booking nahi mili = CAR AVAILABLE hai!
  return overlappingBookings.length === 0;
};

// @desc    Check if car is available (frontend se check karne ke liye)
// @route   GET /api/bookings/check/:carId?startDate=...&endDate=...
// @access  Public
const checkCarAvailability = async (req, res) => {
  try {
    const { carId } = req.params;
    const { startDate, endDate } = req.query;

    const isAvailable = await checkAvailability(carId, startDate, endDate);
    res.status(200).json({ isAvailable });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  try {
    const { carId, startDate, endDate } = req.body;

    // 1. Validation - dates honi chahiye
    if (!carId || !startDate || !endDate) {
      return res.status(400).json({ message: "Please provide all fields" });
    }

    // 2. Start date end date se pehle honi chahiye
    if (new Date(startDate) >= new Date(endDate)) {
      return res.status(400).json({ message: "Start date must be before end date" });
    }

    // 3. Car dhundo
    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }

    // 4. ⭐ AVAILABILITY CHECK - sabse important!
    const isAvailable = await checkAvailability(carId, startDate, endDate);

    if (!isAvailable) {
      return res.status(400).json({
        message: "❌ Car is already booked for these dates. Please choose different dates.",
      });
    }

    // 5. Total days + price calculate karo
    const totalDays = calculateDays(startDate, endDate);
    const totalPrice = totalDays * car.pricePerDay;

    // 6. Booking create karo
    const booking = await Booking.create({
      user: req.user._id,
      car: carId,
      startDate,
      endDate,
      totalDays,
      totalPrice,
      status: "Confirmed",
      paymentStatus: "Paid",
    });

      const populatedBooking = await Booking.findById(booking._id)
      .populate("user", "name email")
      .populate("car", "name brand image pricePerDay");

    // 🔌 Socket.io - real-time notification emit karo
    const io = req.app.get("io");
    io.emit("new_booking", {
      message: `🎉 New booking: ${populatedBooking.car.name} by ${populatedBooking.user.name}`,
      booking: populatedBooking,
    });

    res.status(201).json(populatedBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged-in user's bookings
// @route   GET /api/bookings/my-bookings
// @access  Private
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("car", "name brand image pricePerDay")
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single booking by ID
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("user", "name email")
      .populate("car", "name brand image pricePerDay");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Sirf wahi user cancel kar sakta hai jiska booking hai
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to cancel this booking" });
    }

    booking.status = "Cancelled";
    await booking.save();

    res.status(200).json({ message: "Booking cancelled successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  checkCarAvailability,
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
};
