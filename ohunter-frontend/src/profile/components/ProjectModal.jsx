import { useEffect, useState } from "react";
import {
    createProject,
    updateProject
} from "../services/projectApi";

export default function ProjectModal({

    open,

    onClose,

    reload,

    userId,

    project

}) {

    const [form, setForm] = useState({

        title: "",

        description: "",

        technologies: "",

        projectUrl: "",

        githubUrl: "",

        startDate: "",

        endDate: "",

        currentlyWorking: false

    });

    useEffect(() => {

        if (project) {

            setForm(project);

        } else {

            setForm({

                title: "",

                description: "",

                technologies: "",

                projectUrl: "",

                githubUrl: "",

                startDate: "",

                endDate: "",

                currentlyWorking: false

            });

        }

    }, [project]);

    function handleChange(e) {

        const { name, value, type, checked } = e.target;

        setForm({

            ...form,

            [name]: type === "checkbox"
                ? checked
                : value

        });

    }

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            if (project) {

                await updateProject(project.id, form);

            } else {

                await createProject(userId, form);

            }

            reload();

            onClose();

        } catch (err) {

            console.error(err);

            alert("Failed to save project.");

        }

    }

    if (!open) return null;

    return (

        <div className="modal-overlay">

            <div className="modal-card">

                <div className="modal-header">

                    <h2 className="modal-title">

                        {project ? "Edit Project" : "Add Project"}

                    </h2>

                </div>

                <div className="modal-body">

                    <input className="input-field"
                        name="title"
                        placeholder="Project Title"
                        value={form.title}
                        onChange={handleChange}
                    />

                    <textarea
                        className="input-field"
                        rows="4"
                        name="description"
                        placeholder="Description"
                        value={form.description}
                        onChange={handleChange}
                    />

                    <input
                        className="input-field"
                        name="technologies"
                        placeholder="Technologies"
                        value={form.technologies}
                        onChange={handleChange}
                    />

                    <input
                        className="input-field"
                        name="githubUrl"
                        placeholder="Github URL"
                        value={form.githubUrl}
                        onChange={handleChange}
                    />

                    <input
                        className="input-field"
                        name="projectUrl"
                        placeholder="Project URL"
                        value={form.projectUrl}
                        onChange={handleChange}
                    />

                    <label>Start Date</label>

                    <input
                        className="input-field"
                        type="date"
                        name="startDate"
                        value={form.startDate}
                        onChange={handleChange}
                    />

                    <label>End Date</label>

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

                        Currently Working

                    </label>

                </div>

                <div className="modal-footer">

                    <button
                        className="btn-outline"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        className="btn-primary"
                        onClick={handleSubmit}
                    >
                        {project ? "Update" : "Save"}
                    </button>

                </div>

            </div>

        </div>

    );

}