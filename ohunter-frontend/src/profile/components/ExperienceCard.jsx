import { useState } from "react";

import { deleteExperience } from "../services/experienceApi";
import ExperienceModal from "./ExperienceModal";

export default function ExperienceCard({
    experiences = [],
    reload,
    userId
}) {

    const [open, setOpen] = useState(false);

    const [selectedExperience, setSelectedExperience] = useState(null);

    async function handleDelete(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this experience?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await deleteExperience(id);

            alert("Experience deleted successfully.");

            reload();

        } catch (error) {

            console.error(error);

            alert("Failed to delete experience.");

        }

    }

    function handleAdd() {

        setSelectedExperience(null);

        setOpen(true);

    }

    function handleEdit(experience) {

        setSelectedExperience(experience);

        setOpen(true);

    }

    return (

        <>

            <section className="card profile-card">

                <div className="card-header">

                    <h2>Experience</h2>

                    <button
                        className="btn-outline"
                        onClick={handleAdd}
                    >
                        + Add Experience
                    </button>

                </div>

                {

                    experiences.length === 0 ?

                        (

                            <p>No experience added yet.</p>

                        )

                        :

                        experiences.map((experience) => (

                            <div
                                key={experience.id}
                                className="experience-item"
                            >

                                <h3>

                                    {experience.position}

                                </h3>

                                <h4>

                                    {experience.companyName}

                                </h4>

                                <p>

                                    📍 {experience.location}

                                </p>

                                <p>

                                    {experience.startDate}

                                    {" - "}

                                    {

                                        experience.currentlyWorking

                                            ? "Present"

                                            : experience.endDate

                                    }

                                </p>

                                <p>

                                    {experience.description}

                                </p>

                                <div
                                    style={{
                                        display: "flex",
                                        gap: "10px",
                                        marginTop: "15px"
                                    }}
                                >

                                    <button
                                        className="btn-outline"
                                        onClick={() => handleEdit(experience)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn-danger"
                                        onClick={() => handleDelete(experience.id)}
                                    >
                                        Delete
                                    </button>

                                </div>

                                <hr />

                            </div>

                        ))

                }

            </section>

            <ExperienceModal

                open={open}

                onClose={() => setOpen(false)}

                reload={reload}

                userId={userId}

                experience={selectedExperience}

            />

        </>

    );

}