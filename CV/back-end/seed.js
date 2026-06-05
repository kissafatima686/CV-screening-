// seed.js - Run this once to add sample data
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Job = require("./models/Job");
const User = require("./models/User");
const Profile = require("./models/Profile");
const Application = require("./models/Application");

const sampleJobs = [
  {
    title: "Frontend Developer",
    company: "Tech Corp",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    salary: "$80k-100k",
    requiredSkills: ["React", "JavaScript", "Tailwind CSS", "TypeScript"],
    description: "We are looking for a skilled Frontend Developer...",
    status: "Open",
  },
  {
    title: "React Developer",
    company: "Web Solutions",
    department: "Engineering",
    location: "Hybrid",
    type: "Full-time",
    salary: "$75k-95k",
    requiredSkills: ["React", "Redux", "Node.js", "JavaScript"],
    description: "Join our React team...",
    status: "Open",
  },
  {
    title: "Full Stack Engineer",
    company: "Startup Inc",
    department: "Engineering",
    location: "On-site",
    type: "Contract",
    salary: "$90k-120k",
    requiredSkills: ["React", "Python", "MongoDB", "Express"],
    description: "Full stack position...",
    status: "Open",
  },
  {
    title: "UI/UX Designer",
    company: "Creative Agency",
    department: "Design",
    location: "Remote",
    type: "Part-time",
    salary: "$60k-80k",
    requiredSkills: ["Figma", "Adobe XD", "CSS", "Prototyping"],
    description: "Creative designer needed...",
    status: "Open",
  },
  {
    title: "Backend Developer",
    company: "Data Systems",
    department: "Engineering",
    location: "Hybrid",
    type: "Full-time",
    salary: "$85k-110k",
    requiredSkills: ["Node.js", "Express", "PostgreSQL", "MongoDB"],
    description: "Backend engineer with API experience...",
    status: "Open",
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    // ── JOBS ──────────────────────────────────────────────────
    await Job.deleteMany({});
    const jobs = await Job.insertMany(sampleJobs);
    console.log(`✅ Added ${jobs.length} jobs`);

    // ── USERS ─────────────────────────────────────────────────
    await User.deleteMany({ role: "user" });
    await Profile.deleteMany({});
    await Application.deleteMany({});

    const salt = await bcrypt.genSalt(10);

    const user1 = await new User({
      fullName: "Ali Khan",
      email: "user@example.com",
      password: await bcrypt.hash("user123", salt),
      role: "user",
    }).save();

    const user2 = await new User({
      fullName: "Sara Ahmed",
      email: "sara@example.com",
      password: await bcrypt.hash("user123", salt),
      role: "user",
    }).save();

    console.log("✅ Added 2 users");

    // ── PROFILES ──────────────────────────────────────────────
    await new Profile({
      userId: user1._id,
      phone: "+92 300 1234567",
      location: "Islamabad, Pakistan",
      experience: "3 years",
      currentRole: "React Developer",
      skills: ["React", "JavaScript", "Tailwind CSS", "Redux"],
      education: "BS Computer Science - COMSATS University",
      bio: "Passionate frontend developer with 3 years of experience.",
    }).save();

    await new Profile({
      userId: user2._id,
      phone: "+92 321 9876543",
      location: "Lahore, Pakistan",
      experience: "2 years",
      currentRole: "Junior Developer",
      skills: ["Node.js", "Express", "MongoDB"],
      education: "BS Software Engineering - LUMS",
      bio: "Backend developer who loves building APIs.",
    }).save();

    console.log("✅ Added 2 profiles");

    // ── APPLICATIONS ──────────────────────────────────────────
    await new Application({
      applicantId: user1._id,
      jobId: jobs[0]._id, // Frontend Developer
      matchedSkills: ["React", "JavaScript", "Tailwind CSS"],
      missingSkills: ["TypeScript"],
      matchScore: 75,
      suggestions: ["Consider adding TypeScript to your skillset"],
      status: "Shortlisted",
      coverLetter: "I am very interested in this position.",
    }).save();

    await new Application({
      applicantId: user1._id,
      jobId: jobs[1]._id, // React Developer
      matchedSkills: ["React", "JavaScript"],
      missingSkills: ["Redux", "Node.js"],
      matchScore: 50,
      suggestions: [
        "Consider adding Redux to your skillset",
        "Consider adding Node.js to your skillset",
      ],
      status: "Under Review",
      coverLetter: "I would love to join your React team.",
    }).save();

    await new Application({
      applicantId: user2._id,
      jobId: jobs[4]._id, // Backend Developer
      matchedSkills: ["Node.js", "Express", "MongoDB"],
      missingSkills: ["PostgreSQL"],
      matchScore: 75,
      suggestions: ["Consider adding PostgreSQL to your skillset"],
      status: "Under Review",
      coverLetter: "Backend development is my passion.",
    }).save();

    console.log("✅ Added 3 applications");

    console.log("\n─────────────────────────────────────");
    console.log("🎉 Seed complete! Login credentials:");
    console.log("   Admin → admin@example.com / admin123");
    console.log("   User1 → user@example.com  / user123");
    console.log("   User2 → sara@example.com  / user123");
    console.log("─────────────────────────────────────");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
