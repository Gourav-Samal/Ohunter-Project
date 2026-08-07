import { useState } from "react";

import { deleteCertification } from "../services/certificationApi";

import CertificationModal from "./CertificationModal";

export default function CertificationCard({

    certifications = [],

    reload,

    userId

}) {

    const [open, setOpen] = useState(false);

    const [selectedCertification, setSelectedCertification] = useState(null);

    async function handleDelete(id) {

        if (!window.confirm("Delete certification?")) {
            return;
        }

        await deleteCertification(id);

        reload();

    }

    return (

        <>

            <section className="card profile-card">

                <div className="card-header">

                    <h2>Licenses & Certifications</h2>

                    <button
                        className="btn-outline"
                        onClick={() => {

                            setSelectedCertification(null);

                            setOpen(true);

                        }}
                    >
                        + Add Certification
                    </button>

                </div>

                {

                    certifications.length === 0 ?

                        <p>No Certifications Added.</p>

                        :

                        certifications.map(certification => (

                            <div
                                className="certification-item"
                                key={certification.id}
                            >

                                <h3>

                                    {certification.name}

                                </h3>

                                <p>

                                    <strong>

                                        {certification.issuingOrganization}

                                    </strong>

                                </p>

                                <p>

                                    Issued : {certification.issueDate}

                                </p>

                                <p>

                                    Expires : {
                                        certification.doesNotExpire
                                            ? "Never"
                                            : (certification.expirationDate || "Not specified")
                                    }

                                </p>

                                {

                                    certification.credentialId && (

                                        <p>

                                            Credential ID : {certification.credentialId}

                                        </p>

                                    )

                                }

                                {

                                    certification.credentialUrl && (

                                        <a
                                            href={certification.credentialUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                        >

                                            Show Credential

                                        </a>

                                    )

                                }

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

                                            setSelectedCertification(certification);

                                            setOpen(true);

                                        }}
                                    >

                                        Edit

                                    </button>

                                    <button
                                        className="btn-danger"
                                        onClick={() =>
                                            handleDelete(certification.id)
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

            <CertificationModal

                open={open}

                onClose={() => setOpen(false)}

                reload={reload}

                userId={userId}

                certification={selectedCertification}

            />

        </>

    );

}
