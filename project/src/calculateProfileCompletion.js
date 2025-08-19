// src/calculateProfileCompletion.js

/**
 * Defines the criteria for calculating profile completion.
 * Each rule has a 'weight' (points out of 100) and a 'test' function.
 * The 'test' function takes the user object and returns true if the criterion is met.
 */
const completionCriteria = [
  {
    name: "PersonalInfo",
    weight: 10,
    test: (user) =>
      user.personalInfo?.headline?.length > 0 &&
      user.personalInfo?.location?.length > 0,
  },
  {
    name: "Summary",
    weight: 15,
    test: (user) => user.summary?.length > 50, // e.g., require a summary of at least 50 characters
  },
  {
    name: "KeyInfo",
    weight: 10,
    test: (user) =>
      user.keyInfo?.currentJob?.length > 0 &&
      user.keyInfo?.noticePeriod?.length > 0,
  },
  {
    name: "WorkExperience",
    weight: 20,
    test: (user) => user.workExperience?.length >= 1, // At least one job
  },
  {
    name: "Education",
    weight: 10,
    test: (user) => user.education?.length >= 1, // At least one degree
  },
  {
    name: "Skills",
    weight: 10,
    test: (user) => user.skills?.length >= 3, // At least 3 skills
  },
  {
    name: "Projects",
    weight: 10,
    test: (user) => user.projects?.length >= 1, // At least one project
  },
  {
    name: "Certifications",
    weight: 5,
    test: (user) => user.certifications?.length >= 3, // At least one certification
  },
  {
    name: "Resume",
    weight: 5,
    test: (user) => user.resume?.fileName?.length > 0,
  },
  {
    name: "JobPreferences",
    weight: 5,
    test: (user) => user.jobPreferences?.jobType?.length > 0,
  },
];

/**
 * Calculates the profile completion percentage based on a set of weighted criteria.
 * @param {object | null} user - The user data object from the API.
 * @returns {number} The calculated completion percentage (0-100).
 */
export const calculateProfileCompletion = (user) => {
  if (!user) {
    return 0;
  }

  // Use reduce to iterate through the criteria and sum the weights of met conditions.
  const totalScore = completionCriteria.reduce((score, criterion) => {
    // The 'test' function is called for each criterion.
    // If it returns true, its weight is added to the score.
    if (criterion.test(user)) {
      return score + criterion.weight;
    }
    return score;
  }, 0);

  return Math.round(totalScore);
};
