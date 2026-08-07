import { useState } from "react";

import { deleteSkill } from "../services/skillsApi";
import SkillsModal from "./SkillsModal";

export default function SkillsCard({
    skills = [],
    reload,
    userId
}) {

    const [open, setOpen] = useState(false);

    const [selectedSkill, setSelectedSkill] = useState(null);

    async function handleDelete(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this skill?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await deleteSkill(id);

            alert("Skill deleted successfully.");

            reload();

        } catch (error) {

            console.error(error);

            alert("Failed to delete skill.");

        }

    }

    function handleAdd() {

        setSelectedSkill(null);

        setOpen(true);

    }

    function handleEdit(skill) {

        setSelectedSkill(skill);

        setOpen(true);

    }

    return (

        <>

            <section className="card profile-card">

                <div className="card-header">

                    <h2>Skills</h2>

                    <button
                        className="btn-outline"
                        onClick={handleAdd}
                    >
                        + Add Skill
                    </button>

                </div>

                {

                    skills.length === 0 ?

                        (

                            <p>No skills added yet.</p>

                        )

                        :

                        skills.map((skill) => (

                            <div
                                key={skill.id}
                                className="skill-item"
                            >

                                <h3>

                                    {skill.skillName}

                                </h3>

                                <p>

                                    Level : <strong>{skill.proficiency}</strong>

                                </p>

                                <p>

                                    {skill.yearsOfExperience} Years Experience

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
                                        onClick={() => handleEdit(skill)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn-danger"
                                        onClick={() => handleDelete(skill.id)}
                                    >
                                        Delete
                                    </button>

                                </div>

                                <hr />

                            </div>

                        ))

                }

            </section>

            <SkillsModal

                open={open}

                onClose={() => setOpen(false)}

                reload={reload}

                userId={userId}

                skill={selectedSkill}

            />

        </>

    );

}