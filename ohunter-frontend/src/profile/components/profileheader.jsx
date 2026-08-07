import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  deleteBanner,
  deleteProfilePhoto,
  getBanner,
  getProfilePhoto,
  uploadBanner,
  uploadProfilePhoto,
} from "../services/profileApi";

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

function formatFileSize(fileSize) {
  if (!fileSize) {
    return "";
  }

  const sizes = ["B", "KB", "MB", "GB"];
  let size = fileSize;
  let index = 0;

  while (size >= 1024 && index < sizes.length - 1) {
    size /= 1024;
    index += 1;
  }

  return `${size.toFixed(index === 0 ? 0 : 1)} ${sizes[index]}`;
}

function buildLocation(profile) {
  return [profile.city, profile.country].filter(Boolean).join(", ");
}

function MediaAction({
  label,
  hint,
  busy,
  onChange,
  onDelete,
  accept,
  inputRef,
}) {
  return (
    <div className="media-action">
      <div>
        <p className="media-action-label">{label}</p>
        <p className="media-action-hint">{hint}</p>
      </div>

      <div className="media-action-buttons">
        <button
          type="button"
          className="btn-outline"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
        >
          {busy ? "Saving..." : "Upload"}
        </button>

        <button
          type="button"
          className="btn-ghost"
          onClick={onDelete}
          disabled={busy}
        >
          Remove
        </button>

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          hidden
          onChange={onChange}
        />
      </div>
    </div>
  );
}

export default function ProfileHeader({
  profile,
  userId,
  reloadProfile,
  isEditing = false,
  onEdit,
}) {
  const bannerInputRef = useRef(null);
  const photoInputRef = useRef(null);

  const [bannerMeta, setBannerMeta] = useState(null);
  const [photoMeta, setPhotoMeta] = useState(null);
  const [bannerPreview, setBannerPreview] = useState("");
  const [photoPreview, setPhotoPreview] = useState("");
  const [bannerBusy, setBannerBusy] = useState(false);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const bannerImage = useMemo(
    () =>
      bannerPreview ||
      bannerMeta?.imageUrl ||
      profile.bannerPhotoUrl ||
      "https://placehold.co/1200x280/0f172a/93c5fd?text=OHunter+Banner",
    [bannerMeta?.imageUrl, bannerPreview, profile.bannerPhotoUrl],
  );

  const profilePhoto = useMemo(
    () => photoPreview || photoMeta?.imageUrl || profile.profilePhotoUrl || "",
    [photoMeta?.imageUrl, photoPreview, profile.profilePhotoUrl],
  );

  useEffect(() => {
    let active = true;

    async function loadMedia() {
      if (!userId) {
        return;
      }

      try {
        const [banner, photo] = await Promise.all([
          getBanner(userId).catch(() => null),
          getProfilePhoto(userId).catch(() => null),
        ]);

        if (!active) {
          return;
        }

        setBannerMeta(banner);
        setPhotoMeta(photo);
      } catch (error) {
        if (active) {
          console.error(error);
        }
      }
    }

    loadMedia();

    return () => {
      active = false;
    };
  }, [userId, profile.bannerPhotoUrl, profile.profilePhotoUrl]);

  function clearMessages() {
    setStatusMessage("");
    setErrorMessage("");
  }

  async function refreshAfterMediaUpdate() {
    await reloadProfile();

    if (userId) {
      const [banner, photo] = await Promise.all([
        getBanner(userId).catch(() => null),
        getProfilePhoto(userId).catch(() => null),
      ]);

      setBannerMeta(banner);
      setPhotoMeta(photo);
    }
  }

  async function handleBannerChange(event) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    clearMessages();
    setBannerBusy(true);

    const previewUrl = URL.createObjectURL(file);
    setBannerPreview(previewUrl);

    try {
      const response = await uploadBanner(userId, file);
      setBannerMeta(response);
      setStatusMessage("Banner updated successfully.");
      await refreshAfterMediaUpdate();
    } catch (error) {
      console.error(error);
      setErrorMessage(error?.message || "Unable to update banner.");
    } finally {
      setBannerBusy(false);
      setBannerPreview("");
      URL.revokeObjectURL(previewUrl);
      event.target.value = "";
    }
  }

  async function handlePhotoChange(event) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    clearMessages();
    setPhotoBusy(true);

    const previewUrl = URL.createObjectURL(file);
    setPhotoPreview(previewUrl);

    try {
      const response = await uploadProfilePhoto(userId, file);
      setPhotoMeta(response);
      setStatusMessage("Profile photo updated successfully.");
      await refreshAfterMediaUpdate();
    } catch (error) {
      console.error(error);
      setErrorMessage(error?.message || "Unable to update profile photo.");
    } finally {
      setPhotoBusy(false);
      setPhotoPreview("");
      URL.revokeObjectURL(previewUrl);
      event.target.value = "";
    }
  }

  async function handleBannerDelete() {
    if (!bannerMeta?.imageUrl && !profile.bannerPhotoUrl) {
      return;
    }

    clearMessages();
    setBannerBusy(true);

    try {
      await deleteBanner(userId);
      setBannerMeta(null);
      setStatusMessage("Banner removed successfully.");
      await refreshAfterMediaUpdate();
    } catch (error) {
      console.error(error);
      setErrorMessage(error?.message || "Unable to remove banner.");
    } finally {
      setBannerBusy(false);
    }
  }

  async function handlePhotoDelete() {
    if (!photoMeta?.imageUrl && !profile.profilePhotoUrl) {
      return;
    }

    clearMessages();
    setPhotoBusy(true);

    try {
      await deleteProfilePhoto(userId);
      setPhotoMeta(null);
      setStatusMessage("Profile photo removed successfully.");
      await refreshAfterMediaUpdate();
    } catch (error) {
      console.error(error);
      setErrorMessage(error?.message || "Unable to remove profile photo.");
    } finally {
      setPhotoBusy(false);
    }
  }

  async function handleShare() {
    const profileUrl = `${window.location.origin}/public/profile/${userId}`;

    try {
      await navigator.clipboard.writeText(profileUrl);
      setStatusMessage("Profile link copied successfully.");
    } catch {
      setErrorMessage("Unable to copy profile link.");
    }
  }

  const location = buildLocation(profile);

  return (
    <section className="profile-header card">
      <div className="profile-hero-banner">
        <img src={bannerImage} alt="Profile banner" />
        <div className="profile-hero-banner-overlay" />

        <div className="profile-hero-actions">
          <MediaAction
            label="Banner"
            hint={bannerMeta?.fileName || "1400px wide image recommended"}
            busy={bannerBusy}
            onChange={handleBannerChange}
            onDelete={handleBannerDelete}
            accept="image/*"
            inputRef={bannerInputRef}
          />
        </div>
      </div>

      <div className="profile-header-shell">
        <div className="profile-avatar-stack">
          <div className="profile-avatar">
            {profilePhoto ? (
              <img src={profilePhoto} alt={profile.fullName} />
            ) : (
              <span>{getInitials(profile.fullName || "OH")}</span>
            )}

            <button
              type="button"
              className="profile-avatar-edit"
              onClick={() => photoInputRef.current?.click()}
              disabled={photoBusy}
            >
              {photoBusy ? "Saving..." : "Change photo"}
            </button>
          </div>

          <div className="profile-avatar-meta">
            <button
              type="button"
              className="btn-ghost"
              onClick={handlePhotoDelete}
              disabled={photoBusy}
            >
              Remove photo
            </button>

            <p>
              {photoMeta?.fileName
                ? `${photoMeta.fileName}${
                    photoMeta.fileSize ? ` | ${formatFileSize(photoMeta.fileSize)}` : ""
                  }`
                : "Use a clear headshot to build trust with recruiters."}
            </p>
          </div>

          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handlePhotoChange}
          />
        </div>

        <div className="profile-hero-main">
          <div className="profile-hero-topline">
            <div>
              <p className="profile-kicker">OHunter Profile</p>
              <h1>{profile.fullName || "Your name"}</h1>
              <p className="profile-headline">
                {profile.headline || "Add a headline that tells recruiters what you do best."}
              </p>
            </div>

            <div className="profile-hero-buttons">
              <button className="btn-primary" type="button" onClick={onEdit}>
                {isEditing ? "Save Profile" : "Edit Profile"}
              </button>

              <Link className="btn-outline profile-hero-action" to="/connections">
                <span aria-hidden="true">Connections</span>
              </Link>

              <Link className="btn-outline profile-hero-action" to={`/public/profile/${userId}`}>
                <span aria-hidden="true">View</span>
                <span>Public Profile</span>
              </Link>

              <button
                type="button"
                className="btn-outline profile-hero-action"
                onClick={handleShare}
              >
                <span aria-hidden="true">Share</span>
                <span>Profile</span>
              </button>
            </div>
          </div>

          <div className="profile-hero-meta">
            <span>{profile.currentPosition || "Current position not set"}</span>
            <span>{profile.industry || "Industry not set"}</span>
            <span>{location || "Location not set"}</span>
          </div>

          <div className="profile-hero-contact">
            <span>{profile.email || "Email not available"}</span>
            <span>{profile.phone || "Phone not available"}</span>
          </div>

          <div className="profile-hero-links">
            {profile.website ? (
              <a href={profile.website} target="_blank" rel="noreferrer">
                Website
              </a>
            ) : null}
            {profile.githubUrl ? (
              <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                GitHub
              </a>
            ) : null}
            {profile.linkedinUrl ? (
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            ) : null}
            {profile.portfolioUrl ? (
              <a href={profile.portfolioUrl} target="_blank" rel="noreferrer">
                Portfolio
              </a>
            ) : null}
          </div>

          {statusMessage || errorMessage ? (
            <div className={`profile-inline-message ${errorMessage ? "error" : "success"}`}>
              {errorMessage || statusMessage}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
