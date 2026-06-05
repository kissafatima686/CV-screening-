const express = require("express");
const Job = require("../models/Job");
const { authMiddleware } = require("../middleware/auth");
const router = express.Router();

// Get all jobs (public for authenticated users)
router.get("/", authMiddleware, async (req, res) => {
  try {
    const jobs = await Job.find({ status: "Open" }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single job
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
