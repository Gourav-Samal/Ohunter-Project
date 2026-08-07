// -------------------------------
// Profile Completion
// -------------------------------

export function calculateProfileCompletion(profile = {}) {
  const fields = [
    "fullName",
    "headline",
    "about",
    "profilePhotoUrl",
    "bannerPhotoUrl",
    "email",
    "phone",
    "city",
    "country",
    "industry",
    "currentPosition",
    "website",
  ];

  const completed = fields.filter((field) => {
    const value = profile[field];

    return value !== undefined &&
      value !== null &&
      String(value).trim() !== "";
  }).length;

  return Math.round((completed / fields.length) * 100);
}

// -------------------------------
// Full Name
// -------------------------------

export function getFullName(profile = {}) {
  return profile.fullName || "Unknown User";
}

// -------------------------------
// Initials
// -------------------------------

export function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

// -------------------------------
// Display Headline
// -------------------------------

export function getHeadline(profile = {}) {
  return profile.headline || "No headline added";
}

// -------------------------------
// Display Location
// -------------------------------

export function getLocation(profile = {}) {
  const location = [profile.city, profile.country]
    .filter(Boolean)
    .join(", ");

  return location || "Location not provided";
}

// -------------------------------
// Company / Position
// -------------------------------

export function getCurrentPosition(profile = {}) {
  return profile.currentPosition || "Not specified";
}

// -------------------------------
// Website
// -------------------------------

export function getWebsite(profile = {}) {
  return profile.website || "";
}

// -------------------------------
// Profile Photo
// -------------------------------

export function getProfilePhoto(profile = {}) {
  return (
    profile.profilePhotoUrl ||
    profile.profilePhoto ||
    "https://placehold.co/180x180?text=User"
  );
}

// -------------------------------
// Banner
// -------------------------------

export function getBanner(profile = {}) {
  return (
    profile.bannerPhotoUrl ||
    profile.bannerImage ||
    "https://placehold.co/1200x300?text=OHunter+Banner"
  );
}

// -------------------------------
// Format Experience Duration
// -------------------------------

export function formatExperience(startDate, endDate) {
  if (!startDate) {
    return "";
  }

  return `${startDate} - ${endDate || "Present"}`;
}

// -------------------------------
// Count Skills
// -------------------------------

export function countSkills(skills = []) {
  return skills.length;
}

// -------------------------------
// Count Projects
// -------------------------------

export function countProjects(projects = []) {
  return projects.length;
}

// -------------------------------
// Count Experience
// -------------------------------

export function countExperience(experience = []) {
  return experience.length;
}

// -------------------------------
// Count Education
// -------------------------------

export function countEducation(education = []) {
  return education.length;
}

// -------------------------------
// Count Certifications
// -------------------------------

export function countCertifications(certifications = []) {
  return certifications.length;
}

// -------------------------------
// Count Languages
// -------------------------------

export function countLanguages(languages = []) {
  return languages.length;
}

// -------------------------------
// Profile URL
// -------------------------------

export function buildProfileUrl(username) {
  return `https://ohunter.in/profile/${username}`;
}

// -------------------------------
// Copy Profile Link
// -------------------------------

export function copyProfileLink(url) {
  navigator.clipboard.writeText(url);
}
