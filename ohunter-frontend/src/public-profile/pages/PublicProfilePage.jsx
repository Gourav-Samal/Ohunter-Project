import { useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import PublicAboutCard from "../components/PublicAboutCard";
import PublicCertificationCard from "../components/PublicCertificationCard";
import PublicContactCard from "../components/PublicContactCard";
import PublicEducationCard from "../components/PublicEducationCard";
import PublicExperienceCard from "../components/PublicExperienceCard";
import PublicFeaturedCard from "../components/PublicFeaturedCard";
import PublicLanguagesCard from "../components/PublicLanguagesCard";
import PublicProfileBanner from "../components/PublicProfileBanner";
import PublicProfileHeader from "../components/PublicProfileHeader";
import PublicProfileSidebar from "../components/PublicProfileSidebar";
import PublicProjectsCard from "../components/PublicProjectsCard";
import PublicResumeCard from "../components/PublicResumeCard";
import PublicSkillsCard from "../components/PublicSkillsCard";
import usePublicProfile from "../hooks/usePublicProfile";
import { canDownloadResume } from "../utils/publicProfileUtils";
import "../styles/PublicProfile.css";

function PublicProfileSkeleton() {
  return (
    <main className="public-profile-page">
      <div className="public-profile-layout">
        <aside className="public-profile-left">
          <section className="public-card public-skeleton-card">
            <div className="skeleton public-skeleton-avatar" />
            <div className="skeleton skeleton-line medium" />
            <div className="skeleton skeleton-line short" />
          </section>
        </aside>

        <section className="public-profile-main">
          <section className="public-banner-card public-skeleton-banner">
            <div className="skeleton public-skeleton-banner-fill" />
          </section>
          <section className="public-card public-skeleton-card">
            <div className="skeleton skeleton-line large" />
            <div className="skeleton skeleton-line medium" />
            <div className="skeleton skeleton-line short" />
          </section>
          {[0, 1, 2].map((item) => (
            <section key={item} className="public-card public-skeleton-card">
              <div className="skeleton skeleton-line medium" />
              <div className="skeleton skeleton-line" />
              <div className="skeleton skeleton-line short" />
            </section>
          ))}
        </section>
      </div>
    </main>
  );
}

export default function PublicProfilePage() {
  const { userId } = useParams();
  const { user: viewer, role } = useAuth();
  const { profile, loading, error } = usePublicProfile(userId);

  if (loading) {
    return <PublicProfileSkeleton />;
  }

  if (error) {
    return (
      <main className="public-profile-page">
        <article className="public-card public-state-card">
          <h2>Unable to load public profile</h2>
          <p>{error}</p>
        </article>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="public-profile-page">
        <article className="public-card public-state-card">
          <h2>Profile not found</h2>
          <p>The public profile you requested is not available.</p>
        </article>
      </main>
    );
  }

  const canDownload = canDownloadResume({
    viewerUserId: viewer?.id,
    viewerRole: role,
    ownerUserId: profile.user?.id,
  });

  return (
    <main className="public-profile-page">
      <div className="public-profile-layout">
        <section className="public-profile-top">
          <PublicProfileBanner
            profile={profile.profile}
            user={profile.user}
          />
          <PublicProfileHeader
            user={profile.user}
            profile={profile.profile}
            viewer={viewer}
          />
        </section>

        <div className="public-profile-body">
          <aside className="public-profile-left">
            <PublicProfileSidebar
              user={profile.user}
              profile={profile.profile}
              featuredCount={profile.featured?.length || 0}
            />
            <PublicContactCard
              user={profile.user}
              profile={profile.profile}
            />
            <PublicResumeCard
              resume={profile.resume}
              canDownload={canDownload}
            />
          </aside>

          <section className="public-profile-main">
          <PublicAboutCard profile={profile.profile} />
          <PublicFeaturedCard featured={profile.featured} />
          <PublicExperienceCard experiences={profile.experiences} />
          <PublicEducationCard educations={profile.educations} />
          <PublicSkillsCard skills={profile.skills} />
          <PublicProjectsCard projects={profile.projects} />
          <PublicCertificationCard certifications={profile.certifications} />
          <PublicLanguagesCard languages={profile.languages} />
          </section>
        </div>
      </div>
    </main>
  );
}
