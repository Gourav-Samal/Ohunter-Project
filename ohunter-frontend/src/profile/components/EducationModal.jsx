import { useEffect, useState } from "react";
import {
    createEducation,
    updateEducation
} from "../services/educationApi";

export default function EducationModal({

    open,
    onClose,
    reload,
    userId,
    education

}) {

    const [form, setForm] = useState({

        schoolName: "",

        degree: "",

        fieldOfStudy: "",

        grade: "",

        activities: "",

        description: "",

        startDate: "",

        endDate: "",

        currentlyStudying: false

    });

    useEffect(() => {

        if (education) {

            setForm({

                schoolName: education.schoolName || "",

                degree: education.degree || "",

                fieldOfStudy: education.fieldOfStudy || "",

                grade: education.grade || "",

                activities: education.activities || "",

                description: education.description || "",

                startDate: education.startDate || "",

                endDate: education.endDate || "",

                currentlyStudying: education.currentlyStudying || false

            });

        } else {

            setForm({

                schoolName: "",

                degree: "",

                fieldOfStudy: "",

                grade: "",

                activities: "",

                description: "",

                startDate: "",

                endDate: "",

                currentlyStudying: false

            });

        }

    }, [education]);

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

            if (education) {

                await updateEducation(

                    education.id,

                    form

                );

            } else {

                await createEducation(

                    userId,

                    form

                );

            }

            reload();

            onClose();

        } catch (error) {

            console.error(error);

            alert("Failed to save education.");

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

                            education

                                ? "Edit Education"

                                : "Add Education"

                        }

                    </h2>

                </div>

                <div className="modal-body">

                    <form onSubmit={handleSubmit}>

                        <input
                            className="input-field"
                            placeholder="School / College"
                            name="schoolName"
                            value={form.schoolName}
                            onChange={handleChange}
                        />

                        <input
                            className="input-field"
                            placeholder="Degree"
                            name="degree"
                            value={form.degree}
                            onChange={handleChange}
                        />

                        <input
                            className="input-field"
                            placeholder="Field Of Study"
                            name="fieldOfStudy"
                            value={form.fieldOfStudy}
                            onChange={handleChange}
                        />

                        <input
                            className="input-field"
                            placeholder="Grade / CGPA"
                            name="grade"
                            value={form.grade}
                            onChange={handleChange}
                        />

                        <textarea
                            className="input-field"
                            rows="3"
                            placeholder="Activities"
                            name="activities"
                            value={form.activities}
                            onChange={handleChange}
                        />

                        <textarea
                            className="input-field"
                            rows="5"
                            placeholder="Description"
                            name="description"
                            value={form.description}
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
                            disabled={form.currentlyStudying}
                            onChange={handleChange}
                        />

                        <label>

                            <input
                                type="checkbox"
                                name="currentlyStudying"
                                checked={form.currentlyStudying}
                                onChange={handleChange}
                            />

                            Currently Studying Here

                        </label>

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
                        onClick={handleSubmit}
                    >

                        {

                            education

                                ? "Update"

                                : "Save"

                        }

                    </button>

                </div>

            </div>

        </div>

    );

}