export function getFullLocation(profile) {
  if (!profile) return "";
  return [profile.city, profile.country].filter(Boolean).join(", ");
}

export function hasResume(resume) {
  return Boolean(resume?.uploaded && resume?.resumeUrl);
}

export function canDownloadResume({
  viewerUserId,
  viewerRole,
  ownerUserId,
}) {
  if (!ownerUserId) return false;
  if (viewerUserId && Number(viewerUserId) === Number(ownerUserId)) {
    return true;
  }

  return viewerRole === "EMPLOYER" || viewerRole === "ADMIN";
}

export function formatDate(value) {
  if (!value) return "";

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return String(value);
  }

  return parsed.toLocaleDateString("en-IN", {
    month: "short",
    year: "numeric",
  });
}

export function formatDateRange(startDate, endDate, current = false) {
  const start = formatDate(startDate);
  const end = current ? "Present" : formatDate(endDate) || "Present";

  if (!start && !end) return "";
  if (!start) return end;
  return `${start} - ${end}`;
}

export function isEmpty(items) {
  return !Array.isArray(items) || items.length === 0;
}

export function getProfileCompletion(profile) {
  return Number(profile?.profileCompletion || 0);
}

export function joinTruthy(parts, separator = " | ") {
  return parts.filter(Boolean).join(separator);
}

export function normalizeUrl(url) {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }

  return `https://${url}`;
}

export function getResumeLabel(resume) {
  const raw = resume?.fileName || resume?.resumeUrl || "";
  if (!raw) return "Resume";

  const lastSegment = raw.split("/").filter(Boolean).pop() || raw;
  return decodeURIComponent(lastSegment);
}
