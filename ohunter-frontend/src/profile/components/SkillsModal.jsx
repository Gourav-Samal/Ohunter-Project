import { useEffect, useState } from "react";
import {
    createSkill,
    updateSkill
} from "../services/skillsApi";

export default function SkillsModal({

    open,
    onClose,
    reload,
    userId,
    skill

}) {

    const [form, setForm] = useState({

        skillName: "",

        proficiency: "Beginner",

        yearsOfExperience: 0

    });

    useEffect(() => {

        if (skill) {

            setForm({

                skillName: skill.skillName || "",

                proficiency: skill.proficiency || "Beginner",

                yearsOfExperience: skill.yearsOfExperience || 0

            });

        } else {

            setForm({

                skillName: "",

                proficiency: "Beginner",

                yearsOfExperience: 0

            });

        }

    }, [skill]);

    function handleChange(event) {

        const { name, value } = event.target;

        setForm(previous => ({

            ...previous,

            [name]: value

        }));

    }

    async function handleSubmit(event) {

        event.preventDefault();

        try {

            if (skill) {

                await updateSkill(

                    skill.id,

                    form

                );

            } else {

                await createSkill(

                    userId,

                    form

                );

            }

            reload();

            onClose();

        } catch (error) {

            console.error(error);

            alert("Failed to save skill.");

        }

    }

    if (!open) {

        return null;

    }

    return (

        <div className="modal-overlay">

            <div className="modal-card">

                <div className="modal-header">

                    <h2 className="modal-title">

                        {

                            skill

                                ? "Edit Skill"

                                : "Add Skill"

                        }

                    </h2>

                </div>

                <div className="modal-body">

                    <form onSubmit={handleSubmit}>

                        <input
                            className="input-field"
                            placeholder="Skill Name"
                            name="skillName"
                            value={form.skillName}
                            onChange={handleChange}
                        />

                        <select
                            className="input-field"
                            name="proficiency"
                            value={form.proficiency}
                            onChange={handleChange}
                        >

                            <option>Beginner</option>

                            <option>Intermediate</option>

                            <option>Advanced</option>

                            <option>Expert</option>

                        </select>

                        <input
                            className="input-field"
                            type="number"
                            min="0"
                            placeholder="Years Of Experience"
                            name="yearsOfExperience"
                            value={form.yearsOfExperience}
                            onChange={handleChange}
                        />

                    </form>

                </div>

                <div className="modal-footer">

                    <button
                        className="btn-outline"
                        type="button"
                        onClick={onClose}
                    >

                        Cancel

                    </button>

                    <button
                        className="btn-primary"
                        type="button"
                        onClick={handleSubmit}
                    >

                        {

                            skill

                                ? "Update"

                                : "Save"

                        }

                    </button>

                </div>

            </div>

        </div>

    );

}