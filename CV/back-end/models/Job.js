const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  company: {
    type: String,
    required: true,
  },
  department: String,
  location: String,
  type: {
    type: String,
    enum: ["Full-time", "Part-time", "Contract"],
    default: "Full-time",
  },
  salary: String,
  description: String,
  requiredSkills: [String],
  experienceRequired: String,
  status: {
    type: String,
    enum: ["Open", "Closed"],
    default: "Open",
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Job", jobSchema);
