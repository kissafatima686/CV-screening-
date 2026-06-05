const express = require("express");
const Application = require("../models/Application");
const Job = require("../models/Job");
const Profile = require("../models/Profile");
const { authMiddleware } = require("../middleware/auth");
const { upload } = require("../middleware/upload");
const { parseResume } = require("../utils/resumeParser");
const {
  extractSkillsFromText,
  calculateMatchScore,
} = require("../utils/skillMatcher");
const router = express.Router();

// Apply for a job
router.post(
  "/apply/:jobId",
  authMiddleware,
  upload.single("resume"),
  async (req, res) => {
    try {
      const { jobId } = req.params;
      const { coverLetter } = req.body;
      const userId = req.user.id;

      // Check if job exists
      const job = await Job.findById(jobId);
      if (!job) {
        return res.status(404).json({ message: "Job not found" });
      }

      // Check if already applied
      const existingApp = await Application.findOne({
        applicantId: userId,
        jobId,
      });
      if (existingApp) {
        return res
          .status(400)
          .json({ message: "Already applied for this job" });
      }

      // Parse resume
      const resumeText = await parseResume(
        req.file.path,
        req.file.originalname,
      );

      // Extract skills and calculate match
      const extractedSkills = extractSkillsFromText(resumeText);
      const { matchedSkills, missingSkills, score, suggestions } =
        calculateMatchScore(extractedSkills, job.requiredSkills);

      // Create application
      const application = new Application({
        applicantId: userId,
        jobId,
        resumeUrl: req.file.path,
        coverLetter,
        extractedText: resumeText.substring(0, 1000), // Store first 1000 chars
        matchedSkills,
        missingSkills,
        matchScore: score,
        suggestions,
        status: "Under Review",
      });

      await application.save();

      res.status(201).json({
        message: "Application submitted successfully",
        application: {
          id: application._id,
          matchScore: score,
          matchedSkills,
          missingSkills,
          suggestions,
        },
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
);

// Get user's applications
router.get("/my-applications", authMiddleware, async (req, res) => {
  try {
    const applications = await Application.find({ applicantId: req.user.id })
      .populate("jobId")
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
