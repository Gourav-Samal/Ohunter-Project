// Format notification time
export function formatNotificationTime(date) {
    if (!date) return "";

    const created = new Date(date);
    const now = new Date();

    const diff = Math.floor((now - created) / 1000);

    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
    if (diff < 604800) return `${Math.floor(diff / 86400)} day(s) ago`;

    return created.toLocaleDateString();
}

// Get icon based on notification type
export function getNotificationIcon(type) {
    switch (type) {
        case "APPLICATION_SHORTLISTED":
            return "🎉";

        case "APPLICATION_REJECTED":
            return "❌";

        case "INTERVIEW_SCHEDULED":
            return "📅";

        case "APPLICATION_ACCEPTED":
            return "🎊";

        case "CONNECTION_REQUEST":
            return "👤";

        case "CONNECTION_ACCEPTED":
            return "🤝";

        case "JOB_APPLICATION":
            return "💼";

        case "PROFILE_VIEWED":
            return "👀";

        case "NEW_JOB_POSTED":
            return "🆕";

        default:
            return "🔔";
    }
}