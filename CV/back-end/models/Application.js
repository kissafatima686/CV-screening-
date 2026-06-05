const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  applicantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Job",
    required: true,
  },
  resumeUrl: String,
  coverLetter: String,
  extractedText: String,
  matchedSkills: [String],
  missingSkills: [String],
  matchScore: {
    type: Number,
    default: 0,
  },
  suggestions: [String],
  status: {
    type: String,
    enum: ["Pending", "Under Review", "Shortlisted", "Rejected"],
    default: "Pending",
  },
  appliedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Application", applicationSchema);
