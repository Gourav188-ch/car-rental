const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const connectDB = require("./config/db");

// 🌍 Environment variables load karo
dotenv.config();

// 📦 Database connect karo
connectDB();

const app = express();

// 🛠️ Middleware
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174", "https://car-rental-two-chi.vercel.app"],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🔌 Socket.io setup
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173", "http://localhost:5174", "https://car-rental-two-chi.vercel.app"],
    credentials: true,
  },
});
// Socket.io ko global rakho taaki controllers access kar sakein
app.set("io", io);

// 🧩 Socket connection log
io.on("connection", (socket) => {
  console.log("🔌 User connected:", socket.id);
  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

// 🛣️ Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/cars", require("./routes/carRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/reviews", require("./routes/reviewRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/payments", require("./routes/paymentRoutes"));

// 🏠 Base route
app.get("/", (req, res) => {
  res.send("🚗 Car Rental API is running...");
});

// ❌ 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ⚡ Global Error Handler
app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message });
});

// 🚀 Server start (server.listen - Socket.io ke liye)
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});