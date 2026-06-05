const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");
const Profile = require("./models/Profile");

async function resetAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    // Delete existing admin
    const deleted = await User.deleteOne({ email: "admin@example.com" });
    console.log("Deleted old admin:", deleted.deletedCount, "document(s)");

    await Profile.deleteOne({ userId: deleted._id });

    // Create fresh hash
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("admin123", salt);

    // Verify the hash works before saving
    const testMatch = await bcrypt.compare("admin123", hashedPassword);
    console.log("Hash verification test:", testMatch); // must be true

    const admin = new User({
      fullName: "Admin User",
      email: "admin@example.com",
      password: hashedPassword,
      role: "admin",
    });

    await admin.save();
    console.log("✅ Admin recreated successfully");
    console.log("   Email:    admin@example.com");
    console.log("   Password: admin123");
    console.log("   Role:     admin");

    const profile = new Profile({ userId: admin._id });
    await profile.save();
    console.log("✅ Profile created");

    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

resetAdmin();
