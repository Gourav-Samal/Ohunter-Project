import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile, updateProfile } from "../services/profileApi";

import "../css/Profile.css";

export default function EditProfilePage() {

    const navigate = useNavigate();

    const auth = JSON.parse(
        localStorage.getItem("ohunter.auth") || "{}"
    );

    const userId = auth.userId;

    const [loading, setLoading] = useState(true);

    const [profile, setProfile] = useState({
        headline: "",
        about: "",
        phone: "",
        city: "",
        country: "",
        industry: "",
        currentPosition: "",
        website: "",
        githubUrl: "",
        linkedinUrl: "",
        portfolioUrl: "",
        customProfileUrl: ""
    });

    useEffect(() => {

        if (userId) {
            loadProfile();
            return;
        }

        setLoading(false);

    }, [userId]);

    async function loadProfile() {

        try {

            const data = await getProfile(userId);

            setProfile({
                headline: data.headline || "",
                about: data.about || "",
                phone: data.phone || "",
                city: data.city || "",
                country: data.country || "",
                industry: data.industry || "",
                currentPosition: data.currentPosition || "",
                website: data.website || "",
                githubUrl: data.githubUrl || "",
                linkedinUrl: data.linkedinUrl || "",
                portfolioUrl: data.portfolioUrl || "",
                customProfileUrl: data.customProfileUrl || ""
            });

        } catch (error) {

            console.error(error);

            alert("Failed to load profile.");

        } finally {

            setLoading(false);

        }

    }

    function handleChange(event) {

        const { name, value } = event.target;

        setProfile(previous => ({
            ...previous,
            [name]: value
        }));

    }

    async function handleSave(event) {

        event.preventDefault();

        try {

            await updateProfile(userId, profile);

            alert("Profile Updated Successfully");

            navigate("/profile");

        } catch (error) {

            console.error(error);

            alert("Failed to update profile.");

        }

    }

    if (loading) {

        return <h2>Loading Profile...</h2>;

    }

    return (

        <main className="profile-page">

            <div className="page-container">

                <h1>Edit Profile</h1>

                <form
                    className="profile-form"
                    onSubmit={handleSave}
                >

                    <label>Headline</label>
                    <input
                        type="text"
                        name="headline"
                        value={profile.headline}
                        onChange={handleChange}
                    />

                    <label>About</label>
                    <textarea
                        rows="5"
                        name="about"
                        value={profile.about}
                        onChange={handleChange}
                    />

                    <label>Phone</label>
                    <input
                        type="text"
                        name="phone"
                        value={profile.phone}
                        onChange={handleChange}
                    />

                    <label>City</label>
                    <input
                        type="text"
                        name="city"
                        value={profile.city}
                        onChange={handleChange}
                    />

                    <label>Country</label>
                    <input
                        type="text"
                        name="country"
                        value={profile.country}
                        onChange={handleChange}
                    />

                    <label>Industry</label>
                    <input
                        type="text"
                        name="industry"
                        value={profile.industry}
                        onChange={handleChange}
                    />

                    <label>Current Position</label>
                    <input
                        type="text"
                        name="currentPosition"
                        value={profile.currentPosition}
                        onChange={handleChange}
                    />

                    <label>Website</label>
                    <input
                        type="text"
                        name="website"
                        value={profile.website}
                        onChange={handleChange}
                    />

                    <label>Github</label>
                    <input
                        type="text"
                        name="githubUrl"
                        value={profile.githubUrl}
                        onChange={handleChange}
                    />

                    <label>LinkedIn</label>
                    <input
                        type="text"
                        name="linkedinUrl"
                        value={profile.linkedinUrl}
                        onChange={handleChange}
                    />

                    <label>Portfolio</label>
                    <input
                        type="text"
                        name="portfolioUrl"
                        value={profile.portfolioUrl}
                        onChange={handleChange}
                    />

                    <label>Custom Profile URL</label>
                    <input
                        type="text"
                        name="customProfileUrl"
                        value={profile.customProfileUrl}
                        onChange={handleChange}
                    />

                    <div
                        style={{
                            marginTop: "30px",
                            display: "flex",
                            justifyContent: "flex-end",
                            gap: "15px"
                        }}
                    >

                        <button
                            type="button"
                            className="btn-outline"
                            onClick={() => navigate("/profile")}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="btn-primary"
                        >
                            Save Changes
                        </button>

                    </div>

                </form>

            </div>

        </main>

    );

}
