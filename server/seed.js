require("dotenv").config();
const connectDB = require("./config/db");
const Car = require("./models/Car");

// Sample cars data
const cars = [
  {
    name: "Swift Dzire",
    brand: "Maruti Suzuki",
    type: "Sedan",
    pricePerDay: 1800,
    fuelType: "Petrol",
    transmission: "Manual",
    seats: 5,
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=500&auto=format&fit=crop",
    features: ["AC", "Power Steering", "Music System"],
    location: "Indore",
  },
  {
    name: "Innova Crysta",
    brand: "Toyota",
    type: "SUV",
    pricePerDay: 3500,
    fuelType: "Diesel",
    transmission: "Automatic",
    seats: 7,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=500&auto=format&fit=crop",
    features: ["AC", "Power Steering", "GPS", "Bluetooth"],
    location: "Indore",
  },
  {
    name: "Baleno",
    brand: "Maruti Suzuki",
    type: "Hatchback",
    pricePerDay: 1500,
    fuelType: "Petrol",
    transmission: "Manual",
    seats: 5,
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=500&auto=format&fit=crop",
    features: ["AC", "Power Steering", "Music System"],
    location: "Indore",
  },
  {
    name: "BMW 5 Series",
    brand: "BMW",
    type: "Luxury",
    pricePerDay: 8000,
    fuelType: "Diesel",
    transmission: "Automatic",
    seats: 5,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500&auto=format&fit=crop",
    features: ["AC", "GPS", "Bluetooth", "Sunroof", "Leather Seats"],
    location: "Indore",
  },
  {
    name: "Creta",
    brand: "Hyundai",
    type: "SUV",
    pricePerDay: 2800,
    fuelType: "Petrol",
    transmission: "Automatic",
    seats: 5,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=500&auto=format&fit=crop",
    features: ["AC", "GPS", "Bluetooth", "Sunroof"],
    location: "Indore",
  },
  {
    name: "Nano",
    brand: "Tata",
    type: "Hatchback",
    pricePerDay: 800,
    fuelType: "Petrol",
    transmission: "Manual",
    seats: 4,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500&auto=format&fit=crop",
    features: ["AC"],
    location: "Indore",
  },
];

// Database mein cars daalo
const seedCars = async () => {
  try {
    await connectDB();
    await Car.deleteMany();
    await Car.insertMany(cars);
    console.log("✅ Sample cars added successfully!");
    process.exit();
  } catch (error) {
    console.log(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

seedCars();