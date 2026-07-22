🚗 Car Rental Web App (MERN Stack)
A full-stack Car Rental platform where users can browse cars, book them with date selection, make payments via Razorpay, leave reviews, and an admin dashboard for analytics.

MERN
Status

✨ Features
👤 User Features
🔐 Authentication — Register / Login with JWT
🚗 Browse Cars — View all cars with images & details
🔍 Search & Filter — Filter by type, brand, and price
📅 Booking System — Select dates, automatic price calculation
⭐ Availability Check — Date overlap detection (no double-booking)
💳 Razorpay Payment — Real payment gateway with server-side verification
⭐ Reviews & Ratings — Rate and review cars
📋 My Bookings — View & cancel bookings
👑 Admin Features
📊 Dashboard Analytics — Revenue, bookings, users, cars stats
📈 Charts — Revenue & booking trends (Recharts)
🕐 Recent Bookings — Track latest bookings
🏆 Top Cars — Most booked cars ranking
⚡ Real-time Notifications — Instant booking alerts (Socket.io)
🛠️ Tech Stack
Layer	Technology
Frontend	React, Vite, Tailwind CSS, Redux Toolkit
Backend	Node.js, Express.js
Database	MongoDB (Mongoose)
Auth	JWT, bcrypt
Payment	Razorpay
Real-time	Socket.io
Charts	Recharts
📁 Project Structure
text

car-rental/
├── client/                # React Frontend
│   └── src/
│       ├── components/    # Navbar, CarCard, PaymentModal, Notifications
│       ├── pages/         # Home, Cars, CarDetail, Login, Register, MyBookings, Admin
│       ├── redux/         # Store & auth slice
│       └── utils/         # Axios instance, Socket
│
└── server/                # Node.js Backend
    ├── config/            # DB connection
    ├── controllers/       # Auth, Car, Booking, Review, Admin, Payment
    ├── middleware/        # Auth (JWT protect/admin)
    ├── models/            # User, Car, Booking, Review
    ├── routes/            # API routes
    └── server.js          # Entry point
🚀 Getting Started
Prerequisites
Node.js installed
MongoDB Atlas account
Razorpay account (for payments)
1. Backend Setup
Bash

cd server
npm install
Create a .env file in server/:

text

PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:5173
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
Start backend:

Bash

npm run dev
2. Frontend Setup
Bash

cd client
npm install
npm run dev
3. Seed Sample Data
Bash

cd server
node seed.js
🔑 Test Credentials
Role	Email	Password
Admin	gourav@test.com	test123
User	(register a new account)	-
🌟 Key Highlights
Razorpay Payment Integration — Real gateway with server-side signature verification (HMAC SHA256)
Date Overlap Detection — Prevents double-booking using MongoDB queries ($lt, $gt)
MongoDB Aggregation Pipeline — Used for analytics ($group, $sum, $lookup)
Role-Based Access Control — Admin-only features
Real-time Updates — Socket.io for instant notifications
Responsive Design — Works on mobile, tablet, desktop
👨‍💻 Author
Gourav Chouksey

Made with ❤️ using MERN Stack
