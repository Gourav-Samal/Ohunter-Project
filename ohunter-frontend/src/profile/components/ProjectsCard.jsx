import { useState } from "react";

import { deleteProject } from "../services/projectApi";

import ProjectModal from "./ProjectModal";

export default function ProjectsCard({

    projects = [],

    reload,

    userId

}) {

    const [open, setOpen] = useState(false);

    const [selectedProject, setSelectedProject] = useState(null);

    async function handleDelete(id) {

        if (!window.confirm("Delete project?")) {
            return;
        }

        await deleteProject(id);

        reload();

    }

    return (

        <>

            <section className="card profile-card">

                <div className="card-header">

                    <h2>Projects</h2>

                    <button
                        className="btn-outline"
                        onClick={() => {

                            setSelectedProject(null);

                            setOpen(true);

                        }}
                    >
                        + Add Project
                    </button>

                </div>

                {

                    projects.length === 0 ?

                        <p>No Projects Added.</p>

                        :

                        projects.map(project => (

                            <div
                                className="project-item"
                                key={project.id}
                            >

                                <h3>

                                    {project.title}

                                </h3>

                                <p>

                                    {project.description}

                                </p>

                                <p>

                                    <strong>

                                        Technologies:

                                    </strong>

                                    {" "}

                                    {project.technologies}

                                </p>

                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                >

                                    Github

                                </a>

                                <br />

                                <a
                                    href={project.projectUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                >

                                    Live Demo

                                </a>

                                <div
                                    style={{
                                        display: "flex",
                                        gap: "10px",
                                        marginTop: "20px"
                                    }}
                                >

                                    <button
                                        className="btn-outline"
                                        onClick={() => {

                                            setSelectedProject(project);

                                            setOpen(true);

                                        }}
                                    >

                                        Edit

                                    </button>

                                    <button
                                        className="btn-danger"
                                        onClick={() =>
                                            handleDelete(project.id)
                                        }
                                    >

                                        Delete

                                    </button>

                                </div>

                                <hr />

                            </div>

                        ))

                }

            </section>

            <ProjectModal

                open={open}

                onClose={() => setOpen(false)}

                reload={reload}

                userId={userId}

                project={selectedProject}

            />

        </>

    );

}