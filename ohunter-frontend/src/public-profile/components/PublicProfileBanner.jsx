export default function PublicProfileBanner({ profile, user }) {
  return (
    <section className="public-banner-card">
      {profile?.bannerPhotoUrl ? (
        <img
          src={profile.bannerPhotoUrl}
          alt={`${user?.fullName || "Profile"} banner`}
          className="public-banner-image"
        />
      ) : (
        <div className="public-banner-placeholder">
          <div className="public-banner-placeholder-content">
            <span className="badge chip chip-soft">OHunter</span>
            <h2>{profile?.headline || "Professional Public Profile"}</h2>
            <p>{profile?.about || "Explore experience, projects, and professional highlights."}</p>
          </div>
        </div>
      )}
    </section>
  );
}
