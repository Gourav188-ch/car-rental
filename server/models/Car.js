const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please enter car name"],
    trim: true,
  },
  brand: {
    type: String,
    required: true,
    trim: true,
  },
  type: {
    type: String,
    enum: ["SUV", "Sedan", "Hatchback", "Luxury"],
    required: true,
  },
  pricePerDay: {
    type: Number,
    required: true,
  },
  fuelType: {
    type: String,
    enum: ["Petrol", "Diesel", "Electric", "Hybrid"],
    required: true,
  },
  transmission: {
    type: String,
    enum: ["Manual", "Automatic"],
    default: "Manual",
  },
  seats: {
    type: Number,
    required: true,
  },
  image: {
    type: String,
    default: "",
  },
  features: {
    type: [String],
    default: [],
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  ratings: {
    type: Number,
    default: 0,
  },
  location: {
    type: String,
    default: "Indore",
  },
}, { timestamps: true });

module.exports = mongoose.model("Car", carSchema);