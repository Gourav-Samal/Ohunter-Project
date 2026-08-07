import { useEffect, useState } from "react";
import {
    createExperience,
    updateExperience
} from "../services/experienceApi";

export default function ExperienceModal({

    open,
    onClose,
    reload,
    userId,
    experience

}) {

    const [form, setForm] = useState({

        companyName: "",

        position: "",

        employmentType: "",

        location: "",

        startDate: "",

        endDate: "",

        currentlyWorking: false,

        description: ""

    });

    useEffect(() => {

        if (experience) {

            setForm({

                companyName: experience.companyName || "",

                position: experience.position || "",

                employmentType: experience.employmentType || "",

                location: experience.location || "",

                startDate: experience.startDate || "",

                endDate: experience.endDate || "",

                currentlyWorking: experience.currentlyWorking || false,

                description: experience.description || ""

            });

        } else {

            setForm({

                companyName: "",

                position: "",

                employmentType: "",

                location: "",

                startDate: "",

                endDate: "",

                currentlyWorking: false,

                description: ""

            });

        }

    }, [experience]);

    function handleChange(event) {

        const { name, value, type, checked } = event.target;

        setForm(previous => ({

            ...previous,

            [name]: type === "checkbox"
                ? checked
                : value

        }));

    }

    async function handleSubmit(event) {

        event.preventDefault();

        try {

            if (experience) {

                await updateExperience(
                    experience.id,
                    form
                );

            } else {

                await createExperience(
                    userId,
                    form
                );

            }

            reload();

            onClose();

        } catch (error) {

            console.error(error);

            alert("Failed to save experience.");

        }

    }

    if (!open) {

        return null;

    }

    return (

        <div className="modal-overlay">

            <div className="modal-card">

                <h2 className="modal-title">

                    {experience ? "Edit Experience" : "Add Experience"}

                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        className="input-field"
                        placeholder="Company Name"
                        name="companyName"
                        value={form.companyName}
                        onChange={handleChange}
                    />

                    <input
                        className="input-field"
                        placeholder="Position"
                        name="position"
                        value={form.position}
                        onChange={handleChange}
                    />

                    <input
                        className="input-field"
                        placeholder="Employment Type"
                        name="employmentType"
                        value={form.employmentType}
                        onChange={handleChange}
                    />

                    <input
                        className="input-field"
                        placeholder="Location"
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                    />

                    <label>

                        Start Date

                    </label>

                    <input
                        className="input-field"
                        type="date"
                        name="startDate"
                        value={form.startDate}
                        onChange={handleChange}
                    />

                    <label>

                        End Date

                    </label>

                    <input
                        className="input-field"
                        type="date"
                        name="endDate"
                        value={form.endDate}
                        disabled={form.currentlyWorking}
                        onChange={handleChange}
                    />

                    <label>

                        <input
                            type="checkbox"
                            name="currentlyWorking"
                            checked={form.currentlyWorking}
                            onChange={handleChange}
                        />

                        Currently Working Here

                    </label>

                    <textarea
                        className="input-field"
                        rows="5"
                        placeholder="Description"
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                    />

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "flex-end",
                            gap: "10px",
                            marginTop: "20px"
                        }}
                    >

                        <button
                            type="button"
                            className="btn-outline"
                            onClick={onClose}
                        >

                            Cancel

                        </button>

                        <button
                            type="submit"
                            className="btn-primary"
                        >

                            {

                                experience

                                    ? "Update"

                                    : "Save"

                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}