import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PublicProfileActions({
  className = "",
  showShare = true,
}) {
  const { user } = useAuth();

  const [copied, setCopied] = useState(false);

  if (!user?.id) return null;

  const publicProfileUrl =
    `${window.location.origin}/public/profile/${user.id}`;

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${user.fullName || "My"} Public Profile`,
          text: "Check out my OHunter public profile.",
          url: publicProfileUrl,
        });
      } else {
        await navigator.clipboard.writeText(publicProfileUrl);

        setCopied(true);

        setTimeout(() => {
          setCopied(false);
        }, 2000);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className={`public-profile-actions ${className}`}>

      <Link
        to={`/public/profile/${user.id}`}
        className="public-profile-btn"
      >
        🌐 View Public Profile
      </Link>

      {showShare && (
        <button
          type="button"
          className="share-profile-btn"
          onClick={handleShare}
        >
          🔗 {copied ? "Copied!" : "Share"}
        </button>
      )}

    </div>
  );
}