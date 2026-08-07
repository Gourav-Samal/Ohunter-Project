import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../services/profileApi";
import ResumeCard from "../components/ResumeCard";
import useExperience from "../hooks/useExperience";
import useEducation from "../hooks/useEducation";
import useSkills from "../hooks/useSkills";
import useProjects from "../hooks/useProjects";
import useCertifications from "../hooks/useCertifications";
import useLanguages from "../hooks/useLanguages";
import useResume from "../hooks/useResume";
import ProfileHeader from "../components/ProfileHeader";
import ProfileSidebar from "../components/ProfileSidebar";
import AboutCard from "../components/AboutCard";
import FeaturedCard from "../components/FeaturedCard";
import ExperienceCard from "../components/ExperienceCard";
import EducationCard from "../components/EducationCard";
import SkillsCard from "../components/SkillsCard";
import ProjectsCard from "../components/ProjectsCard";
import CertificationCard from "../components/CertificationCard";
import LanguagesCard from "../components/LanguagesCard";

import "../css/Profile.css";

export default function ProfilePage() {
    const navigate = useNavigate();

    const auth = JSON.parse(
        localStorage.getItem("ohunter.auth") || "{}"
    );

    const userId = auth.userId;

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    const {
        experiences,
        loading: experienceLoading,
        reload: reloadExperiences
    } = useExperience(userId);

    const {
        educations,
        loading: educationLoading,
        reload: reloadEducations
    } = useEducation(userId);

    const {
        skills,
        loading: skillsLoading,
        reload: reloadSkills
    } = useSkills(userId);

    const {
        projects,
        loading: projectLoading,
        reload: reloadProjects
    } = useProjects(userId);

    const {
        certifications,
        loading: certificationsLoading,
        reload: reloadCertifications
    } = useCertifications(userId);

    const {
        languages,
        loading: languagesLoading,
        reload: reloadLanguages
    } = useLanguages(userId);

    const resumeState = useResume(userId);

    useEffect(() => {
        if (userId) {
            loadProfile();
            return;
        }

        setProfile(null);
        setLoading(false);
    }, [userId]);

    async function loadProfile() {
        if (!userId) {
            setProfile(null);
            setLoading(false);
            return;
        }

        setLoading(true);

        try {
            const data = await getProfile(userId);

            setProfile(data);
        } catch (error) {
            console.error(error);
            setProfile(null);
        } finally {
            setLoading(false);
        }
    }

    if (
        loading ||
        experienceLoading ||
        educationLoading ||
        skillsLoading ||
        projectLoading ||
        certificationsLoading ||
        languagesLoading ||
        resumeState.loading
    ) {
        return (
            <main className="profile-page">
                <h2>Loading Profile...</h2>
            </main>
        );
    }

    if (!profile) {
        return (
            <main className="profile-page">
                <h2>Profile not found.</h2>
            </main>
        );
    }

    return (
        <main className="profile-page">
            <ProfileHeader
                profile={profile}
                userId={userId}
                reloadProfile={loadProfile}
                onEdit={() => navigate("/profile/edit")}
            />

            <div className="profile-layout">
                <aside>
                    <ProfileSidebar
                        profile={profile}
                        resume={resumeState.resume}
                        stats={{
                            experiences: experiences.length,
                            educations: educations.length,
                            skills: skills.length,
                            projects: projects.length,
                            certifications: certifications.length,
                            languages: languages.length,
                            featured: 0,
                        }}
                        onEdit={() => navigate("/profile/edit")}
                    />
                </aside>

                <section className="profile-content">
                    <AboutCard
                        profile={profile}
                        userId={userId}
                        reload={loadProfile}
                    />

                    <FeaturedCard
                        userId={userId}
                    />

                    <ExperienceCard
                        experiences={experiences}
                        reload={reloadExperiences}
                        userId={userId}
                    />

                    <EducationCard
                        educations={educations}
                        reload={reloadEducations}
                        userId={userId}
                    />

                    <SkillsCard
                        skills={skills}
                        reload={reloadSkills}
                        userId={userId}
                    />

                    <ProjectsCard
                        projects={projects}
                        reload={reloadProjects}
                        userId={userId}
                    />

                    <ResumeCard
                        userId={userId}
                        resumeState={resumeState}
                    />

                    <CertificationCard
                        certifications={certifications}
                        reload={reloadCertifications}
                        userId={userId}
                    />

                    <LanguagesCard
                        languages={languages}
                        reload={reloadLanguages}
                        userId={userId}
                    />
                </section>
            </div>
        </main>
    );
}
