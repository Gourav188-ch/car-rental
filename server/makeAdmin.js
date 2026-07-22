require("dotenv").config();
const connectDB = require("./config/db");
const User = require("./models/User");

// gourav@test.com ko admin banao
const makeAdmin = async () => {
  try {
    await connectDB();
    const user = await User.findOne({ email: "gourav@test.com" });

    if (!user) {
      console.log("❌ User not found!");
      process.exit(1);
    }

    user.role = "admin";
    await user.save();
    console.log(`✅ ${user.email} is now an ADMIN!`);
    process.exit();
  } catch (error) {
    console.log(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

makeAdmin();