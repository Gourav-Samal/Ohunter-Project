import { useState } from "react";

import { deleteEducation } from "../services/educationApi";
import EducationModal from "./EducationModal";

export default function EducationCard({
    educations = [],
    reload,
    userId
}) {

    const [open, setOpen] = useState(false);

    const [selectedEducation, setSelectedEducation] = useState(null);

    async function handleDelete(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this education?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await deleteEducation(id);

            alert("Education deleted successfully.");

            reload();

        } catch (error) {

            console.error(error);

            alert("Failed to delete education.");

        }

    }

    function handleAdd() {

        setSelectedEducation(null);

        setOpen(true);

    }

    function handleEdit(education) {

        setSelectedEducation(education);

        setOpen(true);

    }

    return (

        <>

            <section className="card profile-card">

                <div className="card-header">

                    <h2>Education</h2>

                    <button
                        className="btn-outline"
                        onClick={handleAdd}
                    >
                        + Add Education
                    </button>

                </div>

                {

                    educations.length === 0 ?

                        (

                            <p>No education added yet.</p>

                        )

                        :

                        educations.map((education) => (

                            <div
                                key={education.id}
                                className="education-item"
                            >

                                <h3>

                                    {education.degree}

                                </h3>

                                <h4>

                                    {education.schoolName}

                                </h4>

                                <p>

                                    {education.fieldOfStudy}

                                </p>

                                <p>

                                    {education.startDate}

                                    {" - "}

                                    {

                                        education.currentlyStudying

                                            ? "Present"

                                            : education.endDate

                                    }

                                </p>

                                <p>

                                    Grade : {education.grade}

                                </p>

                                <p>

                                    {education.description}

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
                                        onClick={() => handleEdit(education)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn-danger"
                                        onClick={() => handleDelete(education.id)}
                                    >
                                        Delete
                                    </button>

                                </div>

                                <hr />

                            </div>

                        ))

                }

            </section>

            <EducationModal

                open={open}

                onClose={() => setOpen(false)}

                reload={reload}

                userId={userId}

                education={selectedEducation}

            />

        </>

    );

}