const express = require("express");
const Profile = require("../models/Profile");
const User = require("../models/User");
const { authMiddleware } = require("../middleware/auth");
const router = express.Router();

// Get user profile
router.get("/", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    let profile = await Profile.findOne({ userId: req.user.id });

    if (!profile) {
      profile = new Profile({ userId: req.user.id });
      await profile.save();
    }

    res.json({
      ...user.toObject(),
      profile,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update profile
router.put("/", authMiddleware, async (req, res) => {
  try {
    const {
      fullName,
      phone,
      location,
      experience,
      currentRole,
      skills,
      education,
      bio,
    } = req.body;

    // Update user name
    await User.findByIdAndUpdate(req.user.id, { fullName });

    // Update or create profile
    const profile = await Profile.findOneAndUpdate(
      { userId: req.user.id },
      {
        phone,
        location,
        experience,
        currentRole,
        skills,
        education,
        bio,
        updatedAt: Date.now(),
      },
      { new: true, upsert: true },
    );

    const user = await User.findById(req.user.id).select("-password");

    res.json({
      ...user.toObject(),
      profile,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
