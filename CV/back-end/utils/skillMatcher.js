// Predefined skill dictionary (expand as needed)
const SKILL_DICTIONARY = [
  "React",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Express",
  "MongoDB",
  "Python",
  "Django",
  "Flask",
  "Java",
  "Spring Boot",
  "C#",
  ".NET",
  "PHP",
  "Laravel",
  "Ruby",
  "Rails",
  "Go",
  "HTML",
  "CSS",
  "Tailwind",
  "Bootstrap",
  "Sass",
  "Redux",
  "Next.js",
  "Vue.js",
  "Angular",
  "jQuery",
  "SQL",
  "PostgreSQL",
  "MySQL",
  "Firebase",
  "GraphQL",
  "AWS",
  "Docker",
  "Kubernetes",
  "Jenkins",
  "Git",
  "REST API",
  "Microservices",
  "Agile",
  "Scrum",
];

function extractSkillsFromText(text) {
  const foundSkills = [];
  const lowerText = text.toLowerCase();

  for (const skill of SKILL_DICTIONARY) {
    if (lowerText.includes(skill.toLowerCase())) {
      foundSkills.push(skill);
    }
  }

  return [...new Set(foundSkills)]; // Remove duplicates
}

function calculateMatchScore(resumeSkills, requiredSkills) {
  if (!requiredSkills || requiredSkills.length === 0) {
    return { matchedSkills: [], missingSkills: [], score: 0, suggestions: [] };
  }

  const matchedSkills = resumeSkills.filter((skill) =>
    requiredSkills.some((req) => req.toLowerCase() === skill.toLowerCase()),
  );

  const missingSkills = requiredSkills.filter(
    (req) =>
      !resumeSkills.some((skill) => skill.toLowerCase() === req.toLowerCase()),
  );

  const score = Math.round(
    (matchedSkills.length / requiredSkills.length) * 100,
  );

  const suggestions = missingSkills.map(
    (skill) => `Consider adding ${skill} to your skillset`,
  );

  return {
    matchedSkills,
    missingSkills,
    score,
    suggestions,
  };
}

module.exports = {
  extractSkillsFromText,
  calculateMatchScore,
  SKILL_DICTIONARY,
};
