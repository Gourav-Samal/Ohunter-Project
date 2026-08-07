import { useState } from "react";

import { deleteLanguage } from "../services/languageApi";

import LanguageModal from "./LanguageModal";

export default function LanguagesCard({

    languages = [],

    reload,

    userId

}) {

    const [open, setOpen] = useState(false);

    const [selectedLanguage, setSelectedLanguage] = useState(null);

    async function handleDelete(id) {

        if (!window.confirm("Delete language?")) {
            return;
        }

        await deleteLanguage(id);

        reload();

    }

    return (

        <>

            <section className="card profile-card">

                <div className="card-header">

                    <h2>Languages</h2>

                    <button
                        className="btn-outline"
                        onClick={() => {

                            setSelectedLanguage(null);

                            setOpen(true);

                        }}
                    >
                        + Add Language
                    </button>

                </div>

                {

                    languages.length === 0 ?

                        <p>No Languages Added.</p>

                        :

                        languages.map(language => (

                            <div
                                className="language-item"
                                key={language.id}
                            >

                                <h3>

                                    {language.languageName}

                                </h3>

                                <p>

                                    {language.proficiency}

                                </p>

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

                                            setSelectedLanguage(language);

                                            setOpen(true);

                                        }}
                                    >

                                        Edit

                                    </button>

                                    <button
                                        className="btn-danger"
                                        onClick={() =>
                                            handleDelete(language.id)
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

            <LanguageModal

                open={open}

                onClose={() => setOpen(false)}

                reload={reload}

                userId={userId}

                language={selectedLanguage}

            />

        </>

    );

}