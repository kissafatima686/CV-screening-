const express = require("express");
const Job = require("../models/Job");
const Application = require("../models/Application");
const User = require("../models/User");
const Profile = require("../models/Profile");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");
const router = express.Router();

// Apply admin middleware to all routes
router.use(authMiddleware, adminMiddleware);

// Get dashboard stats
router.get("/stats", async (req, res) => {
  try {
    const totalApplicants = await User.countDocuments({ role: "user" });
    const openJobs = await Job.countDocuments({ status: "Open" });
    const shortlisted = await Application.countDocuments({
      status: "Shortlisted",
    });
    const pendingReview = await Application.countDocuments({
      status: "Under Review",
    });

    res.json({
      totalApplicants,
      openJobs,
      shortlisted,
      pendingReview,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all jobs (admin)
router.get("/jobs", async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create job
router.post("/jobs", async (req, res) => {
  try {
    const job = new Job({
      ...req.body,
      createdBy: req.user.id,
    });
    await job.save();
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update job
router.put("/jobs/:id", async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete job
router.delete("/jobs/:id", async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: "Job deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get applicants for a job
router.get("/applicants/:jobId", async (req, res) => {
  try {
    const applications = await Application.find({ jobId: req.params.jobId })
      .populate("applicantId", "fullName email")
      .populate("jobId")
      .sort({ matchScore: -1 });

    // Get profile info for each applicant
    const applicantsWithProfiles = await Promise.all(
      applications.map(async (app) => {
        const profile = await Profile.findOne({ userId: app.applicantId._id });
        return {
          id: app._id,
          name: app.applicantId.fullName,
          email: app.applicantId.email,
          matchScore: app.matchScore,
          experience: profile?.experience || "N/A",
          skills: profile?.skills || [],
          status: app.status,
          appliedDate: app.appliedAt,
          resumeUrl: app.resumeUrl,
          matchedSkills: app.matchedSkills,
          missingSkills: app.missingSkills,
          suggestions: app.suggestions,
        };
      }),
    );

    res.json(applicantsWithProfiles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update application status
router.put("/applications/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true },
    );
    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get analytics
router.get("/analytics", async (req, res) => {
  try {
    const totalApplicants = await User.countDocuments({ role: "user" });
    const openJobs = await Job.countDocuments({ status: "Open" });
    const shortlisted = await Application.countDocuments({
      status: "Shortlisted",
    });
    const pendingReview = await Application.countDocuments({
      status: "Under Review",
    });

    const applications = await Application.find();
    const avgMatchScore =
      applications.length > 0
        ? Math.round(
            applications.reduce((sum, app) => sum + app.matchScore, 0) /
              applications.length,
          )
        : 0;

    // Top skills from all applications
    const allMatchedSkills = applications.flatMap((app) => app.matchedSkills);
    const skillCounts = {};
    allMatchedSkills.forEach((skill) => {
      skillCounts[skill] = (skillCounts[skill] || 0) + 1;
    });
    const topSkills = Object.entries(skillCounts)
      .map(([skill, count]) => ({ skill, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    res.json({
      totalApplicants,
      openJobs,
      shortlisted,
      pendingReview,
      avgMatchScore,
      topSkills,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
